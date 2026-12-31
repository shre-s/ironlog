// From TalktoFit 3D exercises (MIT, (c) 2026 Mustafa Cihat Aykas). The Library below is IronLog's own.
/** Reads the files described in docs/FORMAT.md. */

export type Sex = 'male' | 'female'
export type Vec3 = [number, number, number]

export interface Framing {
  center: Vec3
  from: Vec3
  height: number
  width: number
  radius?: number
}

export interface Header {
  layout: Record<string, [offset: number, bytes: number]>
  counts: number[]
  colors: number[]
}

export interface ClipHeader extends Header {
  rig: string
  rigHash: string
  fps: number
  steps: number[][]
  paths: Record<string, string>
  offsets?: string[]
  timings?: Record<string, string>
  overheadSwitch?: string
  prop?: string
  propJoints?: string[]
  stationary?: string
  /** Machines that stand still: name, position, and turn as a quaternion. */
  pieces?: [string, number, number, number, number, number, number, number][]
  /** Machine parts that move as they are. Their places are in the section `<path>Rigid`. */
  rigid?: string[]
  parts?: number[][]
  /** Height of a water surface. */
  water?: number
  shadows?: [number, number, number, number][]
  bounds?: [Vec3, Vec3]
  camera: Framing
  guides?: Record<string, Framing>
}

export interface RigHeader extends Header {
  joints: string[]
}

type Numbers = Float32Array | Uint16Array | Uint8Array
type Maker<T extends Numbers> = {
  new (buffer: ArrayBuffer, offset: number, length: number): T
  BYTES_PER_ELEMENT: number
}

export class Asset<H extends Header = Header> {
  constructor(
    readonly header: H,
    private readonly bytes: ArrayBuffer,
    private readonly start = 0,
  ) {}

  has(key: string) {
    return key in this.header.layout
  }

  array<T extends Numbers>(key: string, Type: Maker<T>): T {
    const span = this.header.layout[key]
    if (!span) throw new Error(`Missing section "${key}"`)
    const [offset, size] = span
    const from = this.start + offset
    if (offset < 0 || from + size > this.bytes.byteLength || size % Type.BYTES_PER_ELEMENT) {
      throw new Error(`Damaged section "${key}"`)
    }
    return new Type(this.bytes, from, size / Type.BYTES_PER_ELEMENT)
  }

  floats(key: string) {
    return this.array(key, Float32Array)
  }
}

/** A clip is one file: "TTF1", the payload offset, a JSON header, the payload. */
export function readClip(bytes: ArrayBuffer): Asset<ClipHeader> {
  const view = new DataView(bytes)
  if (bytes.byteLength < 16 || view.getUint32(0) !== 0x54544631) throw new Error('Not a TTF1 clip')
  const start = view.getUint32(4, true)
  if (start < 16 || start % 16 || start >= bytes.byteLength) throw new Error('Damaged TTF1 clip')
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 8, start - 8))) as ClipHeader
  return new Asset(header, bytes, start)
}

const CACHE = 'ironlog-3d-v1'

async function unzip(bytes: ArrayBuffer) {
  const head = new Uint8Array(bytes, 0, 2)
  if (head[0] !== 0x1f || head[1] !== 0x8b) throw new Error('Not a 3D file') // a missing file answers with the app's own page
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

/** Files are fetched when an exercise is opened, and kept on the phone so that they also open offline. */
export class Library {
  private readonly shared = new Map<string, Promise<Asset>>()
  private readonly packs = new Map<number, Promise<ArrayBuffer>>()
  private index: Promise<Record<string, [number, number, number]>> | null = null

  constructor(
    readonly base: string,
    private readonly packed = false,
  ) {}

  private async file(name: string, signal?: AbortSignal): Promise<Response> {
    const url = `${this.base}/${name}`
    let cache: Cache | null = null
    try {
      cache = await caches.open(CACHE)
      const hit = await cache.match(url)
      if (hit) return hit
    } catch {
      cache = null // no cache in this browser: plain download
    }
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error(`${response.status} for ${url}`)
    if (cache && !(response.headers.get('content-type') || '').includes('text/html')) {
      const copy = response.clone()
      void cache.put(url, copy).catch(() => {})
    }
    return response
  }

  private async bytes(name: string, signal?: AbortSignal) {
    if (!this.packed) return unzip(await (await this.file(`${name}.bin`, signal)).arrayBuffer())
    this.index ??= this.file('index.json').then((r) => r.json())
    this.index.catch(() => (this.index = null))
    const [pack, from, size] = (await this.index)[name] ?? []
    if (size === undefined) throw new Error(`No 3D file "${name}"`)
    let whole = this.packs.get(pack)
    if (!whole) {
      whole = this.file(`p${pack}.bin`).then((r) => r.arrayBuffer())
      whole.catch(() => this.packs.delete(pack))
      this.packs.set(pack, whole)
      if (this.packs.size > 12) this.packs.delete(this.packs.keys().next().value!)
    }
    return unzip((await whole).slice(from, from + size))
  }

  async clip(id: string, sex: Sex, signal?: AbortSignal) {
    return readClip(await this.bytes(`c/${id}-${sex[0]}`, signal))
  }

  rig(name: string) {
    return this.pair('r', name) as Promise<Asset<RigHeader>>
  }

  equipment(name: string) {
    return this.pair('e', name)
  }

  async skin(sex: Sex) {
    return URL.createObjectURL(await (await this.file(`${sex}.jpg`)).blob())
  }

  private pair(kind: string, name: string) {
    const path = `${kind}/${name}`
    let asset = this.shared.get(path)
    if (!asset) {
      asset = this.bytes(path).then((b) => readClip(b) as unknown as Asset)
      asset.catch(() => this.shared.delete(path))
      this.shared.set(path, asset)
    }
    return asset
  }
}
