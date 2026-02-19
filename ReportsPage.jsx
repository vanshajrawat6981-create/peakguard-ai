import {T, Glass, CHead, Lbl, Mono, Bg, useBreakpoint} from "./ui";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line } from "recharts";

/* ═══════════════════════════════════════════════════════
   REPORTS PAGE
═══════════════════════════════════════════════════════ */
export default function ReportsPage() {
    const bp = useBreakpoint();
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:bp.sm?14:16,fontWeight:700,color:T.text0}}>Performance Reports — 2025</div>
        <div style={{display:"flex",gap:8}}><Bg small>CSV</Bg><Bg small>PDF</Bg></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:bp.sm?"1fr 1fr":"repeat(5,1fr)",gap:10}}>
        {[["Peaks Avoided","247",T.green],["kW Reduced","18,430",T.cyan],["Savings","$41,200",T.gold],["Avg Decision","2.4 min",T.text1],["Uptime","99.7%",T.green]].map(([k,v,c])=>(
          <div key={k} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:10,padding:"12px 14px"}}><Lbl>{k}</Lbl><div style={{fontFamily:"'Syne',sans-serif",fontSize:bp.sm?18:20,fontWeight:700,color:c}}>{v}</div></div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:bp.md?"1fr":"1fr 1fr",gap:14}}>
        <Glass><CHead title="Peak Reduction Trend" sub="Actual vs. target kW"/>
          <div style={{padding:"14px 14px 12px"}}>
            <ResponsiveContainer width="100%" height={bp.sm?150:190}>
              <BarChart data={REPORT.peak} margin={{left:-20,right:6}}>
                <CartesianGrid strokeDasharray="2 6" stroke={T.border} vertical={false}/>
                <XAxis dataKey="m" tick={{fill:T.text2,fontSize:9}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:T.text2,fontSize:9}} axisLine={false} unit=" kW" width={46}/>
                <Tooltip content={<CTip/>}/>
                <Bar dataKey="actual" fill={T.cyan} opacity={.75} radius={[3,3,0,0]} name="Actual"/>
                <Line type="monotone" dataKey="target" stroke={T.amber} strokeWidth={1.5} dot={false} name="Target"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Glass>
        <Glass><CHead title="Cost Savings" sub="Monthly demand charge savings ($)"/>
          <div style={{padding:"14px 14px 12px"}}>
            <ResponsiveContainer width="100%" height={bp.sm?150:190}>
              <AreaChart data={REPORT.savings} margin={{left:-20,right:6}}>
                <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.green} stopOpacity={.2}/><stop offset="100%" stopColor={T.green} stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="2 6" stroke={T.border} vertical={false}/>
                <XAxis dataKey="m" tick={{fill:T.text2,fontSize:9}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:T.text2,fontSize:9}} axisLine={false} unit=" $" width={50}/>
                <Tooltip content={<CTip/>}/>
                <Area type="monotone" dataKey="v" stroke={T.green} strokeWidth={2} fill="url(#sg)" name="Savings"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Glass>
      </div>
      <Glass><CHead title="Action Acceptance Rate" sub="Operator response to AI suggestions"/>
        <div style={{padding:16,display:"flex",flexDirection:bp.sm?"column":"row",gap:20,alignItems:bp.sm?"stretch":"center"}}>
          <div style={{display:"flex",gap:20,justifyContent:bp.sm?"space-around":"flex-start"}}>
            {[["Accepted","68%",T.green],["Modified","18%",T.amber],["Rejected","14%",T.red]].map(([l,v,c])=>(
              <div key={l} style={{textAlign:"center"}}><div style={{fontFamily:"'Syne',sans-serif",fontSize:bp.sm?26:32,fontWeight:800,color:c,lineHeight:1}}>{v}</div><Mono color={T.text2} size={10}>{l}</Mono></div>
            ))}
          </div>
          <div style={{flex:1,display:"flex",flexDirection:"column",gap:8}}>
            {[["Accepted",68,T.green],["Modified",18,T.amber],["Rejected",14,T.red]].map(([l,v,c])=>(
              <div key={l} style={{display:"flex",gap:10,alignItems:"center"}}>
                <Mono color={T.text2} size={10} style={{width:52,flexShrink:0}}>{l}</Mono>
                <div style={{flex:1,height:5,background:T.bg3,borderRadius:3,overflow:"hidden"}}><div style={{width:`${v}%`,height:"100%",background:c,borderRadius:3,boxShadow:`0 0 8px ${c}55`}}/></div>
                <Mono color={c} size={11}>{v}%</Mono>
              </div>
            ))}
          </div>
        </div>
      </Glass>
    </div>
  );
}
