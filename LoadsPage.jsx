import {T, Glass, CHead, Mono, Bp, Bg, Chip, Tog, Sheet, useBreakpoint} from "./ui";

/* ═══════════════════════════════════════════════════════
   LOADS PAGE
═══════════════════════════════════════════════════════ */
export default function LoadsPage({loads,setLoads,perms,fire}) {
    const bp = useBreakpoint();
  const [sel,setSel]=useState(null);
  const [tab,setTab]=useState("config");
  const TABS=["config","constraints","endpoint","test"];

  const togCtrl=(id,e)=>{ e.stopPropagation(); if(!perms.editLoads)return fire("Admin access required","err"); setLoads(p=>p.map(l=>l.id===id?{...l,ctrl:!l.ctrl}:l)); fire("Saved"); };

  const DrawerInner=()=>(
    <>
      <div style={{padding:"14px 16px",borderBottom:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div><div style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:600,color:T.text0,marginBottom:3}}>{sel?.name}</div><Mono color={T.text2} size={10}>{sel?.loc} · {sel?.kw} kW avg</Mono></div>
        <button onClick={()=>setSel(null)} style={{background:T.bg3,border:`1px solid ${T.border}`,color:T.text2,width:28,height:28,borderRadius:6,fontSize:14}}>×</button>
      </div>
      <div style={{display:"flex",borderBottom:`1px solid ${T.border}`}}>
        {TABS.map(t=><button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"8px 2px",background:tab===t?T.bg3:"none",border:"none",borderBottom:`2px solid ${tab===t?T.gold:"transparent"}`,color:tab===t?T.gold:T.text2,fontFamily:"'JetBrains Mono',monospace",fontSize:9,textTransform:"uppercase",letterSpacing:1}}>{t}</button>)}
      </div>
      <div style={{padding:16}}>
        {tab==="config"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
          {[["Name",sel?.name],["Location",sel?.loc],["Avg kW",String(sel?.kw)],["Criticality",sel?.crit]].map(([k,v])=>(
            <div key={k}><Lbl>{k}</Lbl><input defaultValue={v} disabled={!perms.editLoads} style={{width:"100%",background:T.bg0,border:`1px solid ${T.border}`,color:perms.editLoads?T.text0:T.text2,padding:"7px 10px",borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}/></div>
          ))}
          {perms.editLoads&&<Bp onClick={()=>fire("Configuration saved")}>Save Changes</Bp>}
        </div>}
        {tab==="constraints"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
          {[["Min kW","50"],["Max kW","220"],["Min Off (min)","15"],["Max Off (min)","120"]].map(([k,v])=>(
            <div key={k}><Lbl>{k}</Lbl><input defaultValue={v} disabled={!perms.editLoads} style={{width:"100%",background:T.bg0,border:`1px solid ${T.border}`,color:T.text0,padding:"7px 10px",borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}/></div>
          ))}
        </div>}
        {tab==="endpoint"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
          {[["API Endpoint","https://bms.local/api/v2/loads/42"],["Auth Token","••••••••••••"]].map(([k,v])=>(
            <div key={k}><Lbl>{k}</Lbl><input defaultValue={v} type={k==="Auth Token"?"password":"text"} style={{width:"100%",background:T.bg0,border:`1px solid ${T.border}`,color:T.text0,padding:"7px 10px",borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}/></div>
          ))}
        </div>}
        {tab==="test"&&<div style={{display:"flex",flexDirection:"column",gap:12}}>
          <Mono size={11} color={T.text2}>Verify BMS connectivity.</Mono>
          <Bg onClick={()=>fire("Test sent — 200 OK · 38ms")}>⬡ Send Test</Bg>
          <div style={{background:T.bg0,border:`1px solid ${T.border}`,borderRadius:8,padding:"12px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:10,lineHeight:1.9}}>
            <div><span style={{color:T.text3}}>{">"} </span><span style={{color:T.green}}>Connected</span></div>
            <div><span style={{color:T.text3}}>{">"} </span><span style={{color:T.text1}}>200 OK · 38ms</span></div>
            <div><span style={{color:T.text3}}>{">"} </span><span style={{color:T.cyan}}>Last: 2s ago</span></div>
          </div>
        </div>}
      </div>
    </>
  );

  return (
    <div style={{display:"flex",gap:14,flexDirection:bp.md?"column":"row"}}>
      <Glass style={{flex:1}}>
        <CHead title="Load Inventory" sub={`${loads.length} registered · ${loads.filter(l=>l.ctrl).length} controllable`} action={perms.editLoads&&<Bp small>+ Add</Bp>}/>
        {bp.sm?(
          <div style={{padding:12,display:"flex",flexDirection:"column",gap:10}}>
            {loads.map(l=>(
              <div key={l.id} onClick={()=>setSel(l)} className="rhov" style={{background:sel?.id===l.id?T.bg3:T.bg0,border:`1px solid ${T.border}`,borderRadius:10,padding:"12px 14px",cursor:"pointer",transition:"background .15s"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                  <div><div style={{display:"flex",gap:7,alignItems:"center",marginBottom:4}}><LiveDot color={l.status==="online"?T.green:T.text3}/><Mono color={T.text0} size={12}>{l.name}</Mono></div><Mono color={T.text2} size={10}>{l.loc} · {l.last} ago</Mono></div>
                  <Mono color={T.cyan} size={13}>{l.kw} kW</Mono>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",gap:6}}><Chip label={l.crit}/><Chip label={l.status}/></div><Tog on={l.ctrl} onChange={e=>togCtrl(l.id,e)}/></div>
              </div>
            ))}
          </div>
        ):(
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr style={{borderBottom:`1px solid ${T.border}`}}>{["Name","Location","Avg kW","Criticality","Ctrl","Status","Response",""].map(h=><th key={h} style={{padding:"8px 14px",textAlign:"left"}}><Lbl style={{marginBottom:0}}>{h}</Lbl></th>)}</tr></thead>
              <tbody>
                {loads.map(l=>(
                  <tr key={l.id} className="rhov" onClick={()=>setSel(l)} style={{borderBottom:`1px solid ${T.bg1}`,background:sel?.id===l.id?T.bg3:"transparent",cursor:"pointer",transition:"background .15s"}}>
                    <td style={{padding:"11px 14px"}}><div style={{display:"flex",gap:8,alignItems:"center"}}><LiveDot color={l.status==="online"?T.green:T.text3}/><Mono color={T.text0} size={12}>{l.name}</Mono></div></td>
                    <td style={{padding:"11px 14px"}}><Mono color={T.text2} size={11}>{l.loc}</Mono></td>
                    <td style={{padding:"11px 14px"}}><Mono color={T.cyan} size={12}>{l.kw}</Mono></td>
                    <td style={{padding:"11px 14px"}}><Chip label={l.crit}/></td>
                    <td style={{padding:"11px 14px"}}><Tog on={l.ctrl} onChange={e=>togCtrl(l.id,e)}/></td>
                    <td style={{padding:"11px 14px"}}><Chip label={l.status}/></td>
                    <td style={{padding:"11px 14px"}}><Mono color={T.text3} size={10}>{l.last} ago</Mono></td>
                    <td style={{padding:"11px 14px"}}><Bg small>Edit</Bg></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Glass>
      {sel&&(bp.md
        ?<Sheet onClose={()=>setSel(null)} fromBottom={bp.sm}><DrawerInner/></Sheet>
        :<Glass style={{width:286,flexShrink:0,animation:"fadeUp .2s ease"}}><DrawerInner/></Glass>
      )}
    </div>
  );
}
