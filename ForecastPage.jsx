import {T, Glass, CHead, Mono, useBreakpoint} from "./ui";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

/* ═══════════════════════════════════════════════════════
   FORECAST PAGE
═══════════════════════════════════════════════════════ */
export default function ForecastPage({chartData}) {
  const bp = useBreakpoint();
  const [horizon,setH]=useState("24h");
  const [res,setR]=useState("1h");
  const Seg=({opts,val,set})=>(
    <div style={{display:"flex",background:T.bg2,borderRadius:6,padding:2,border:`1px solid ${T.border}`}}>
      {opts.map(o=><button key={o} onClick={()=>set(o)} style={{padding:"4px 10px",borderRadius:4,background:val===o?T.bg3:"none",border:`1px solid ${val===o?T.borderBright:"transparent"}`,color:val===o?T.text0:T.text2,fontFamily:"'JetBrains Mono',monospace",fontSize:10,transition:"all .15s"}}>{o}</button>)}
    </div>
  );
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{display:"flex",gap:8,alignItems:"center"}}><Mono size={10}>Horizon</Mono><Seg opts={["24h","48h","7d"]} val={horizon} set={setH}/></div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}><Mono size={10}>Resolution</Mono><Seg opts={["15m","1h","4h"]} val={res} set={setR}/></div>
      </div>
      <Glass><CHead title="Load Forecast Curve" sub="AI demand prediction with CI bands"/>
        <div style={{padding:"14px 14px 12px"}}>
          <ResponsiveContainer width="100%" height={bp.sm?170:240}>
            <AreaChart data={chartData} margin={{left:-20,right:6}}>
              <defs><linearGradient id="fg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.gold} stopOpacity={.2}/><stop offset="100%" stopColor={T.gold} stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="2 6" stroke={T.border} vertical={false}/>
              <XAxis dataKey="time" tick={{fill:T.text2,fontSize:bp.sm?8:9}} axisLine={false} tickLine={false} interval={bp.sm?5:3}/>
              <YAxis tick={{fill:T.text2,fontSize:9}} axisLine={false} unit=" kW" width={56}/>
              <Tooltip content={<CTip/>}/>
              <Area type="monotone" dataKey="forecast" stroke={T.gold} strokeWidth={2} fill="url(#fg1)" dot={false} name="Forecast"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Glass>
      <Glass><CHead title="Peak Probability Heatmap" sub="Hour-by-hour peak likelihood"/>
        <div style={{padding:"12px 14px 16px"}}>
          <div style={{display:"grid",gridTemplateColumns:`repeat(${bp.sm?12:24},1fr)`,gap:3,height:56}}>
            {chartData.filter((_,i)=>bp.sm?i%2===0:true).map((d,i)=>{
              const prob=d.isPeak?.82+Math.random()*.12:Math.random()*.25;
              return <div key={i} title={`${d.time} · ${Math.round(prob*100)}%`} style={{borderRadius:3,cursor:"pointer",background:`rgba(248,113,113,${prob*0.9})`,display:"flex",alignItems:"flex-end",justifyContent:"center",paddingBottom:2}}>
                {!bp.sm&&<span style={{fontSize:7,color:`rgba(255,255,255,${Math.max(0,prob-.2)})`,fontFamily:"JetBrains Mono"}}>{d.time.slice(0,2)}</span>}
              </div>;
            })}
          </div>
        </div>
      </Glass>
      <Glass><CHead title="Cost Projection" sub="Estimated demand charges per interval"/>
        <div style={{padding:"14px 14px 12px"}}>
          <ResponsiveContainer width="100%" height={bp.sm?150:190}>
            <BarChart data={chartData.filter((_,i)=>i%2===0)} margin={{left:-20,right:6}}>
              <CartesianGrid strokeDasharray="2 6" stroke={T.border} vertical={false}/>
              <XAxis dataKey="time" tick={{fill:T.text2,fontSize:bp.sm?8:9}} axisLine={false} tickLine={false} interval={bp.sm?3:1}/>
              <YAxis tick={{fill:T.text2,fontSize:9}} axisLine={false} unit=" $" width={46}/>
              <Tooltip content={<CTip/>}/>
              <Bar dataKey="forecast" fill={T.cyanDim} opacity={.7} radius={[3,3,0,0]} name="Est. Cost"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Glass>
    </div>
  );
}
