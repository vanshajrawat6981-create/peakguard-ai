import {T, Glass, Lbl, Mono, useBreakpoint} from "./ui";

/* ═══════════════════════════════════════════════════════
   CALENDAR PAGE
═══════════════════════════════════════════════════════ */
export default function CalPage() {
  const bp = useBreakpoint();
  const days=Array.from({length:28},(_,i)=>i+1);
  const DAY_LABELS=bp.sm?["M","T","W","T","F","S","S"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:bp.sm?15:17,fontWeight:700,color:T.text0}}>February 2026</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {Object.entries(EV_COLOR).filter(([k])=>k!=="today").map(([t,c])=>(
            <div key={t} style={{display:"flex",gap:5,alignItems:"center"}}><div style={{width:7,height:7,borderRadius:"50%",background:c}}/><Mono color={T.text2} size={9}>{t}</Mono></div>
          ))}
        </div>
      </div>
      <Glass>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",borderBottom:`1px solid ${T.border}`}}>
          {DAY_LABELS.map((d,i)=><div key={i} style={{padding:bp.sm?"7px 4px":"9px",textAlign:"center"}}><Lbl style={{marginBottom:0}}>{d}</Lbl></div>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)"}}>
          {days.map(d=>{
            const ev=EV_META.find(e=>e.d===d);
            const isToday=d===19;
            const c=ev?EV_COLOR[ev.type]:null;
            return (
              <div key={d} className="rhov" style={{minHeight:bp.sm?60:78,padding:bp.sm?"7px 6px":"10px",borderRight:`1px solid ${T.bg1}`,borderBottom:`1px solid ${T.bg1}`,background:isToday?`${T.gold}0a`:"transparent",cursor:"pointer",transition:"background .15s"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:bp.sm?11:12,color:isToday?T.gold:T.text2,fontWeight:isToday?600:400,width:22,height:22,borderRadius:"50%",border:isToday?`1px solid ${T.gold}66`:"none",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:isToday?`0 0 8px ${T.goldGlow}`:"none"}}>{d}</div>
                {ev&&!bp.xs&&<div style={{marginTop:5,background:`${c}15`,borderLeft:`2px solid ${c}`,borderRadius:"0 4px 4px 0",padding:"2px 5px"}}><Mono color={c} size={bp.sm?8:9}>{ev.label}</Mono></div>}
                {ev&&bp.xs&&<div style={{marginTop:3,width:5,height:5,borderRadius:"50%",background:c}}/>}
              </div>
            );
          })}
        </div>
      </Glass>
    </div>
  );
}
