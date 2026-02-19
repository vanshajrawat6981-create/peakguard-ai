import { T } from "./ui";

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
export const genHours = () => Array.from({ length: 24 }, (_, h) => {
  const base = 320 + Math.sin((h - 6) * Math.PI / 12) * 180;
  const noise = (Math.random() - 0.5) * 40;
  const f = Math.round(Math.max(150, base + noise + (h > 14 && h < 20 ? 130 : 0)));
  return { time:`${String(h).padStart(2,"0")}:00`, forecast:f, historical:h<18?f-Math.round((Math.random()-0.5)*18):null, upper:f+45, lower:Math.max(150,f-45), isPeak:h>=15&&h<=19 };
});

export const LOADS = [
  { id:1, name:"HVAC · Main Building",  loc:"Block A",     kw:145, crit:"high",     ctrl:true,  status:"online",  last:"12s" },
  { id:2, name:"Chiller Plant #1",       loc:"Utility",     kw:210, crit:"high",     ctrl:false, status:"online",  last:"8s"  },
  { id:3, name:"Lighting · Floors 1–5", loc:"Block A/B",   kw:42,  crit:"low",      ctrl:true,  status:"online",  last:"45s" },
  { id:4, name:"EV Charging Bay",        loc:"Parking",     kw:88,  crit:"medium",   ctrl:true,  status:"online",  last:"3s"  },
  { id:5, name:"Server Room Cooling",    loc:"Data Center", kw:95,  crit:"critical", ctrl:false, status:"online",  last:"2s"  },
  { id:6, name:"Workshop Machinery",     loc:"Block C",     kw:175, crit:"medium",   ctrl:true,  status:"offline", last:"2m"  },
  { id:7, name:"Cafeteria Equipment",    loc:"Block B",     kw:38,  crit:"low",      ctrl:true,  status:"online",  last:"18s" },
];
export const SUGGESTIONS = [
  { id:1, window:"15:00 – 18:00", reduce:180, conf:91, actions:[
    { id:1, load:"EV Charging Bay",        type:"Defer",         dur:3, kw:88, comfort:1, ok:false },
    { id:2, load:"HVAC · Main Building",   type:"Setpoint +2°C", dur:3, kw:52, comfort:3, ok:false },
    { id:3, load:"Lighting · Floors 1–5", type:"Dim 40%",        dur:3, kw:17, comfort:2, ok:false },
  ]},
  { id:2, window:"16:30 – 17:30", reduce:90, conf:78, actions:[
    { id:4, load:"Workshop Machinery",     type:"Pause cycle",   dur:1, kw:60, comfort:2, ok:false },
    { id:5, load:"Cafeteria Equipment",    type:"Standby mode",  dur:1, kw:28, comfort:1, ok:false },
  ]},
];
export const AUDIT = [
  { id:1, ts:"10:42:18", user:"j.smith",  role:"admin",    action:"Approved suggestion #A-1042", load:"HVAC · Main Building",  result:"success",  from:"24°C",      to:"26°C"       },
  { id:2, ts:"10:38:04", user:"m.jones",  role:"operator", action:"Rejected suggestion #A-1041", load:"EV Charging Bay",       result:"rejected", from:"—",         to:"—"          },
  { id:3, ts:"09:55:33", user:"j.smith",  role:"admin",    action:"Modified load constraints",   load:"Chiller Plant #1",      result:"success",  from:"minKw: 80", to:"minKw: 100" },
  { id:4, ts:"09:12:00", user:"system",   role:"auto",     action:"Auto-schedule executed",       load:"Lighting · Floors 1–5", result:"success",  from:"100%",      to:"60%"        },
  { id:5, ts:"08:30:45", user:"r.patel",  role:"operator", action:"Manual override",              load:"Workshop Machinery",    result:"failed",   from:"running",   to:"running"    },
];
export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const REPORT = { peak: MONTHS.map(m=>({m,actual:80+Math.random()*120,target:150})), savings: MONTHS.map(m=>({m,v:2000+Math.random()*3000})) };
export const PERMS = { viewer:{approve:false,execute:false,editLoads:false,manageUsers:false}, operator:{approve:true,execute:true,editLoads:false,manageUsers:false}, admin:{approve:true,execute:true,editLoads:true,manageUsers:true} };
export const NAV = [
  {id:"dashboard",ico:"◈",label:"Dashboard"},
  {id:"forecast",ico:"⌬",label:"Forecast"},
  {id:"suggestions",ico:"◎",label:"Suggestions"},
  {id:"loads",ico:"⊞",label:"Loads"},
  {id:"calendar",ico:"▦",label:"Calendar"},
  {id:"reports",ico:"▨",label:"Reports"},
  {id:"audit",ico:"▤",label:"Audit"},
  {id:"admin",ico:"⬡",label:"Admin",adminOnly:true},
];
export const USERS = [
  {name:"John Smith",  email:"j.smith@facility.com",  role:"admin",    last:"2m ago"},
  {name:"Maria Jones", email:"m.jones@facility.com",  role:"operator", last:"1h ago"},
  {name:"Raj Patel",   email:"r.patel@facility.com",  role:"operator", last:"3h ago"},
  {name:"Sara Chen",   email:"s.chen@facility.com",   role:"viewer",   last:"1d ago"},
];
export const EV_META = [{d:3,type:"holiday",label:"Holiday"},{d:7,type:"maintenance",label:"Maint."},{d:12,type:"exam",label:"Exam"},{d:15,type:"peak",label:"Peak Risk"},{d:19,type:"today",label:"Today"},{d:22,type:"custom",label:"Event"},{d:28,type:"maintenance",label:"Maint." }];
export const EV_COLOR = {holiday:T.cyan,maintenance:T.amber,exam:"#a78bfa",peak:T.red,today:T.gold,custom:"#22d3ee"};