import {T, Glass, CHead, Mono, Bp, Bg, Bd, ComfortBar, useBreakpoint} from "./ui";

/* ═══════════════════════════════════════════════════════
   SUGGESTIONS PAGE
═══════════════════════════════════════════════════════ */
export default function SuggestionsPage({suggs,perms,approve,fire}) {
    const bp = useBreakpoint();
  const [simId,setSimId]=useState(null);
  const simulate=(id)=>{ setSimId(id); setTimeout(()=>{ setSimId(null); fire("Simulation complete — projected reduction: 164 kW"); },2200); };
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      {suggs.map(s=>{
        const total=s.actions.reduce((a,b)=>a+b.kw,0);
        const done=s.actions.filter(a=>a.ok).length;
        return (
          <Glass key={s.id}>
            <div style={{padding:"14px 16px",borderBottom:`1px solid ${T.border}`,background:`linear-gradient(90deg,${T.redGlow},transparent)`}}>
              <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:10,alignItems:"flex-start"}}>
                <div><div style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:700,color:T.text0,marginBottom:4}}>Peak Window</div><Mono color={T.gold} size={bp.sm?12:13}>{s.window}</Mono></div>
                <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
                  {[["Required",`${s.reduce} kW`,T.red],["Confidence",`${s.conf}%`,T.green],["Potential",`−${total} kW`,T.cyan],["Approved",`${done}/${s.actions.length}`,T.text1]].map(([k,v,c])=>(
                    <div key={k}><Lbl>{k}</Lbl><Mono color={c} size={12}>{v}</Mono></div>
                  ))}
                </div>
              </div>
              <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
                {perms.execute&&<Bg small onClick={()=>simulate(s.id)}>{simId===s.id?"⟳ Running…":"Simulate"}</Bg>}
                {perms.approve&&<Bp small onClick={()=>fire("All actions approved")}>Approve All</Bp>}
                <Bd small onClick={()=>fire("Plan rejected","err")}>Reject</Bd>
              </div>
            </div>
            <div style={{padding:bp.sm?12:"0 16px"}}>
              {bp.sm?(
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {s.actions.map(a=>(
                    <div key={a.id} style={{background:T.bg0,border:`1px solid ${T.border}`,borderRadius:10,padding:12,opacity:a.ok?.5:1}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><Mono color={T.text0} size={12}>{a.load}</Mono><Mono color={T.green} size={12}>−{a.kw} kW</Mono></div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div style={{display:"flex",gap:8}}><Mono color={T.text2} size={10}>{a.type}</Mono><Mono color={T.text2} size={10}>{a.dur}h</Mono></div><ComfortBar score={a.comfort}/></div>
                      {a.ok?<Mono color={T.green} size={10}>✓ Scheduled</Mono>:perms.approve?<Bp small onClick={()=>approve(s.id,a.id)}>Approve</Bp>:<Mono color={T.text3} size={10}>Pending approval</Mono>}
                    </div>
                  ))}
                </div>
              ):(
                <>
                  <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 70px 90px 90px 110px",padding:"10px 0",borderBottom:`1px solid ${T.border}`}}>
                    {["Load","Action","Duration","Reduction","Comfort","Status"].map(h=><Lbl key={h}>{h}</Lbl>)}
                  </div>
                  {s.actions.map((a,ai)=>(
                    <div key={a.id} style={{display:"grid",gridTemplateColumns:"2fr 1fr 70px 90px 90px 110px",alignItems:"center",padding:"12px 0",borderBottom:ai<s.actions.length-1?`1px solid ${T.bg0}`:"none",opacity:a.ok?.5:1,transition:"opacity .3s"}}>
                      <Mono color={T.text0} size={12}>{a.load}</Mono>
                      <Mono color={T.text2} size={11}>{a.type}</Mono>
                      <Mono color={T.text2} size={11}>{a.dur}h</Mono>
                      <Mono color={T.green} size={12}>−{a.kw} kW</Mono>
                      <ComfortBar score={a.comfort}/>
                      <div>{a.ok?<div style={{display:"flex",gap:5}}><span style={{color:T.green}}>✓</span><Mono color={T.green} size={10}>Scheduled</Mono></div>:perms.approve?<button onClick={()=>approve(s.id,a.id)} style={{background:`${T.green}15`,border:`1px solid ${T.green}44`,color:T.green,padding:"4px 10px",borderRadius:5,fontFamily:"'JetBrains Mono',monospace",fontSize:10,cursor:"pointer"}}>Approve</button>:<Mono color={T.text3} size={10}>Pending</Mono>}</div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </Glass>
        );
      })}
    </div>
  );
}
