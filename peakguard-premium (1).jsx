
import { useState, useEffect, useCallback } from "react";
import {
  T, useBreakpoint, CSS, Mono, LiveDot, Skel, Sheet
} from "./ui";

import {
  genHours, LOADS, SUGGESTIONS, PERMS, NAV
} from "./data";

import Dashboard from "./Dashboard";
import ForecastPage from "./ForecastPage";
import SuggestionsPage from "./SuggestionsPage";
import LoadsPage from "./LoadsPage";
import CalPage from "./CalPage";
import ReportsPage from "./ReportsPage";
import AuditPage from "./AuditPage";
import AdminPage from "./AdminPage";

/* ═══════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════ */
export default function App() {
  const bp = useBreakpoint();
  const [role,setRole]         = useState("operator");
  const [page,setPage]         = useState("dashboard");
  const [sidebar,setSidebar]   = useState(true);
  const [showAlert,setShowAlert]= useState(true);
  const [toast,setToast]       = useState(null);
  const [liveKw,setLiveKw]     = useState(487);
  const [chartData]            = useState(genHours);
  const [loads,setLoads]       = useState(LOADS);
  const [suggs,setSuggs]       = useState(SUGGESTIONS);
  const [loading,setLoading]   = useState(false);
  const [mMenu,setMMenu]       = useState(false);
  const perms = PERMS[role];
  const isAdmin = role==="admin";
  const navItems = NAV.filter(n=>!n.adminOnly||isAdmin);

  useEffect(()=>{
    const t=setInterval(()=>setLiveKw(v=>Math.round(Math.max(300,Math.min(720,v+(Math.random()-.5)*18)))),2000);
    return()=>clearInterval(t);
  },[]);

  const fire = useCallback((msg,type="ok")=>{ setToast({msg,type}); setTimeout(()=>setToast(null),3500); },[]);

  const approve=(sid,aid)=>{
    if(!perms.approve)return fire("Permission denied — Operator role required","err");
    setSuggs(p=>p.map(s=>s.id===sid?{...s,actions:s.actions.map(a=>a.id===aid?{...a,ok:true}:a)}:s));
    fire("Action approved and scheduled");
  };

  const go=(p)=>{ setLoading(true); setMMenu(false); setTimeout(()=>{ setPage(p); setLoading(false); },180); };

  /* ── SIDEBAR (desktop) ── */
  const SB = () => (
    <div style={{width:sidebar?220:52,background:`linear-gradient(180deg,${T.bg1},${T.bg0})`,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",transition:"width .22s cubic-bezier(.4,0,.2,1)",flexShrink:0,overflow:"hidden"}}>
      <div style={{padding:"15px 14px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:10,minHeight:54}}>
        <div style={{width:28,height:28,flexShrink:0,background:`linear-gradient(135deg,${T.gold}55,${T.gold}22)`,border:`1px solid ${T.gold}66`,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:T.gold,boxShadow:`0 0 20px ${T.goldGlow}`}}>⬡</div>
        {sidebar&&<div><div style={{fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:700,color:T.text0,letterSpacing:2,textTransform:"uppercase"}}>PeakGuard</div><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:T.goldDim,letterSpacing:2,textTransform:"uppercase"}}>AI Platform</div></div>}
      </div>
      {sidebar&&<div style={{padding:"8px 14px",borderBottom:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:8}}><LiveDot/><Mono color={T.green} size={10}>LIVE · {liveKw} kW</Mono></div>}
      <nav style={{flex:1,padding:"8px 0",overflowY:"auto"}}>
        {navItems.map(n=>(
          <button key={n.id} onClick={()=>go(n.id)} className={`nhov${page===n.id?" act":""}`} style={{width:"100%",background:page===n.id?T.bg3:"none",border:"none",borderLeft:`2px solid ${page===n.id?T.gold:"transparent"}`,color:page===n.id?T.gold:T.text2,padding:sidebar?"10px 14px":"10px 0",display:"flex",alignItems:"center",justifyContent:sidebar?"flex-start":"center",gap:10,fontFamily:"'JetBrains Mono',monospace",fontSize:11,letterSpacing:.5,transition:"all .15s"}}>
            <span style={{fontSize:15,flexShrink:0}}>{n.ico}</span>
            {sidebar&&n.label}
          </button>
        ))}
      </nav>
      {sidebar&&<div style={{padding:"12px 14px",borderTop:`1px solid ${T.border}`}}><Lbl>Demo Role</Lbl><select value={role} onChange={e=>setRole(e.target.value)} style={{width:"100%",background:T.bg3,border:`1px solid ${T.border}`,color:T.gold,padding:"6px 10px",borderRadius:6,fontFamily:"'JetBrains Mono',monospace",fontSize:11}}><option value="viewer">Viewer</option><option value="operator">Operator</option><option value="admin">Admin</option></select></div>}
      <button onClick={()=>setSidebar(v=>!v)} style={{background:"none",border:"none",borderTop:`1px solid ${T.border}`,color:T.text3,padding:"9px",fontSize:14,transition:"color .2s"}}>{sidebar?"◂":"▸"}</button>
    </div>
  );

  /* ── MOBILE TOP BAR ── */
  const MTB = () => (
    <div style={{background:`linear-gradient(90deg,${T.bg1},${T.bg0})`,borderBottom:`1px solid ${T.border}`,padding:"0 14px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
      <div style={{display:"flex",alignItems:"center",gap:9}}>
        <div style={{width:26,height:26,background:`linear-gradient(135deg,${T.gold}55,${T.gold}22)`,border:`1px solid ${T.gold}66`,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:T.gold}}>⬡</div>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:700,color:T.text0,letterSpacing:2,textTransform:"uppercase"}}>PeakGuard</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{display:"flex",alignItems:"center",gap:6}}><LiveDot/><Mono color={T.green} size={10}>{liveKw} kW</Mono></div>
        <button onClick={()=>setMMenu(true)} style={{background:T.bg2,border:`1px solid ${T.border}`,color:T.text1,width:32,height:32,borderRadius:7,fontSize:14}}>☰</button>
      </div>
    </div>
  );

  /* ── DESKTOP TOP BAR ── */
  const DTB = () => (
    <div style={{background:`linear-gradient(90deg,${T.bg1},${T.bg0})`,borderBottom:`1px solid ${T.border}`,padding:"0 24px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
      <div style={{display:"flex",alignItems:"center",gap:14}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:14,fontWeight:700,color:T.text0,letterSpacing:1,textTransform:"uppercase"}}>{NAV.find(n=>n.id===page)?.label}</div>
        <div style={{width:1,height:16,background:T.border}}/>
        <Mono color={T.text2} size={10}>THU 19 FEB 2026 · 09:42 UTC</Mono>
      </div>
      <div style={{display:"flex",gap:10,alignItems:"center"}}>
        <div style={{padding:"4px 12px",background:T.bg2,border:`1px solid ${T.border}`,borderRadius:6,display:"flex",gap:6}}><Mono color={T.text2} size={10}>Facility:</Mono><Mono color={T.cyan} size={10}>Westbrook Campus</Mono></div>
        <div style={{padding:"4px 12px",background:`${T.goldGlow}`,border:`1px solid ${T.gold}33`,borderRadius:6}}><Mono color={T.gold} size={10}>{role.toUpperCase()}</Mono></div>
      </div>
    </div>
  );

  /* ── MOBILE MENU SHEET ── */
  const MM = () => (
    <Sheet onClose={()=>setMMenu(false)} fromBottom>
      <div style={{padding:"18px 18px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:700,color:T.text0}}>Navigation</div>
          <button onClick={()=>setMMenu(false)} style={{background:T.bg3,border:`1px solid ${T.border}`,color:T.text2,width:30,height:30,borderRadius:6,fontSize:16}}>×</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:18}}>
          {navItems.map(n=>(
            <button key={n.id} onClick={()=>go(n.id)} style={{background:page===n.id?T.bg3:"transparent",border:`1px solid ${page===n.id?T.gold:T.border}`,color:page===n.id?T.gold:T.text2,borderRadius:8,padding:"12px 14px",display:"flex",alignItems:"center",gap:8,fontFamily:"'JetBrains Mono',monospace",fontSize:11,transition:"all .15s"}}>
              <span style={{fontSize:14}}>{n.ico}</span>{n.label}
            </button>
          ))}
        </div>
        <div style={{borderTop:`1px solid ${T.border}`,padding:"14px 0 20px"}}>
          <Lbl>Demo Role</Lbl>
          <select value={role} onChange={e=>{setRole(e.target.value);setMMenu(false);}} style={{width:"100%",background:T.bg3,border:`1px solid ${T.border}`,color:T.gold,padding:"8px 12px",borderRadius:8,fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>
            <option value="viewer">Viewer</option><option value="operator">Operator</option><option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </Sheet>
  );

  return (
    <div style={{fontFamily:"'JetBrains Mono',monospace",background:T.bg0,color:T.text1,height:"100vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <style>{CSS}</style>

      {/* Alert */}
      {showAlert&&(
        <div style={{background:`linear-gradient(90deg,#1a0000,#2d0808,#1a0000)`,borderBottom:`1px solid #7f1d1d44`,padding:"7px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexShrink:0,position:"relative",zIndex:10}}>
          <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:T.red}}/>
          <div style={{display:"flex",gap:8,alignItems:"center",minWidth:0,overflow:"hidden"}}>
            <span style={{color:T.red,animation:"pulse 1s infinite",fontSize:11,flexShrink:0}}>▲</span>
            <Mono color="#fca5a5" size={bp.sm?10:11} style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
              {bp.sm?"PEAK RISK · Today 15:00–18:00 · +180 kW":"PEAK RISK — HIGH PROBABILITY · Today 15:00–18:00 · Estimated overage +180 kW · Immediate action required"}
            </Mono>
          </div>
          <button onClick={()=>setShowAlert(false)} style={{background:"none",border:`1px solid #7f1d1d44`,color:T.text2,padding:"2px 8px",borderRadius:4,fontSize:11,flexShrink:0}}>✕</button>
        </div>
      )}

      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        {!bp.md&&<SB/>}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          {bp.md?<MTB/>:<DTB/>}
          <div style={{flex:1,overflowY:"auto",padding:bp.sm?"12px":"20px",paddingBottom:bp.md?"72px":undefined}}>
            {loading?(
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                <div style={{display:"flex",gap:10}}><Skel h={80} r={12}/><Skel h={80} r={12}/></div>
                <Skel h={260} r={12}/><Skel h={140} r={12}/>
              </div>
            ):(
              <div style={{animation:"fadeUp .28s ease"}}>
                {page==="dashboard"   &&<Dashboard   chartData={chartData} liveKw={liveKw} suggs={suggs} perms={perms} approve={approve} fire={fire} />}
                {page==="forecast"    &&<ForecastPage chartData={chartData} />}
                {page==="suggestions" &&<SuggestionsPage suggs={suggs} perms={perms} approve={approve} fire={fire} />}
                {page==="loads"       &&<LoadsPage loads={loads} setLoads={setLoads} perms={perms} fire={fire} />}
                {page==="calendar"    &&<CalPage />}
                {page==="reports"     &&<ReportsPage />}
                {page==="audit"       &&<AuditPage />}
                {page==="admin"       &&<AdminPage perms={perms} />}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile bottom nav */}
      {bp.md&&(
        <div className="bnav" style={{position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:`linear-gradient(180deg,${T.bg1}f2,${T.bg0})`,borderTop:`1px solid ${T.border}`,display:"flex",padding:"6px 0",backdropFilter:"blur(12px)"}}>
          {navItems.slice(0,4).map(n=>(
            <button key={n.id} onClick={()=>go(n.id)} style={{flex:1,background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"4px",color:page===n.id?T.gold:T.text3,transition:"color .15s"}}>
              <span style={{fontSize:17}}>{n.ico}</span>
              <Mono color={page===n.id?T.gold:T.text3} size={8}>{n.label}</Mono>
            </button>
          ))}
          <button onClick={()=>setMMenu(true)} style={{flex:1,background:"none",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"4px",color:T.text3}}>
            <span style={{fontSize:17}}>☰</span>
            <Mono color={T.text3} size={8}>More</Mono>
          </button>
        </div>
      )}

      {mMenu&&<MM/>}

      {/* Toast */}
      {toast&&(
        <div style={{position:"fixed",bottom:bp.md?84:24,right:14,left:bp.sm?14:"auto",zIndex:9999,background:toast.type==="err"?"#1a0505":T.bg2,border:`1px solid ${toast.type==="err"?"#7f1d1d":T.green+"55"}`,padding:"10px 16px",borderRadius:10,boxShadow:"0 20px 60px rgba(0,0,0,.7)",animation:"fadeUp .25s ease",display:"flex",alignItems:"center",gap:10}}>
          <span style={{color:toast.type==="err"?T.red:T.green,fontSize:12}}>{toast.type==="err"?"✕":"✓"}</span>
          <Mono color={toast.type==="err"?"#fca5a5":"#a7f3d0"} size={12}>{toast.msg}</Mono>
        </div>
      )}
    </div>
  );
}
