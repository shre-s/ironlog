// IronLog 3D guide: plays the clip of an exercise, or the clips of a routine one after the other.
// Loaded only when a how-to is opened (React.lazy in App.jsx). Bodies and motion: TalktoFit 3D exercises (MIT).
import { useState, useEffect, useRef, useCallback } from "react";
import { ExercisePlayer, Library } from "./player3d/index.ts";
import DATA from "./ex3d.json";

let library=null; // one for the whole app, so bodies and equipment are read once
const lib=()=>library||(library=new Library(import.meta.env.BASE_URL+"3d",import.meta.env.VITE_3D_PACKS==="1"));
const PREFS="il_3d_prefs";
const readPrefs=()=>{ try{ const p=JSON.parse(localStorage.getItem(PREFS)||"{}"); return {sex:p.sex==="female"?"female":"male",slow:!!p.slow}; }catch{ return {sex:"male",slow:false}; } };
const LOOPS=2, MIN_MS=5000; // a routine shows each clip at least twice and at least 5 seconds

export default function Guide3D({exId,compact=false}){
  const steps=DATA.s[exId]||(DATA.x[exId]?[["",DATA.x[exId]]]:null);
  const [prefs,setPrefs]=useState(readPrefs);
  const [step,setStep]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [state,setState]=useState("loading"); // loading | ready | error
  const [tries,setTries]=useState(0);
  const canvas=useRef(null), player=useRef(null), seen=useRef({last:0,loops:0,since:0}), next=useRef(()=>{});
  const many=!!steps&&steps.length>1, clip=steps?steps[Math.min(step,steps.length-1)][1]:null;

  const save=useCallback((p)=>{ setPrefs(p); try{ localStorage.setItem(PREFS,JSON.stringify(p)); }catch{} },[]);
  next.current=()=>{ if(many) setStep(s=>(s+1)%steps.length); };

  useEffect(()=>{
    if(!steps) return;
    let p;
    try{
      p=new ExercisePlayer(canvas.current,{library:lib(),accent:0xff5a4e,background:null,onFrame:(f)=>{
        const s=seen.current;
        if(f<s.last){ s.loops++; if(s.loops>=LOOPS&&performance.now()-s.since>MIN_MS){ s.loops=-99; next.current(); } }
        s.last=f;
      }});
    }catch(e){ console.warn("3D guide",e); setState("error"); return; }
    player.current=p;
    return ()=>{ player.current=null; p.dispose(); };
  },[]); // eslint-disable-line

  useEffect(()=>{
    const p=player.current; if(!p||!clip) return;
    let on=true; setState(s=>s==="ready"?"switching":"loading");
    p.speed=prefs.slow?0.5:1;
    p.load(clip,prefs.sex,DATA.c[clip]||[]).then(ok=>{
      if(!on||!ok) return;
      seen.current={last:0,loops:0,since:performance.now()}; setState("ready");
      if(many){ const n=steps[(step+1)%steps.length][1]; lib().clip(n,prefs.sex).catch(()=>{}); } // have the next one ready
    }).catch(e=>{ if(on&&e?.name!=="AbortError"){ console.warn("3D guide",e); setState("error"); } });
    return ()=>{ on=false; };
  },[clip,prefs.sex,tries]); // eslint-disable-line
  useEffect(()=>{ if(player.current) player.current.speed=prefs.slow?0.5:1; },[prefs.slow]);
  useEffect(()=>{ const p=player.current; if(p) playing?p.play():p.pause(); },[playing]);

  if(!steps) return null;
  const btn=(on)=>({background:on?"rgba(245,158,11,0.15)":"rgba(255,255,255,0.04)",border:`1px solid ${on?"rgba(245,158,11,0.5)":"rgba(255,255,255,0.12)"}`,color:on?"#f59e0b":"#94a3b8",borderRadius:8,minHeight:34,padding:"0 11px",fontSize:12,fontWeight:600,cursor:"pointer",WebkitTapHighlightColor:"transparent"});
  return(
    <div data-testid="guide3d" data-state={state} data-clip={clip} style={{marginBottom:compact?10:14}}>
      <div style={{position:"relative",background:"linear-gradient(#f4f7fa,#dde4ec)",borderRadius:12,overflow:"hidden",height:compact?250:290}}>
        <canvas ref={canvas} style={{width:"100%",height:"100%",display:"block",opacity:state==="error"||state==="loading"?0:1,transition:"opacity .2s"}} aria-label="3D exercise guide. Drag sideways to turn it."/>
        {many&&state!=="error"&&<div style={{position:"absolute",left:10,top:8,right:10,display:"flex",justifyContent:"space-between",color:"#1e293b",fontSize:12,fontWeight:700,pointerEvents:"none"}}><span>{steps[step][0]}</span><span style={{color:"#475569",fontWeight:600}}>{step+1} of {steps.length}</span></div>}
        {(state==="loading"||state==="switching")&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#475569",fontSize:12,pointerEvents:"none"}}>{state==="loading"?"Loading 3D guide…":""}</div>}
        {state==="error"&&<div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",gap:10,alignItems:"center",justifyContent:"center",color:"#334155",fontSize:13,textAlign:"center",padding:20}}>
          <span>The 3D guide couldn't load. Check your connection.</span>
          <button onClick={()=>setTries(t=>t+1)} style={{...btn(true),background:"#0d1627"}}>Try again</button>
        </div>}
      </div>
      {many&&<div style={{display:"flex",gap:5,overflowX:"auto",paddingTop:8,scrollbarWidth:"none"}}>
        {steps.map(([label],i)=><button key={i} onClick={()=>setStep(i)} aria-pressed={i===step} style={{...btn(i===step),whiteSpace:"nowrap",flexShrink:0}}>{label}</button>)}
      </div>}
      <div style={{display:"flex",gap:6,marginTop:8,flexWrap:"wrap"}}>
        <button onClick={()=>setPlaying(p=>!p)} style={{...btn(false),minWidth:64}}>{playing?"Pause":"Play"}</button>
        <button onClick={()=>save({...prefs,slow:!prefs.slow})} aria-pressed={prefs.slow} style={btn(prefs.slow)}>Slow</button>
        <button onClick={()=>player.current?.reset()} style={btn(false)}>Reset view</button>
        <span style={{display:"flex",marginLeft:"auto"}}>
          {["male","female"].map((s,i)=><button key={s} onClick={()=>save({...prefs,sex:s})} aria-pressed={prefs.sex===s} style={{...btn(prefs.sex===s),borderRadius:i?"0 8px 8px 0":"8px 0 0 8px",marginLeft:i?-1:0}}>{i?"Female":"Male"}</button>)}
        </span>
      </div>
      <div style={{color:"#475569",fontSize:10,marginTop:6}}>Drag sideways to turn it. 3D by <a href="https://github.com/cihataykas/talktofit-3d-exercises" target="_blank" rel="noopener noreferrer" style={{color:"#64748b"}}>TalktoFit</a></div>
    </div>
  );
}
