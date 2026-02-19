
import { useState, useEffect } from "react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";

/* ═══════════════════════════════════════════════════════
   BREAKPOINT HOOK  xs<480  sm<768  md<1024  lg≥1024
═══════════════════════════════════════════════════════ */
export function useBreakpoint() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return { w, xs: w < 480, sm: w < 768, md: w < 1024, lg: w >= 1024 };
}

/* ═══════════════════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════════════════ */
export const T = {
  bg0:"#03050a", bg1:"#070c14", bg2:"#0c1220", bg3:"#111827",
  surface:"#0d1525", surfaceHover:"#121d30",
  border:"#1a2540", borderBright:"#243352",
  gold:"#c8a96e", goldDim:"#9a7a4a", goldGlow:"rgba(200,169,110,0.15)",
  cyan:"#38bdf8", cyanDim:"#0ea5e9", cyanGlow:"rgba(56,189,248,0.12)",
  green:"#34d399", greenGlow:"rgba(52,211,153,0.12)",
  red:"#f87171", redGlow:"rgba(248,113,113,0.12)",
  amber:"#fbbf24",
  text0:"#f0f4ff", text1:"#94a3b8", text2:"#4a5568", text3:"#2d3748",
};

/* ═══════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════ */
export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{color-scheme:dark}
::-webkit-scrollbar{width:3px;height:3px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:${T.border};border-radius:2px}
@keyframes shimmer{0%{background-position:-400% 0}100%{background-position:400% 0}}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes ntick{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes slideRight{from{transform:translateX(100%)}to{transform:translateX(0)}}
@keyframes ovIn{from{opacity:0}to{opacity:1}}
.nhov:hover{background:${T.bg3}!important}
.nhov.act{background:${T.bg3}!important;border-left-color:${T.gold}!important}
.rhov:hover{background:${T.surfaceHover}!important}
.acard:hover{border-color:${T.borderBright}!important;transform:translateY(-1px)}
.bp:hover{filter:brightness(1.2);transform:translateY(-1px)}
.bg:hover{background:${T.bg3}!important;border-color:${T.borderBright}!important}
.kpic:hover{transform:translateY(-2px)}
input:focus{outline:none;border-color:${T.cyanDim}!important;box-shadow:0 0 0 3px ${T.cyanGlow}}
select:focus{outline:none}
button{cursor:pointer;font-family:inherit}
@media(max-width:767px){
  .hide-sm{display:none!important}
}
@supports(padding-bottom:env(safe-area-inset-bottom)){
  .bnav{padding-bottom:calc(6px + env(safe-area-inset-bottom))!important}
}
`;

/* ═══════════════════════════════════════════════════════
   ATOMS
═══════════════════════════════════════════════════════ */
export const Mono = ({children,color=T.text1,size=11,style}) => <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:size,color,letterSpacing:.3,...style}}>{children}</span>;
export const Lbl = ({children,style}) => <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:T.text2,textTransform:"uppercase",letterSpacing:2,marginBottom:4,...style}}>{children}</div>;
export const LiveDot = ({color=T.green}) => (
  <span style={{position:"relative",display:"inline-flex",width:8,height:8,flexShrink:0}}>
    <span style={{position:"absolute",inset:0,borderRadius:"50%",background:color,opacity:.4,animation:"pulse 1.8s infinite",transform:"scale(1.8)"}}/>
    <span style={{position:"absolute",inset:0,borderRadius:"50%",background:color}}/>
  </span>
);
export const CMAP = {critical:{bg:"#1a0028",fg:"#e879f9",bd:"#6b21a8"},high:{bg:"#1e0909",fg:"#f87171",bd:"#991b1b"},medium:{bg:"#1c1400",fg:"#fbbf24",bd:"#92400e"},low:{bg:"#071a10",fg:"#34d399",bd:"#065f46"},online:{bg:"#071a10",fg:"#34d399",bd:"#065f46"},offline:{bg:"#111",fg:"#475569",bd:"#1e293b"},success:{bg:"#071a10",fg:"#34d399",bd:"#065f46"},rejected:{bg:"#1e0909",fg:"#f87171",bd:"#991b1b"},failed:{bg:"#1e0909",fg:"#f87171",bd:"#991b1b"},admin:{bg:"#1a1200",fg:T.gold,bd:"#78350f"},operator:{bg:"#071420",fg:T.cyan,bd:"#164e63"},viewer:{bg:"#111",fg:T.text1,bd:T.border},auto:{bg:"#0d1520",fg:"#7dd3fc",bd:"#1e3a5f"}};
export const Chip = ({label,style}) => { const s=CMAP[label]||CMAP.low; return <span style={{background:s.bg,color:s.fg,border:`1px solid ${s.bd}`,padding:"2px 8px",borderRadius:3,fontFamily:"'JetBrains Mono',monospace",fontSize:10,textTransform:"uppercase",letterSpacing:1.2,display:"inline-block",whiteSpace:"nowrap",...style}}>{label}</span>; };
export const ComfortBar = ({score,max=5}) => <div style={{display:"flex",gap:3}}>{Array.from({length:max},(_,i)=><div key={i} style={{width:11,height:4,borderRadius:2,background:i<score?(score<=2?T.green:score<=3?T.amber:T.red):T.bg3}}/>)}</div>;
export const Skel = ({w="100%",h=18,r=4}) => <div style={{width:w,height:h,borderRadius:r,background:`linear-gradient(90deg,${T.bg2},${T.bg3},${T.bg2})`,backgroundSize:"400% 100%",animation:"shimmer 2s infinite"}}/>;
export const Glass = ({children,style,glow}) => <div style={{background:`linear-gradient(135deg,${T.bg2}ee,${T.surface}dd)`,border:`1px solid ${T.border}`,borderRadius:12,boxShadow:glow?`0 0 40px ${glow},inset 0 1px 0 rgba(255,255,255,.03)`:"inset 0 1px 0 rgba(255,255,255,.02)",overflow:"hidden",...style}}>{children}</div>;
export const CHead = ({title,sub,action}) => <div style={{padding:"14px 16px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,flexWrap:"wrap"}}><div style={{minWidth:0}}><div style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:600,color:T.text0}}>{title}</div>{sub&&<Mono color={T.text2} size={10} style={{display:"block",marginTop:2}}>{sub}</Mono>}</div>{action&&<div style={{flexShrink:0}}>{action}</div>}</div>;
export const Bp = ({children,onClick,small,disabled}) => <button onClick={onClick} disabled={disabled} className="bp" style={{background:"linear-gradient(135deg,#1a3a6b,#1e4080)",border:"1px solid #2a5298",color:"#93c5fd",fontFamily:"'JetBrains Mono',monospace",fontSize:small?10:11,padding:small?"4px 10px":"7px 16px",borderRadius:6,opacity:disabled?.5:1,letterSpacing:.5,transition:"all .15s",whiteSpace:"nowrap"}}>{children}</button>;
export const Bg = ({children,onClick,small}) => <button onClick={onClick} className="bg" style={{background:"transparent",border:`1px solid ${T.border}`,color:T.text2,fontFamily:"'JetBrains Mono',monospace",fontSize:small?10:11,padding:small?"4px 10px":"7px 16px",borderRadius:6,letterSpacing:.5,transition:"all .15s",whiteSpace:"nowrap"}}>{children}</button>;
export const Bd = ({children,onClick,small}) => <button onClick={onClick} style={{background:"#1e0909",border:"1px solid #7f1d1d",color:T.red,fontFamily:"'JetBrains Mono',monospace",fontSize:small?10:11,padding:small?"4px 10px":"7px 16px",borderRadius:6,letterSpacing:.5,transition:"all .15s",whiteSpace:"nowrap"}}>{children}</button>;
export const Tog = ({on,onChange}) => <div onClick={onChange} style={{width:38,height:21,borderRadius:11,background:on?`linear-gradient(90deg,${T.cyanDim},${T.cyan})`:T.bg3,border:`1px solid ${on?T.cyan+"44":T.border}`,position:"relative",cursor:"pointer",transition:"all .25s",flexShrink:0,boxShadow:on?`0 0 10px ${T.cyanGlow}`:null}}><div style={{position:"absolute",top:2,left:on?19:2,width:15,height:15,borderRadius:"50%",background:on?"#fff":T.text3,transition:"left .22s,background .22s",boxShadow:"0 1px 3px rgba(0,0,0,.4)"}}/></div>;
export const CTip = ({active,payload,label}) => { if(!active||!payload?.length)return null; return <div style={{background:T.bg1,border:`1px solid ${T.borderBright}`,borderRadius:8,padding:"10px 14px",boxShadow:"0 16px 40px rgba(0,0,0,.6)"}}><Mono color={T.text2} size={10}>{label}</Mono><div style={{marginTop:6,display:"flex",flexDirection:"column",gap:4}}>{payload.map((p,i)=><div key={i} style={{display:"flex",gap:10,alignItems:"center"}}><span style={{width:8,height:8,borderRadius:"50%",background:p.color,flexShrink:0}}/><Mono size={11}>{p.name}: <strong style={{color:T.text0}}>{Math.round(p.value)} kW</strong></Mono></div>)}</div></div>; };

/* ═══════════════════════════════════════════════════════
   KPI CARD
═══════════════════════════════════════════════════════ */
export const KPICard = ({label,value,sub,alert,color,compact}) => {
  const c = color||(alert?T.red:T.cyan);
  return <div className="kpic" style={{flex:1,minWidth:compact?120:0,background:`linear-gradient(135deg,${T.bg2},${T.surface})`,border:`1px solid ${alert?T.red+"33":T.border}`,borderRadius:12,padding:compact?"12px 14px":"16px 20px",boxShadow:alert?`0 0 30px ${T.redGlow}`:"none",position:"relative",overflow:"hidden",transition:"all .3s"}}>
    <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${c}55,transparent)`}}/>
    <Lbl>{label}</Lbl>
    <div style={{fontFamily:"'Syne',sans-serif",fontSize:compact?20:24,fontWeight:700,color:T.text0,lineHeight:1,animation:"ntick .4s ease"}}>{value}</div>
    {sub&&<Mono color={T.text2} size={9} style={{display:"block",marginTop:6}}>{sub}</Mono>}
    <div style={{position:"absolute",bottom:0,right:0,width:50,height:50,borderRadius:"50%",background:`radial-gradient(circle,${c}11,transparent 70%)`,transform:"translate(15px,15px)"}}/>
  </div>;
};

/* ═══════════════════════════════════════════════════════
   OVERLAY (mobile sheet)
═══════════════════════════════════════════════════════ */
export const Sheet = ({children,onClose,fromBottom}) => (
  <div style={{position:"fixed",inset:0,zIndex:300}}>
    <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,0,0,.75)",animation:"ovIn .2s ease"}}/>
    <div style={{position:"absolute",...(fromBottom?{bottom:0,left:0,right:0,borderRadius:"16px 16px 0 0",maxHeight:"88vh",overflowY:"auto",animation:"slideUp .25s ease"}:{top:0,right:0,bottom:0,width:"min(340px,100vw)",borderRadius:"12px 0 0 12px",overflowY:"auto",animation:"slideRight .25s ease"}),background:`linear-gradient(135deg,${T.bg2},${T.surface})`,border:`1px solid ${T.border}`}}>
      {children}
    </div>
  </div>
);
