import {T, Glass, CHead, Lbl, Mono, Bg, Chip, useBreakpoint} from "./ui";

/* ═══════════════════════════════════════════════════════
   AUDIT PAGE
═══════════════════════════════════════════════════════ */
export default function AuditPage() {
  const bp = useBreakpoint();
  const [q,setQ]=useState("");
  const filtered=AUDIT.filter(l=>!q||[l.user,l.action,l.load].join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Filter by user, action, load…" style={{flex:1,minWidth:160,background:T.bg2,border:`1px solid ${T.border}`,color:T.text0,padding:"8px 12px",borderRadius:8,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}/>
        {!bp.sm&&["User","Load","Date Range"].map(f=><Bg key={f} small>{f}</Bg>)}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {filtered.map((l,i)=>(
          <div key={l.id} style={{background:`linear-gradient(135deg,${T.bg2},${T.surface})`,border:`1px solid ${T.border}`,borderLeft:`3px solid ${l.result==="success"?T.green:l.result==="rejected"?T.amber:T.red}`,borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"flex-start",gap:12,animation:`fadeUp .3s ease ${i*40}ms both`}}>
            <div style={{paddingTop:1,flexShrink:0}}><Mono color={T.text3} size={10}>{l.ts}</Mono></div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6,flexWrap:"wrap"}}>
                <Mono color={T.text0} size={bp.sm?11:12} style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:bp.sm?"nowrap":"normal",maxWidth:bp.sm?"160px":"none"}}>{l.action}</Mono>
                <Chip label={l.result}/>
              </div>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:l.from!=="—"?8:0}}>
                <div style={{display:"flex",gap:5,alignItems:"center"}}><Mono color={T.text3} size={9}>User</Mono><Chip label={l.role} style={{fontSize:9,padding:"1px 6px"}}/><Mono color={T.text2} size={10}>{l.user}</Mono></div>
                {!bp.xs&&<div style={{display:"flex",gap:5}}><Mono color={T.text3} size={9}>Load</Mono><Mono color={T.text1} size={10} style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:130}}>{l.load}</Mono></div>}
              </div>
              {l.from!=="—"&&(
                <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                  <code style={{background:"#1e0909",border:"1px solid #7f1d1d44",color:T.red,padding:"2px 8px",borderRadius:4,fontSize:10,fontFamily:"'JetBrains Mono',monospace"}}>{l.from}</code>
                  <span style={{color:T.text3}}>→</span>
                  <code style={{background:"#071a10",border:`1px solid ${T.green}33`,color:T.green,padding:"2px 8px",borderRadius:4,fontSize:10,fontFamily:"'JetBrains Mono',monospace"}}>{l.to}</code>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
