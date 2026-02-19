import {T, Glass, CHead, Lbl, Mono, Bp, Bg, Chip, useBreakpoint} from "./ui";

/* ═══════════════════════════════════════════════════════
   ADMIN PAGE
═══════════════════════════════════════════════════════ */
export default function AdminPage({perms}) {
    const bp = useBreakpoint();
  if(!perms.manageUsers)return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:300,gap:14}}>
      <div style={{fontFamily:"'Syne',sans-serif",fontSize:48,color:T.border}}>⊘</div>
      <div style={{fontFamily:"'Syne',sans-serif",fontSize:16,color:T.text2}}>Access Restricted</div>
      <Mono color={T.text3} size={11}>Switch to Admin role to continue</Mono>
    </div>
  );
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:bp.sm?"1fr 1fr":"1fr 1fr 1fr",gap:10}}>
        {[["Total Users","4",T.text0],["Active Today","3",T.green],["Pending Invites","2",T.amber]].map(([k,v,c])=>(
          <div key={k} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:10,padding:"13px 16px"}}><Lbl>{k}</Lbl><div style={{fontFamily:"'Syne',sans-serif",fontSize:bp.sm?22:26,fontWeight:700,color:c}}>{v}</div></div>
        ))}
      </div>
      <Glass><CHead title="User Management" sub="Manage roles and access" action={<Bp small>+ Invite</Bp>}/>
        {bp.sm?(
          <div style={{padding:12,display:"flex",flexDirection:"column",gap:10}}>
            {USERS.map(u=>(
              <div key={u.email} style={{background:T.bg0,border:`1px solid ${T.border}`,borderRadius:10,padding:"12px 14px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}><div><Mono color={T.text0} size={12}>{u.name}</Mono><Mono color={T.text2} size={10} style={{display:"block",marginTop:3}}>{u.email}</Mono></div><Chip label={u.role}/></div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><Mono color={T.text3} size={10}>{u.last}</Mono><Bg small>Edit</Bg></div>
              </div>
            ))}
          </div>
        ):(
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr style={{borderBottom:`1px solid ${T.border}`}}>{["Name","Email","Role","Last Active",""].map(h=><th key={h} style={{padding:"9px 16px",textAlign:"left"}}><Lbl style={{marginBottom:0}}>{h}</Lbl></th>)}</tr></thead>
            <tbody>
              {USERS.map(u=>(
                <tr key={u.email} className="rhov" style={{borderBottom:`1px solid ${T.bg1}`,transition:"background .15s"}}>
                  <td style={{padding:"12px 16px"}}><Mono color={T.text0} size={12}>{u.name}</Mono></td>
                  <td style={{padding:"12px 16px"}}><Mono color={T.text2} size={11}>{u.email}</Mono></td>
                  <td style={{padding:"12px 16px"}}><Chip label={u.role}/></td>
                  <td style={{padding:"12px 16px"}}><Mono color={T.text3} size={10}>{u.last}</Mono></td>
                  <td style={{padding:"12px 16px"}}><Bg small>Edit</Bg></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Glass>
    </div>
  );
}
