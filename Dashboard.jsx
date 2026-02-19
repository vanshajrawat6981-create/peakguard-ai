import {T, Glass, CHead, Mono, Bp, KPICard, ComfortBar, useBreakpoint} from "./ui";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

/* ═══════════════════════════════════════════════════════
   DASHBOARD PAGE
═══════════════════════════════════════════════════════ */
export default function Dashboard({chartData,liveKw,suggs,perms,approve,fire}) {
  const bp = useBreakpoint()
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"grid",gridTemplateColumns:bp.sm?"1fr 1fr":"repeat(4,1fr)",gap:10}}>
        <KPICard label="Current Load"     value={`${liveKw} kW`} sub="Live · 2s"           alert={liveKw>450}  compact={bp.sm}/>
        <KPICard label="Peak Prediction"  value="712 kW"         sub="Expected 16:30"       alert color={T.amber} compact={bp.sm}/>
        <KPICard label="Expected Cost"    value="$3,840"         sub="Without action"       color={T.text1}      compact={bp.sm}/>
        <KPICard label="Potential Savings"value="$680"           sub="3 suggested actions"  color={T.green}      compact={bp.sm}/>
      </div>

      <div style={{display:"flex",flexDirection:bp.md?"column":"row",gap:14}}>
        {/* Chart */}
        <Glass style={{flex:1}}>
          <CHead title="Load Forecast — Today" sub="Historical + AI prediction with confidence band"/>
          <div style={{padding:"14px 14px 12px"}}>
            <ResponsiveContainer width="100%" height={bp.sm?190:250}>
              <AreaChart data={chartData} margin={{left:-20,right:6}}>
                <defs>
                  <linearGradient id="dg1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={T.cyan} stopOpacity={.18}/>
                    <stop offset="100%" stopColor={T.cyan} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 6" stroke={T.border} vertical={false}/>
                <XAxis dataKey="time" tick={{fill:T.text2,fontSize:bp.sm?8:9,fontFamily:"JetBrains Mono"}} axisLine={false} tickLine={false} interval={bp.sm?5:3}/>
                <YAxis tick={{fill:T.text2,fontSize:9,fontFamily:"JetBrains Mono"}} axisLine={false} tickLine={false} unit=" kW" width={56}/>
                <Tooltip content={<CTip/>}/>
                {!bp.sm&&<ReferenceLine x="15:00" stroke={T.red} strokeDasharray="3 5" strokeWidth={1} label={{value:"PEAK",fill:T.red,fontSize:8}}/>}
                <Area type="monotone" dataKey="forecast" stroke={T.cyan} strokeWidth={2} fill="url(#dg1)" dot={false} name="Forecast"/>
                <Line type="monotone" dataKey="historical" stroke={T.green} strokeWidth={1.5} dot={false} connectNulls={false} name="Actual"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Glass>

        {/* Quick Actions */}
        <Glass style={{width:bp.md?"100%":256,flexShrink:0}} glow={T.redGlow}>
          <CHead title="Quick Actions" sub="Top AI recs · 15:00 peak"/>
          <div style={{padding:12,display:"flex",flexDirection:bp.md?"row":"column",gap:10,flexWrap:bp.md?"wrap":"nowrap"}}>
            {suggs[0].actions.map(a=>(
              <div key={a.id} className="acard" style={{background:T.bg0,border:`1px solid ${T.border}`,borderRadius:10,padding:12,opacity:a.ok?.55:1,transition:"all .2s",flex:bp.md?"1 1 calc(33% - 10px)":undefined,minWidth:bp.md?160:undefined}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <Mono color={T.cyan} size={11} style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"65%"}}>{a.load}</Mono>
                  <Mono color={T.green} size={11}>−{a.kw} kW</Mono>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <Mono color={T.text2} size={10}>{a.type}</Mono>
                  <ComfortBar score={a.comfort}/>
                </div>
                {perms.approve&&!a.ok?<Bp small onClick={()=>approve(suggs[0].id,a.id)}>ACCEPT →</Bp>:a.ok?<Mono color={T.green} size={10}>✓ SCHEDULED</Mono>:<Mono color={T.text3} size={10}>View only</Mono>}
              </div>
            ))}
          </div>
        </Glass>
      </div>

      {/* Risk Timeline */}
      <Glass>
        <CHead title="24-Hour Risk Timeline" sub="Hover intervals to inspect forecast"/>
        <div style={{padding:"12px 14px 16px"}}>
          <div style={{display:"flex",gap:2,height:34,borderRadius:8,overflow:"hidden"}}>
            {chartData.map((d,i)=>(
              <div key={i} title={`${d.time} · ${d.forecast} kW`} style={{flex:1,borderRadius:1,cursor:"pointer",transition:"opacity .15s",background:d.isPeak?T.red:d.forecast>450?T.amber:d.forecast>380?T.gold+"66":T.border,opacity:.85}}/>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
            {["00:00","06:00","12:00","18:00","23:00"].map(t=><Mono key={t} color={T.text3} size={9}>{t}</Mono>)}
          </div>
          <div style={{display:"flex",gap:14,marginTop:10,flexWrap:"wrap"}}>
            {[[T.border,"Low"],[T.gold+"66","Elevated"],[T.amber,"Medium"],[T.red,"High"]].map(([c,l])=>(
              <div key={l} style={{display:"flex",gap:6,alignItems:"center"}}><div style={{width:10,height:10,background:c,borderRadius:2}}/><Mono color={T.text2} size={9}>{l}</Mono></div>
            ))}
          </div>
        </div>
      </Glass>
    </div>
  );
}
