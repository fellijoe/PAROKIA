import { useState, useRef, useEffect } from "react";
 
// ════════════════════════════════════════════════════════════════
// PAROKIA — Parish Management System · v3 Demo
// Madre Teresa Catholic Parish, Zimmerman, Nairobi
// ════════════════════════════════════════════════════════════════
 
const gold = "#c9973e", goldD = "#8b6420", goldL = "#f0d080";
 
const CHURCH = {
  name: "Madre Teresa Catholic Parish",
  priest: "Fr. Martin",
  location: "Kamiti Road, Zimmerman, Nairobi",
  phone: "+254 707 986970",
};
 
const GROUPS_INIT = [
  { id:1, name:"Catholic Men Association",  sw:"Chama cha Wanaume",  leader:"James Mwangi",  members:38, goal:15000, raised:11200, cat:"CMA",        contribs:[{m:"Jan",a:3500},{m:"Feb",a:3700},{m:"Mar",a:4000}] },
  { id:2, name:"Catholic Women Association",sw:"Chama cha Wanawake", leader:"Grace Wanjiku", members:52, goal:20000, raised:18400, cat:"CWA",        contribs:[{m:"Jan",a:5800},{m:"Feb",a:6200},{m:"Mar",a:6400}] },
  { id:3, name:"Legion of Mary",            sw:"Jeshi la Maria",     leader:"Agnes Njeri",   members:29, goal:10000, raised:9800,  cat:"Legion",     contribs:[{m:"Jan",a:3100},{m:"Feb",a:3300},{m:"Mar",a:3400}] },
  { id:4, name:"Youth Group — English",     sw:"Vijana (Kiingereza)",leader:"Kevin Otieno",  members:44, goal:12000, raised:5400,  cat:"Youth",      contribs:[{m:"Jan",a:1500},{m:"Feb",a:1800},{m:"Mar",a:2100}] },
  { id:5, name:"Vijana wa Yesu",            sw:"Kiswahili Youth",    leader:"Sharon Akinyi", members:36, goal:10000, raised:4200,  cat:"Youth",      contribs:[{m:"Jan",a:1200},{m:"Feb",a:1400},{m:"Mar",a:1600}] },
  { id:6, name:"St. Vincent de Paul",       sw:"Mtakatifu Vincenti", leader:"Peter Kamau",   members:21, goal:25000, raised:22000, cat:"SVP",        contribs:[{m:"Jan",a:7000},{m:"Feb",a:7500},{m:"Mar",a:7500}] },
  { id:7, name:"Charismatic Renewal",       sw:"Karismatiki",        leader:"Mary Waithera", members:33, goal:8000,  raised:4800,  cat:"Charismatic",contribs:[{m:"Jan",a:1500},{m:"Feb",a:1600},{m:"Mar",a:1700}] },
  { id:8, name:"English Mass Choir",        sw:"Kwaya — Kiingereza", leader:"David Njoroge", members:18, goal:6000,  raised:5700,  cat:"Kwaya",      contribs:[{m:"Jan",a:1800},{m:"Feb",a:1900},{m:"Mar",a:2000}] },
  { id:9, name:"Kiswahili Kwaya",           sw:"Kwaya ya Kiswahili", leader:"Rose Chebet",   members:24, goal:7000,  raised:6500,  cat:"Kwaya",      contribs:[{m:"Jan",a:2100},{m:"Feb",a:2150},{m:"Mar",a:2250}] },
];
 
const CAT = {
  CMA:        {color:"#3b82f6",bg:"rgba(59,130,246,0.12)",  icon:"🙏"},
  CWA:        {color:"#ec4899",bg:"rgba(236,72,153,0.12)",  icon:"👑"},
  Legion:     {color:"#8b5cf6",bg:"rgba(139,92,246,0.12)", icon:"⚜️"},
  Youth:      {color:"#f59e0b",bg:"rgba(245,158,11,0.12)",  icon:"✨"},
  SVP:        {color:"#10b981",bg:"rgba(16,185,129,0.12)",  icon:"🕊️"},
  Charismatic:{color:"#ef4444",bg:"rgba(239,68,68,0.12)",   icon:"🔥"},
  Kwaya:      {color:"#6366f1",bg:"rgba(99,102,241,0.12)",  icon:"🎵"},
};
 
const INCOME_INIT = [
  {id:1, source:"Sunday Collections — English",  amount:85000, icon:"⛪"},
  {id:2, source:"Sunday Collections — Kiswahili",amount:112000,icon:"⛪"},
  {id:3, source:"Vikundi Contributions",         amount:87000, icon:"👥"},
  {id:4, source:"Harambee & Special Collections",amount:34000, icon:"🎉"},
  {id:5, source:"Thanksgiving Offerings",        amount:21000, icon:"🙏"},
  {id:6, source:"Hospital & School Fundraising", amount:45000, icon:"🏥"},
];
 
const EXPENSES_INIT = [
  {id:1, category:"Clergy & Staff Support", amount:55000, icon:"✝️", color:"#8b5cf6"},
  {id:2, category:"Church Maintenance",     amount:38000, icon:"🏛️", color:"#f59e0b"},
  {id:3, category:"Hospital Support",       amount:42000, icon:"🏥", color:"#ef4444"},
  {id:4, category:"School Support",         amount:35000, icon:"📚", color:"#3b82f6"},
  {id:5, category:"Charity & SVP Programs", amount:28000, icon:"🕊️", color:"#10b981"},
  {id:6, category:"Liturgy & Sacraments",   amount:18000, icon:"🕯️", color:"#ec4899"},
  {id:7, category:"Youth Programs",         amount:12000, icon:"✨", color:"#f97316"},
  {id:8, category:"Utilities & Admin",      amount:14000, icon:"⚡", color:"#6366f1"},
];
 
// Network of parishes (demo — shows the vision of churches seeing each other)
const NETWORK = [
  { id:1, name:"Madre Teresa, Zimmerman",     priest:"Fr. Martin",  members:295, raised:384000, growth:+12, isYou:true,  badge:"🥇" },
  { id:2, name:"St. Joseph Mukasa, Kahawa West", priest:"Fr. Njoroge", members:412, raised:356000, growth:+8,  isYou:false, badge:"🥈" },
  { id:3, name:"Queen of Apostles, Thika Rd", priest:"Fr. Omondi",  members:268, raised:298000, growth:+15, isYou:false, badge:"🥉" },
  { id:4, name:"St. Francis, Githurai",       priest:"Fr. Kimani",  members:387, raised:276000, growth:+5,  isYou:false, badge:"" },
  { id:5, name:"Divine Mercy, Kasarani",      priest:"Fr. Mutua",   members:201, raised:212000, growth:+9,  isYou:false, badge:"" },
];
 
const ACHIEVEMENTS = [
  { id:1, icon:"🏆", title:"Best Transparency in Deanery",  sub:"First parish to publish monthly Uwazi reports", date:"Mar 2025", unlocked:true,  color:gold },
  { id:2, icon:"💯", title:"SVP Hit 100% Goal",             sub:"St. Vincent de Paul reached their full monthly target", date:"Feb 2025", unlocked:true,  color:"#10b981" },
  { id:3, icon:"📈", title:"3 Months of Growth",            sub:"Giving has increased every month since January", date:"Mar 2025", unlocked:true,  color:"#6366f1" },
  { id:4, icon:"👥", title:"295 Active Members",            sub:"Highest recorded membership across all vikundi", date:"Mar 2025", unlocked:true,  color:"#ec4899" },
  { id:5, icon:"🏥", title:"Hospital Fund: KES 45K Raised", sub:"Community fundraising for parish hospital equipment", date:"Mar 2025", unlocked:true,  color:"#ef4444" },
  { id:6, icon:"🌟", title:"All Vikundi Above 40%",         sub:"Every group contributing toward their goal", date:"Locked",  unlocked:false, color:"#555" },
  { id:7, icon:"💎", title:"KES 500K Monthly Collection",   sub:"Parish milestone — KES 116K to go", date:"Locked",  unlocked:false, color:"#555" },
  { id:8, icon:"🚀", title:"M-Pesa Giving Launched",        sub:"Enable mobile giving for the diaspora", date:"Locked",  unlocked:false, color:"#555" },
];
 
// Group activities — trips, outreach, events (the community memory)
const ACTIVITIES_INIT = [
  { id:1, group:"Vijana wa Yesu", icon:"✨", title:"Youth Retreat — Limuru Conference Centre", date:"May 17–18, 2025", cost:28000, attendees:31,
    learned:"Two days of prayer, talks on vocation, and team building. The youth came back energized — 5 members volunteered to join the kwaya afterwards.",
    color:"#f59e0b" },
  { id:2, group:"St. Vincent de Paul", icon:"🕊️", title:"Food Drive — Mathare Families", date:"May 4, 2025", cost:15500, attendees:14,
    learned:"Delivered food packages to 42 families. Learned that several families need school fee support — SVP is now planning a follow-up visit.",
    color:"#10b981" },
  { id:3, group:"Catholic Women Association", icon:"👑", title:"Visit to Nyumba ya Wazee (Home for the Elderly)", date:"Apr 26, 2025", cost:9800, attendees:23,
    learned:"Spent the day with 18 elderly residents — singing, cooking, and prayer. CWA committed to making this a quarterly visit.",
    color:"#ec4899" },
  { id:4, group:"Legion of Mary", icon:"⚜️", title:"Pilgrimage — Subukia National Shrine", date:"Apr 12, 2025", cost:42000, attendees:27,
    learned:"Full-day pilgrimage with rosary procession. Members described it as the spiritual highlight of the year. Photos shared on parish WhatsApp.",
    color:"#8b5cf6" },
  { id:5, group:"Catholic Men Association", icon:"🙏", title:"Church Compound Clean-Up & Repairs", date:"Mar 29, 2025", cost:6200, attendees:19,
    learned:"Repainted the parish gate, fixed 4 broken pews, and cleared the drainage. Saved the parish an estimated KES 25,000 in contractor fees.",
    color:"#3b82f6" },
];
 
// Huduma — volunteer opportunities & service points
const SERVICE_OPPS = [
  { id:1, icon:"🏥", title:"Hospital Visiting Team", body:"Visit patients at the parish hospital every Saturday. 2 hours.", points:20, slots:"6 slots left", color:"#ef4444" },
  { id:2, icon:"📚", title:"Catechism Teaching Assistant", body:"Help with children's Sunday catechism classes.", points:15, slots:"3 slots left", color:"#3b82f6" },
  { id:3, icon:"🧹", title:"Church Cleaning Rota", body:"Saturday morning cleaning before evening mass.", points:10, slots:"Open to all", color:"#10b981" },
  { id:4, icon:"🎵", title:"Sound & Media Team", body:"Manage microphones and projection during masses.", points:15, slots:"2 slots left", color:"#6366f1" },
  { id:5, icon:"🍲", title:"Charity Kitchen — Month End", body:"Cook and serve meals for the needy, last Sunday monthly.", points:25, slots:"8 slots left", color:"#f59e0b" },
];
 
const SERVICE_LEADERS = [
  { name:"Mary Waithera",  group:"Charismatic",  points:185, badge:"🥇" },
  { name:"Peter Kamau",    group:"SVP",          points:160, badge:"🥈" },
  { name:"Sharon Akinyi",  group:"Vijana wa Yesu",points:145, badge:"🥉" },
  { name:"David Njoroge",  group:"Kwaya",        points:120, badge:"" },
  { name:"Grace Wanjiku",  group:"CWA",          points:110, badge:"" },
  { name:"Kevin Otieno",   group:"Youth",        points:95,  badge:"" },
];
 
// ── helpers ──────────────────────────────────────────────────────
const pct = (r,g)=>Math.min(100,Math.round((r/g)*100));
const fmt = n=>`KES ${new Intl.NumberFormat("en-KE").format(n)}`;
const fmtK = n=>n>=1000?`${(n/1000).toFixed(0)}K`:n;
 
// ── tiny components ──────────────────────────────────────────────
const Card = ({children,style={},onClick})=>(
  <div onClick={onClick} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:16,padding:"16px 18px",...style}}>{children}</div>
);
const Bar = ({value,color,height=6})=>(
  <div style={{height,background:"rgba(255,255,255,0.06)",borderRadius:height/2,overflow:"hidden"}}>
    <div style={{height:"100%",width:`${value}%`,background:color,borderRadius:height/2,transition:"width .9s cubic-bezier(.22,1,.36,1)"}}/>
  </div>
);
const Title = ({children,sub})=>(
  <div style={{marginBottom:14}}>
    <div style={{fontSize:13,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",letterSpacing:1.5}}>{children}</div>
    {sub&&<div style={{fontSize:10.5,color:"#777",marginTop:3}}>{sub}</div>}
  </div>
);
 
// ════════════════════════════════════════════════════════════════
// SMART INSIGHTS ENGINE — generates ideas from live data
// ════════════════════════════════════════════════════════════════
function generateInsights(groups, income, expenses){
  const insights = [];
  const totalIn = income.reduce((s,i)=>s+i.amount,0);
  const totalEx = expenses.reduce((s,e)=>s+e.amount,0);
 
  // Low performing groups
  const low = groups.filter(g=>pct(g.raised,g.goal)<50);
  low.forEach(g=>{
    insights.push({
      type:"action", icon:"⚠️", color:"#ef4444",
      title:`${g.name} needs attention`,
      body:`Only ${pct(g.raised,g.goal)}% of their KES ${fmtK(g.goal)} goal. Suggestion: Fr. Martin could visit their next meeting, or pair them with ${groups.find(x=>pct(x.raised,x.goal)>=90)?.name||"a top group"} for a joint harambee.`,
      priority: 1,
    });
  });
 
  // Near goal — push them over
  const near = groups.filter(g=>{const p=pct(g.raised,g.goal);return p>=80&&p<100;});
  near.forEach(g=>{
    insights.push({
      type:"opportunity", icon:"🎯", color:"#fbbf24",
      title:`${g.name} is ${100-pct(g.raised,g.goal)}% from goal`,
      body:`Just KES ${fmtK(g.goal-g.raised)} to go. A single announcement at Sunday mass recognising their effort could push them over the line. People give more when celebrated.`,
      priority: 2,
    });
  });
 
  // Youth groups comparison
  const youth = groups.filter(g=>g.cat==="Youth");
  if(youth.length>=2 && youth.every(g=>pct(g.raised,g.goal)<60)){
    insights.push({
      type:"idea", icon:"✨", color:"#f59e0b",
      title:"Youth giving is the parish's biggest opportunity",
      body:`Both youth groups are below 60%. Young people rarely carry cash — launching an M-Pesa paybill would likely double youth contributions. Churches that added mobile giving saw 30–50% increases.`,
      priority: 1,
    });
  }
 
  // Income concentration
  const kiswahiliMass = income.find(i=>i.source.includes("Kiswahili"));
  if(kiswahiliMass && kiswahiliMass.amount/totalIn > 0.25){
    insights.push({
      type:"insight", icon:"📊", color:"#6366f1",
      title:"Kiswahili masses are the giving engine",
      body:`${Math.round((kiswahiliMass.amount/totalIn)*100)}% of all income comes from Kiswahili Sunday collections. Consider adding a third Kiswahili mass or an evening service — demand is clearly there.`,
      priority: 2,
    });
  }
 
  // Surplus advice
  const surplus = totalIn - totalEx;
  if(surplus > 100000){
    insights.push({
      type:"idea", icon:"🏦", color:"#10b981",
      title:`Healthy surplus of ${fmt(surplus)} this month`,
      body:`Consider allocating part toward the hospital equipment fund, or starting an emergency reserve. Announcing how surplus is invested builds even more trust in the Uwazi report.`,
      priority: 3,
    });
  }
 
  // Recognition idea
  const top = [...groups].sort((a,b)=>pct(b.raised,b.goal)-pct(a.raised,a.goal))[0];
  insights.push({
    type:"idea", icon:"🏅", color:gold,
    title:`Celebrate ${top.name} this Sunday`,
    body:`They lead all vikundi at ${pct(top.raised,top.goal)}% of goal. Public recognition after mass costs nothing and motivates every other group. Consider a rotating "Kikundi of the Month" certificate.`,
    priority: 3,
  });
 
  // Growth strategy
  insights.push({
    type:"growth", icon:"📱", color:"#3b82f6",
    title:"Share the Uwazi report on WhatsApp monthly",
    body:`Parishes that show members exactly where money goes see giving rise within 2–3 months. The report is one tap away — share it after the first Sunday of each month.`,
    priority: 3,
  });
 
  return insights.sort((a,b)=>a.priority-b.priority);
}
 
// ════════════════════════════════════════════════════════════════
// AI CHAT
// ════════════════════════════════════════════════════════════════
function AIChat({groups,income,expenses,onClose}){
  const [msgs,setMsgs]=useState([{role:"assistant",text:"Habari Fr. Martin! 👋 I'm your parish assistant. Ask me anything about the vikundi, finances, or ideas for growing the kanisa. Niko hapa kukusaidia!"}]);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const endRef=useRef(null);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"})},[msgs]);
 
  const totalIn=income.reduce((s,i)=>s+i.amount,0);
  const totalEx=expenses.reduce((s,e)=>s+e.amount,0);
 
  const sys=`You are the AI assistant for Madre Teresa Catholic Parish, Zimmerman, Nairobi (Kamiti Road). Parish Priest: Fr. Martin. You speak English with natural Swahili phrases (Asante, Mungu akubariki, Vikundi, Kanisa, Hongera). Warm, pastoral, concise.
 
VIKUNDI: ${groups.map(g=>`${g.name}: ${g.members} members, KES ${g.raised}/${g.goal} (${pct(g.raised,g.goal)}%), leader ${g.leader}`).join(" | ")}
INCOME: ${income.map(i=>`${i.source}: KES ${i.amount}`).join(" | ")} Total: KES ${totalIn}
EXPENSES: ${expenses.map(e=>`${e.category}: KES ${e.amount}`).join(" | ")} Total: KES ${totalEx}. Surplus: KES ${totalIn-totalEx}.
 
Give practical advice on finances, group motivation, growth strategies, stewardship. Always KES. Keep answers short and actionable.`;
 
  async function send(){
    if(!input.trim()||loading)return;
    const m=input.trim(); setInput(""); setLoading(true);
    setMsgs(p=>[...p,{role:"user",text:m}]);
    try{
      const hist=msgs.map(x=>({role:x.role==="assistant"?"assistant":"user",content:x.text}));
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,system:sys,messages:[...hist,{role:"user",content:m}]})});
      const data=await res.json();
      setMsgs(p=>[...p,{role:"assistant",text:data.content?.find(b=>b.type==="text")?.text||"Samahani, error occurred."}]);
    }catch{setMsgs(p=>[...p,{role:"assistant",text:"Samahani, connection error."}]);}
    setLoading(false);
  }
 
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:14}}>
      <div style={{width:"100%",maxWidth:500,height:580,background:"#0e0c0a",border:"1px solid rgba(201,151,62,0.2)",borderRadius:22,display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 30px 90px rgba(0,0,0,0.8)"}}>
        <div style={{padding:"13px 17px",borderBottom:"1px solid rgba(255,255,255,0.06)",background:"rgba(201,151,62,0.07)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${gold},${goldD})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,boxShadow:`0 0 18px rgba(201,151,62,0.4)`}}>✝</div>
            <div>
              <div style={{fontSize:13,fontWeight:800,color:"#ede0c4"}}>Parish AI Assistant</div>
              <div style={{fontSize:10,color:gold}}>Knows your church · Always available</div>
            </div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",color:"#666",cursor:"pointer",fontSize:19}}>✕</button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"13px 15px",display:"flex",flexDirection:"column",gap:9}}>
          {msgs.map((m,i)=>(
            <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
              <div style={{maxWidth:"84%",padding:"10px 13px",borderRadius:m.role==="user"?"15px 15px 4px 15px":"15px 15px 15px 4px",background:m.role==="user"?`linear-gradient(135deg,${gold},${goldD})`:"rgba(255,255,255,0.06)",color:"#f0ede8",fontSize:12.5,lineHeight:1.55,whiteSpace:"pre-wrap"}}>{m.text}</div>
            </div>
          ))}
          {loading&&<div style={{display:"flex"}}><div style={{padding:"10px 14px",borderRadius:"15px 15px 15px 4px",background:"rgba(255,255,255,0.06)",display:"flex",gap:4}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:"50%",background:gold,animation:`dp 1s ${i*.2}s infinite`}}/>)}</div></div>}
          <div ref={endRef}/>
        </div>
        {msgs.length<=1&&(
          <div style={{padding:"0 15px 9px",display:"flex",gap:6,flexWrap:"wrap"}}>
            {["Which kikundi needs help?","Idea to grow Sunday collections","How is our money being used?"].map(q=>
              <button key={q} onClick={()=>setInput(q)} style={{padding:"5px 11px",borderRadius:20,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.09)",color:"#999",fontSize:10.5,cursor:"pointer"}}>{q}</button>)}
          </div>
        )}
        <div style={{padding:"10px 13px",borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",gap:8}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything about the parish..."
            style={{flex:1,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.09)",borderRadius:11,padding:"9px 13px",color:"#f0ede8",fontSize:12.5,outline:"none"}}/>
          <button onClick={send} disabled={loading||!input.trim()} style={{padding:"9px 16px",borderRadius:11,background:`linear-gradient(135deg,${gold},${goldD})`,border:"none",color:"white",cursor:"pointer",fontWeight:700,fontSize:12,opacity:loading||!input.trim()?.5:1}}>Send</button>
        </div>
      </div>
      <style>{`@keyframes dp{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: HOME (Overview)
// ════════════════════════════════════════════════════════════════
function TabHome({groups,income,expenses,setTab,insights}){
  const totalIn=income.reduce((s,i)=>s+i.amount,0);
  const totalEx=expenses.reduce((s,e)=>s+e.amount,0);
  const surplus=totalIn-totalEx;
  const totalMem=groups.reduce((s,g)=>s+g.members,0);
  const topInsight=insights[0];
 
  return(
    <div>
      {/* Hero greeting */}
      <div style={{marginBottom:22,padding:"22px 24px",borderRadius:20,background:`linear-gradient(135deg,rgba(201,151,62,0.13),rgba(139,92,246,0.06))`,border:"1px solid rgba(201,151,62,0.2)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-30,right:-20,fontSize:120,opacity:0.05}}>✝</div>
        <div style={{fontSize:11,color:gold,fontWeight:700,letterSpacing:1.5,marginBottom:5}}>HABARI ZA ASUBUHI, FR. MARTIN ☀️</div>
        <div style={{fontSize:21,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",marginBottom:8,lineHeight:1.3}}>Your parish collected {fmt(totalIn)} this month</div>
        <div style={{fontSize:12.5,color:"#aaa",lineHeight:1.6,maxWidth:560}}>
          That's a surplus of <span style={{color:"#10b981",fontWeight:700}}>{fmt(surplus)}</span> after all expenses. {totalMem} wanachama across {groups.length} vikundi are building the kanisa together. Mungu ni mwema! 🙏
        </div>
      </div>
 
      {/* KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:11,marginBottom:20}}>
        {[
          {l:"Collected",sw:"Imekusanywa",v:fmt(totalIn),c:gold,i:"💰"},
          {l:"Spent",sw:"Imetumika",v:fmt(totalEx),c:"#ef4444",i:"📤"},
          {l:"Surplus",sw:"Akiba",v:fmt(surplus),c:"#10b981",i:"🏦"},
          {l:"Members",sw:"Wanachama",v:totalMem,c:"#6366f1",i:"👥"},
        ].map(k=>(
          <Card key={k.l} style={{borderTop:`2px solid ${k.c}`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
              <div><div style={{fontSize:10,fontWeight:700,color:"#999"}}>{k.l.toUpperCase()}</div><div style={{fontSize:9,color:"#555",fontStyle:"italic"}}>{k.sw}</div></div>
              <span style={{fontSize:18}}>{k.i}</span>
            </div>
            <div style={{fontSize:16,fontWeight:900,color:k.c,fontFamily:"'Cinzel',serif"}}>{k.v}</div>
          </Card>
        ))}
      </div>
 
      {/* Top smart insight teaser */}
      {topInsight&&(
        <Card style={{marginBottom:18,borderLeft:`3px solid ${topInsight.color}`,cursor:"pointer"}} onClick={()=>setTab("mawazo")}>
          <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
            <span style={{fontSize:22,flexShrink:0}}>{topInsight.icon}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:10,color:topInsight.color,fontWeight:800,letterSpacing:1,marginBottom:3}}>💡 SMART INSIGHT OF THE DAY</div>
              <div style={{fontSize:13,fontWeight:700,color:"#ddd",marginBottom:4}}>{topInsight.title}</div>
              <div style={{fontSize:11.5,color:"#888",lineHeight:1.55}}>{topInsight.body}</div>
              <div style={{fontSize:11,color:gold,marginTop:7,fontWeight:600}}>See all {`→`}</div>
            </div>
          </div>
        </Card>
      )}
 
      {/* Vikundi snapshot */}
      <Card style={{marginBottom:18}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <Title sub="Tap any group for details">VIKUNDI THIS MONTH</Title>
          <button onClick={()=>setTab("vikundi")} style={{fontSize:11,color:gold,background:"none",border:"none",cursor:"pointer",fontWeight:600,marginTop:-12}}>View all →</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {[...groups].sort((a,b)=>pct(b.raised,b.goal)-pct(a.raised,a.goal)).slice(0,5).map(g=>{
            const m=CAT[g.cat];const p=pct(g.raised,g.goal);
            return(
              <div key={g.id} style={{display:"flex",alignItems:"center",gap:11}}>
                <span style={{fontSize:15,flexShrink:0}}>{m.icon}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <span style={{fontSize:11.5,color:"#ccc",fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{g.name}</span>
                    <span style={{fontSize:11.5,fontWeight:800,color:p>=100?"#10b981":m.color,flexShrink:0,marginLeft:8}}>{p}%</span>
                  </div>
                  <Bar value={p} color={p>=100?"#10b981":m.color} height={4}/>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
 
      {/* How money is used preview */}
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <Title sub="Full transparency, every month">WHERE THE MONEY GOES</Title>
          <button onClick={()=>setTab("uwazi")} style={{fontSize:11,color:gold,background:"none",border:"none",cursor:"pointer",fontWeight:600,marginTop:-12}}>Full report →</button>
        </div>
        <div style={{display:"flex",height:14,borderRadius:7,overflow:"hidden",marginBottom:10}}>
          {expenses.map(e=>(
            <div key={e.id} title={`${e.category}: ${fmt(e.amount)}`} style={{width:`${(e.amount/totalEx)*100}%`,background:e.color,opacity:.85}}/>
          ))}
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"5px 14px"}}>
          {expenses.map(e=>(
            <span key={e.id} style={{fontSize:9.5,color:"#888",display:"flex",alignItems:"center",gap:4}}>
              <span style={{width:7,height:7,borderRadius:2,background:e.color,display:"inline-block"}}/>{e.category} {Math.round((e.amount/totalEx)*100)}%
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: MAWAZO — Smart Ideas
// ════════════════════════════════════════════════════════════════
function TabMawazo({insights}){
  const typeLabels={action:"NEEDS ACTION",opportunity:"OPPORTUNITY",idea:"IDEA",insight:"INSIGHT",growth:"GROWTH"};
  return(
    <div>
      <div style={{marginBottom:20,padding:"18px 22px",borderRadius:18,background:"rgba(99,102,241,0.06)",border:"1px solid rgba(99,102,241,0.18)"}}>
        <div style={{fontSize:15,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",marginBottom:5}}>💡 MAWAZO — Smart Ideas</div>
        <div style={{fontSize:12,color:"#999",lineHeight:1.6}}>The system studies your parish data every month and tells you exactly what to work on — which groups need a visit, where giving can grow, and what to celebrate on Sunday. No more guessing.</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:11}}>
        {insights.map((ins,i)=>(
          <Card key={i} style={{borderLeft:`3px solid ${ins.color}`,animation:`fadeup .4s ${i*0.06}s both`}}>
            <div style={{display:"flex",gap:13,alignItems:"flex-start"}}>
              <div style={{width:42,height:42,borderRadius:12,background:`${ins.color}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{ins.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:9.5,color:ins.color,fontWeight:800,letterSpacing:1.2,marginBottom:4}}>{typeLabels[ins.type]}</div>
                <div style={{fontSize:13.5,fontWeight:700,color:"#ddd",marginBottom:5}}>{ins.title}</div>
                <div style={{fontSize:12,color:"#888",lineHeight:1.6}}>{ins.body}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: MAFANIKIO — Achievements
// ════════════════════════════════════════════════════════════════
function TabMafanikio(){
  const unlocked=ACHIEVEMENTS.filter(a=>a.unlocked);
  return(
    <div>
      <div style={{marginBottom:20,padding:"18px 22px",borderRadius:18,background:"rgba(201,151,62,0.06)",border:"1px solid rgba(201,151,62,0.2)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div>
          <div style={{fontSize:15,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",marginBottom:5}}>🏆 MAFANIKIO — Parish Achievements</div>
          <div style={{fontSize:12,color:"#999",lineHeight:1.5}}>Celebrate what the kanisa has accomplished. Share these on Sunday — pride builds momentum.</div>
        </div>
        <div style={{textAlign:"center",padding:"10px 18px",borderRadius:14,background:"rgba(201,151,62,0.1)"}}>
          <div style={{fontSize:22,fontWeight:900,color:gold,fontFamily:"'Cinzel',serif"}}>{unlocked.length}/{ACHIEVEMENTS.length}</div>
          <div style={{fontSize:9,color:"#888",letterSpacing:1}}>UNLOCKED</div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:12}}>
        {ACHIEVEMENTS.map((a,i)=>(
          <Card key={a.id} style={{opacity:a.unlocked?1:.45,borderTop:`2px solid ${a.unlocked?a.color:"#333"}`,animation:`fadeup .4s ${i*0.05}s both`,position:"relative",overflow:"hidden"}}>
            {a.unlocked&&<div style={{position:"absolute",top:-12,right:-12,fontSize:60,opacity:.06}}>{a.icon}</div>}
            <div style={{fontSize:30,marginBottom:9}}>{a.unlocked?a.icon:"🔒"}</div>
            <div style={{fontSize:13,fontWeight:800,color:a.unlocked?"#ede0c4":"#666",marginBottom:4,lineHeight:1.35}}>{a.title}</div>
            <div style={{fontSize:11,color:a.unlocked?"#888":"#555",lineHeight:1.5,marginBottom:8}}>{a.sub}</div>
            <div style={{fontSize:9.5,color:a.unlocked?a.color:"#444",fontWeight:700,letterSpacing:.8}}>{a.unlocked?`✓ ${a.date}`:"🔒 LOCKED"}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: MTANDAO — Church Network
// ════════════════════════════════════════════════════════════════
function TabMtandao(){
  const maxRaised=Math.max(...NETWORK.map(c=>c.raised));
  return(
    <div>
      <div style={{marginBottom:20,padding:"18px 22px",borderRadius:18,background:"rgba(16,185,129,0.05)",border:"1px solid rgba(16,185,129,0.18)"}}>
        <div style={{fontSize:15,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",marginBottom:5}}>🌍 MTANDAO — Parish Network</div>
        <div style={{fontSize:12,color:"#999",lineHeight:1.6}}>See how parishes across the deanery are growing — friendly competition that lifts everyone. Each parish only shares what they choose to make public. <span style={{color:"#10b981",fontWeight:600}}>Healthy rivalry, holy results.</span></div>
      </div>
 
      {/* Leaderboard */}
      <div style={{display:"flex",flexDirection:"column",gap:11,marginBottom:20}}>
        {NETWORK.map((c,i)=>(
          <Card key={c.id} style={{
            border:c.isYou?`1px solid rgba(201,151,62,0.4)`:"1px solid rgba(255,255,255,0.06)",
            background:c.isYou?"rgba(201,151,62,0.06)":"rgba(255,255,255,0.03)",
            animation:`fadeup .4s ${i*0.07}s both`,
          }}>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:38,height:38,borderRadius:"50%",flexShrink:0,background:i===0?`linear-gradient(135deg,${gold},${goldD})`:"rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:i<3?17:13,fontWeight:800,color:i===0?"white":"#888"}}>
                {c.badge||i+1}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4,flexWrap:"wrap",gap:4}}>
                  <div>
                    <span style={{fontSize:13,fontWeight:800,color:c.isYou?goldL:"#ddd"}}>{c.name}</span>
                    {c.isYou&&<span style={{fontSize:9,fontWeight:800,padding:"2px 8px",borderRadius:20,background:gold,color:"#0a0806",marginLeft:8,letterSpacing:.5}}>YOUR PARISH</span>}
                  </div>
                  <span style={{fontSize:13,fontWeight:900,color:c.isYou?gold:"#aaa",fontFamily:"'Cinzel',serif"}}>{fmt(c.raised)}</span>
                </div>
                <Bar value={(c.raised/maxRaised)*100} color={c.isYou?`linear-gradient(90deg,${goldD},${gold})`:"rgba(255,255,255,0.18)"} height={5}/>
                <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
                  <span style={{fontSize:10,color:"#666"}}>{c.priest} · {c.members} members</span>
                  <span style={{fontSize:10,fontWeight:700,color:c.growth>=10?"#10b981":"#888"}}>↗ +{c.growth}% growth</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
 
      {/* Network value props */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:11}}>
        {[
          {icon:"🤝",t:"Learn from each other",b:"See which parishes are growing fastest and what they're doing differently."},
          {icon:"🎉",t:"Joint Harambees",b:"Coordinate deanery-wide fundraising events directly through the network."},
          {icon:"📊",t:"Deanery reports",b:"The Archdiocese can see combined transparency reports across all member parishes."},
        ].map(v=>(
          <Card key={v.t} style={{textAlign:"center",padding:"18px 16px"}}>
            <div style={{fontSize:26,marginBottom:8}}>{v.icon}</div>
            <div style={{fontSize:12.5,fontWeight:700,color:"#ddd",marginBottom:5}}>{v.t}</div>
            <div style={{fontSize:11,color:"#888",lineHeight:1.55}}>{v.b}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: SHUGHULI — Group Activities Journal
// ════════════════════════════════════════════════════════════════
function TabShughuli({activities,onAdd}){
  const [showForm,setShowForm]=useState(false);
  const [form,setForm]=useState({group:"",title:"",date:"",cost:"",attendees:"",learned:""});
  const totalSpent=activities.reduce((s,a)=>s+a.cost,0);
  const totalPeople=activities.reduce((s,a)=>s+a.attendees,0);
 
  return(
    <div>
      <div style={{marginBottom:20,padding:"18px 22px",borderRadius:18,background:"rgba(236,72,153,0.05)",border:"1px solid rgba(236,72,153,0.16)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:15,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",marginBottom:5}}>📔 SHUGHULI — Activity Journal</div>
          <div style={{fontSize:12,color:"#999",lineHeight:1.6,maxWidth:480}}>Every trip, outreach, and event the vikundi do — where they went, what they learned, and what it cost. The parish's living memory, visible to everyone.</div>
        </div>
        <button onClick={()=>setShowForm(!showForm)} style={{padding:"9px 17px",borderRadius:11,background:`linear-gradient(135deg,${gold},${goldD})`,border:"none",color:"white",cursor:"pointer",fontSize:11.5,fontWeight:700,whiteSpace:"nowrap"}}>+ Record Activity</button>
      </div>
 
      {/* Quick stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:11,marginBottom:18}}>
        {[
          {l:"Activities Logged",v:activities.length,c:"#ec4899",i:"📔"},
          {l:"Total Invested",v:fmt(totalSpent),c:gold,i:"💰"},
          {l:"People Involved",v:totalPeople,c:"#6366f1",i:"👥"},
        ].map(k=>(
          <Card key={k.l} style={{textAlign:"center",borderTop:`2px solid ${k.c}`}}>
            <div style={{fontSize:18,marginBottom:4}}>{k.i}</div>
            <div style={{fontSize:16,fontWeight:900,color:k.c,fontFamily:"'Cinzel',serif"}}>{k.v}</div>
            <div style={{fontSize:10,color:"#888",marginTop:2}}>{k.l}</div>
          </Card>
        ))}
      </div>
 
      {/* New activity form */}
      {showForm&&(
        <Card style={{marginBottom:18,borderTop:`2px solid ${gold}`}}>
          <div style={{fontSize:11,color:"#888",fontWeight:700,letterSpacing:.8,marginBottom:10}}>RECORD NEW ACTIVITY</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:9,marginBottom:9}}>
            <input value={form.group} onChange={e=>setForm(p=>({...p,group:e.target.value}))} placeholder="Group name (e.g. CWA)" style={inp}/>
            <input value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))} placeholder="Activity (e.g. Pilgrimage to Subukia)" style={inp}/>
            <input value={form.date} onChange={e=>setForm(p=>({...p,date:e.target.value}))} placeholder="Date (e.g. Jun 15, 2025)" style={inp}/>
            <input type="number" value={form.cost} onChange={e=>setForm(p=>({...p,cost:e.target.value}))} placeholder="Cost (KES)" style={inp}/>
            <input type="number" value={form.attendees} onChange={e=>setForm(p=>({...p,attendees:e.target.value}))} placeholder="Number who attended" style={inp}/>
          </div>
          <textarea value={form.learned} onChange={e=>setForm(p=>({...p,learned:e.target.value}))} placeholder="What happened? What was learned or achieved?" rows={2}
            style={{...inp,width:"100%",resize:"vertical",marginBottom:10}}/>
          <button onClick={()=>{
            if(form.group&&form.title){
              onAdd({id:Date.now(),group:form.group,icon:"📌",title:form.title,date:form.date||"Today",cost:+form.cost||0,attendees:+form.attendees||0,learned:form.learned||"",color:gold});
              setForm({group:"",title:"",date:"",cost:"",attendees:"",learned:""});
              setShowForm(false);
            }
          }} style={{width:"100%",padding:"10px",borderRadius:10,background:`linear-gradient(135deg,${gold},${goldD})`,border:"none",color:"white",cursor:"pointer",fontSize:12.5,fontWeight:700}}>
            Save to Parish Journal ✝
          </button>
        </Card>
      )}
 
      {/* Timeline */}
      <div style={{display:"flex",flexDirection:"column",gap:13}}>
        {activities.map((a,i)=>(
          <div key={a.id} style={{display:"flex",gap:14,animation:`fadeup .4s ${i*0.06}s both`}}>
            {/* Timeline spine */}
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",flexShrink:0}}>
              <div style={{width:40,height:40,borderRadius:13,background:`${a.color}1a`,border:`1px solid ${a.color}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{a.icon}</div>
              {i<activities.length-1&&<div style={{width:2,flex:1,background:"linear-gradient(to bottom,rgba(255,255,255,0.1),transparent)",marginTop:6}}/>}
            </div>
            <Card style={{flex:1,borderLeft:`3px solid ${a.color}`,marginBottom:2}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:6,marginBottom:7}}>
                <div>
                  <div style={{fontSize:13.5,fontWeight:800,color:"#ede0c4",marginBottom:2}}>{a.title}</div>
                  <div style={{fontSize:10.5,color:a.color,fontWeight:700}}>{a.group} · {a.date}</div>
                </div>
                <div style={{display:"flex",gap:8,flexShrink:0}}>
                  <span style={{fontSize:10,padding:"4px 10px",borderRadius:20,background:"rgba(201,151,62,0.1)",color:goldL,fontWeight:700}}>💰 {fmt(a.cost)}</span>
                  <span style={{fontSize:10,padding:"4px 10px",borderRadius:20,background:"rgba(99,102,241,0.1)",color:"#a5b4fc",fontWeight:700}}>👥 {a.attendees}</span>
                </div>
              </div>
              {a.learned&&<div style={{fontSize:11.5,color:"#999",lineHeight:1.65,padding:"9px 13px",borderRadius:9,background:"rgba(255,255,255,0.02)",fontStyle:"italic"}}>"{a.learned}"</div>}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: HUDUMA — Volunteer Service & Points
// ════════════════════════════════════════════════════════════════
function TabHuduma(){
  const maxPts=Math.max(...SERVICE_LEADERS.map(l=>l.points));
  return(
    <div>
      <div style={{marginBottom:20,padding:"18px 22px",borderRadius:18,background:"rgba(16,185,129,0.05)",border:"1px solid rgba(16,185,129,0.16)"}}>
        <div style={{fontSize:15,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",marginBottom:5}}>🤝 HUDUMA — Service & Volunteering</div>
        <div style={{fontSize:12,color:"#999",lineHeight:1.6}}>Parishioners sign up for service, earn <span style={{color:goldL,fontWeight:700}}>Nyota za Huduma ⭐ (Service Stars)</span>, and the most faithful servants are celebrated each month. Because the kanisa is built by hands, not only offerings.</div>
      </div>
 
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
        {/* Opportunities */}
        <div>
          <Title sub="Sign up after Sunday mass or through your kikundi leader">⭐ OPEN OPPORTUNITIES</Title>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {SERVICE_OPPS.map((o,i)=>(
              <Card key={o.id} style={{borderLeft:`3px solid ${o.color}`,animation:`fadeup .4s ${i*0.05}s both`}}>
                <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                  <div style={{width:38,height:38,borderRadius:11,background:`${o.color}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>{o.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:4}}>
                      <span style={{fontSize:12.5,fontWeight:700,color:"#ddd"}}>{o.title}</span>
                      <span style={{fontSize:10,fontWeight:800,padding:"3px 9px",borderRadius:20,background:"rgba(201,151,62,0.12)",color:goldL}}>+{o.points} ⭐</span>
                    </div>
                    <div style={{fontSize:11,color:"#888",lineHeight:1.5,marginTop:3}}>{o.body}</div>
                    <div style={{fontSize:9.5,color:o.color,fontWeight:700,marginTop:5}}>{o.slots}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
 
        {/* Leaderboard */}
        <div>
          <Title sub="Most faithful servants this quarter">🏅 NYOTA ZA HUDUMA LEADERBOARD</Title>
          <Card>
            <div style={{display:"flex",flexDirection:"column",gap:11}}>
              {SERVICE_LEADERS.map((l,i)=>(
                <div key={l.name} style={{display:"flex",alignItems:"center",gap:12,animation:`fadeup .4s ${i*0.06}s both`}}>
                  <div style={{width:32,height:32,borderRadius:"50%",flexShrink:0,background:i===0?`linear-gradient(135deg,${gold},${goldD})`:"rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:i<3?14:11,fontWeight:800,color:i===0?"white":"#888"}}>
                    {l.badge||i+1}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                      <span style={{fontSize:12,fontWeight:700,color:i===0?goldL:"#ccc"}}>{l.name}</span>
                      <span style={{fontSize:12,fontWeight:900,color:i===0?gold:"#999"}}>{l.points} ⭐</span>
                    </div>
                    <Bar value={(l.points/maxPts)*100} color={i===0?`linear-gradient(90deg,${goldD},${gold})`:"rgba(255,255,255,0.15)"} height={4}/>
                    <div style={{fontSize:9.5,color:"#555",marginTop:2}}>{l.group}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{marginTop:14,padding:"11px 14px",borderRadius:10,background:"rgba(201,151,62,0.06)",border:"1px solid rgba(201,151,62,0.15)"}}>
              <div style={{fontSize:11,color:"#aaa",lineHeight:1.6}}><span style={{color:goldL,fontWeight:700}}>🎖️ Servant of the Month</span> is announced at the first Sunday mass and receives a certificate from Fr. Martin. Points reset every quarter so everyone gets a fresh chance.</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
 
const inp={background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.09)",borderRadius:9,padding:"9px 12px",color:"#f0ede8",fontSize:12,outline:"none",fontFamily:"inherit"};
 
// ════════════════════════════════════════════════════════════════
// TAB: VIKUNDI
// ════════════════════════════════════════════════════════════════
function TabVikundi({groups,setSelected}){
  const [filter,setFilter]=useState("All");
  const cats=["All",...[...new Set(groups.map(g=>g.cat))]];
  const filtered=filter==="All"?groups:groups.filter(g=>g.cat===filter);
  return(
    <div>
      <div style={{display:"flex",gap:7,marginBottom:16,flexWrap:"wrap"}}>
        {cats.map(c=>{const m=CAT[c];const a=filter===c;return(
          <button key={c} onClick={()=>setFilter(c)} style={{padding:"6px 14px",borderRadius:20,fontSize:11,fontWeight:700,cursor:"pointer",background:a?(m?m.color:gold):"rgba(255,255,255,0.04)",border:`1px solid ${a?"transparent":"rgba(255,255,255,0.07)"}`,color:a?"white":"#999",transition:"all .18s"}}>{m?.icon} {c}</button>
        );})}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:11}}>
        {filtered.map((g,i)=>{
          const m=CAT[g.cat];const p=pct(g.raised,g.goal);
          return(
            <Card key={g.id} onClick={()=>setSelected(g)} style={{borderLeft:`3px solid ${m.color}`,cursor:"pointer",animation:`fadeup .35s ${i*0.04}s both`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9}}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12.5,fontWeight:700,color:"#f0ede8",marginBottom:1}}>{g.name}</div>
                  <div style={{fontSize:9.5,color:"#888",fontStyle:"italic",marginBottom:3}}>{g.sw}</div>
                  <div style={{fontSize:10.5,color:"#777"}}>👤 {g.leader} · {g.members} wanachama</div>
                </div>
                <span style={{fontSize:14,fontWeight:800,color:p>=100?"#10b981":m.color,marginLeft:8}}>{p}%</span>
              </div>
              <Bar value={p} color={p>=100?"#10b981":m.color}/>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
                <span style={{fontSize:10,color:"#bbb",fontWeight:600}}>{fmt(g.raised)}</span>
                <span style={{fontSize:10,color:"#555"}}>Lengo: {fmt(g.goal)}</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// GROUP DETAIL
// ════════════════════════════════════════════════════════════════
function GroupDetail({group,onClose,onUpdate}){
  const [contrib,setContrib]=useState("");
  const m=CAT[group.cat];const p=pct(group.raised,group.goal);
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.82)",zIndex:50,display:"flex",alignItems:"center",justifyContent:"center",padding:14}}>
      <div style={{width:"100%",maxWidth:440,background:"#0e0c0a",border:"1px solid rgba(255,255,255,0.1)",borderRadius:22,overflow:"hidden"}}>
        <div style={{padding:"16px 20px",background:m.bg,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:15,fontWeight:800,color:"#f0ede8"}}>{m.icon} {group.name}</div>
            <div style={{fontSize:11,color:"#999",marginTop:2}}>{group.leader} · {group.members} wanachama</div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",color:"#666",cursor:"pointer",fontSize:20}}>✕</button>
        </div>
        <div style={{padding:20}}>
          <div style={{marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:11,color:"#999",fontWeight:600}}>PROGRESS</span>
              <span style={{fontSize:14,fontWeight:800,color:p>=100?"#10b981":m.color}}>{p}%</span>
            </div>
            <Bar value={p} color={p>=100?"#10b981":m.color} height={8}/>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
              <span style={{fontSize:12,color:"#ddd",fontWeight:700}}>{fmt(group.raised)}</span>
              <span style={{fontSize:12,color:"#555"}}>of {fmt(group.goal)}</span>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"flex-end",gap:8,height:62,background:"rgba(255,255,255,0.02)",borderRadius:10,padding:"8px 12px",marginBottom:16}}>
            {group.contribs.map(d=>{const mx=Math.max(...group.contribs.map(x=>x.a));return(
              <div key={d.m} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                <span style={{fontSize:8.5,color:"#aaa"}}>{(d.a/1000).toFixed(1)}k</span>
                <div style={{width:"100%",height:Math.max(3,Math.round((d.a/mx)*38)),background:m.color,borderRadius:"3px 3px 0 0"}}/>
                <span style={{fontSize:8.5,color:"#666"}}>{d.m}</span>
              </div>
            );})}
          </div>
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:12,padding:14}}>
            <div style={{fontSize:10,color:"#888",fontWeight:700,marginBottom:8,letterSpacing:.8}}>RECORD CONTRIBUTION (KES)</div>
            <div style={{display:"flex",gap:8}}>
              <input type="number" value={contrib} onChange={e=>setContrib(e.target.value)} placeholder="Amount..."
                style={{flex:1,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.09)",borderRadius:9,padding:"9px 12px",color:"#f0ede8",fontSize:13,outline:"none"}}/>
              <button onClick={()=>{if(+contrib>0){onUpdate(group.id,+contrib);setContrib("");onClose();}}}
                style={{padding:"9px 16px",borderRadius:9,background:"#10b981",border:"none",color:"white",cursor:"pointer",fontSize:12,fontWeight:700}}>+ Add</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// TAB: UWAZI — Public transparency report
// ════════════════════════════════════════════════════════════════
function TabUwazi({groups,income,expenses}){
  const totalIn=income.reduce((s,i)=>s+i.amount,0);
  const totalEx=expenses.reduce((s,e)=>s+e.amount,0);
  const surplus=totalIn-totalEx;
  const sorted=[...groups].sort((a,b)=>b.raised-a.raised);
  return(
    <div>
      <div style={{background:`linear-gradient(135deg,rgba(201,151,62,0.1),rgba(99,102,241,0.05))`,border:"1px solid rgba(201,151,62,0.25)",borderRadius:16,padding:"13px 17px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
        <div>
          <div style={{fontSize:12.5,fontWeight:800,color:"#ede0c4"}}>📢 This page is shareable with all parishioners</div>
          <div style={{fontSize:10.5,color:"#999",marginTop:2}}>Send the link on the parish WhatsApp group — full transparency builds giving.</div>
        </div>
        <button onClick={()=>window.print()} style={{padding:"8px 16px",borderRadius:10,background:`linear-gradient(135deg,${gold},${goldD})`,border:"none",color:"white",cursor:"pointer",fontSize:11.5,fontWeight:700,whiteSpace:"nowrap"}}>🖨️ Print / Share</button>
      </div>
 
      <div style={{textAlign:"center",marginBottom:22,paddingBottom:18,borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{fontSize:24,marginBottom:5}}>✝</div>
        <div style={{fontSize:17,fontWeight:900,color:"#ede0c4",fontFamily:"'Cinzel',serif",letterSpacing:2}}>MADRE TERESA CATHOLIC PARISH</div>
        <div style={{fontSize:10.5,color:"#888",letterSpacing:1,marginTop:3}}>KAMITI ROAD, ZIMMERMAN · FR. MARTIN · MONTHLY TRANSPARENCY REPORT</div>
      </div>
 
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:11,marginBottom:20}}>
        {[
          {l:"Collected",v:fmt(totalIn),c:gold,i:"💰"},
          {l:"Spent",v:fmt(totalEx),c:"#ef4444",i:"📤"},
          {l:"Saved",v:fmt(surplus),c:"#10b981",i:"🏦"},
        ].map(k=>(
          <Card key={k.l} style={{textAlign:"center",borderTop:`2px solid ${k.c}`}}>
            <div style={{fontSize:20,marginBottom:5}}>{k.i}</div>
            <div style={{fontSize:15,fontWeight:900,color:k.c,fontFamily:"'Cinzel',serif"}}>{k.v}</div>
            <div style={{fontSize:10.5,color:"#999",marginTop:2}}>{k.l}</div>
          </Card>
        ))}
      </div>
 
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:14,marginBottom:18}}>
        <Card>
          <Title sub="Where offerings come from">📥 HOW MONEY IS GIVEN</Title>
          {income.map(i=>{const p=Math.round((i.amount/totalIn)*100);return(
            <div key={i.id} style={{marginBottom:9}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontSize:11,color:"#ccc"}}>{i.icon} {i.source}</span>
                <span style={{fontSize:11,fontWeight:700,color:gold}}>{fmt(i.amount)}</span>
              </div>
              <Bar value={p} color={`linear-gradient(90deg,${goldD},${gold})`} height={4}/>
            </div>
          );})}
        </Card>
        <Card>
          <Title sub="Where every shilling goes">📤 HOW MONEY IS USED</Title>
          {expenses.map(e=>{const p=Math.round((e.amount/totalEx)*100);return(
            <div key={e.id} style={{marginBottom:9}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontSize:11,color:"#ccc"}}>{e.icon} {e.category}</span>
                <span style={{fontSize:11,fontWeight:700,color:e.color}}>{fmt(e.amount)} · {p}%</span>
              </div>
              <Bar value={p} color={e.color} height={4}/>
            </div>
          );})}
        </Card>
      </div>
 
      <Card style={{marginBottom:18}}>
        <Title sub="Group contributions this month">🏆 VIKUNDI LEADERBOARD</Title>
        {sorted.map((g,i)=>{const m=CAT[g.cat];const p=pct(g.raised,g.goal);return(
          <div key={g.id} style={{display:"flex",alignItems:"center",gap:11,padding:"7px 0",borderBottom:i<sorted.length-1?"1px solid rgba(255,255,255,0.03)":"none"}}>
            <span style={{fontSize:13,width:26,textAlign:"center",flexShrink:0}}>{i<3?["🥇","🥈","🥉"][i]:<span style={{color:"#555",fontSize:11}}>{i+1}</span>}</span>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                <span style={{fontSize:11.5,fontWeight:600,color:"#ccc"}}>{g.name}</span>
                <span style={{fontSize:11.5,fontWeight:800,color:m.color}}>{fmt(g.raised)}</span>
              </div>
              <Bar value={p} color={m.color} height={3}/>
            </div>
          </div>
        );})}
      </Card>
 
      <Card style={{borderLeft:`3px solid ${gold}`,background:"rgba(201,151,62,0.04)"}}>
        <div style={{fontSize:12.5,color:gold,fontWeight:800,marginBottom:6,fontFamily:"'Cinzel',serif"}}>✝ A Word from Fr. Martin</div>
        <div style={{fontSize:12,color:"#bbb",lineHeight:1.7,fontStyle:"italic"}}>
          "Wapendwa, asante sana for your generosity. Every offering helps our hospital heal, our schools teach, and our community grow in Christ. This report is yours — because this kanisa is yours. Mungu awabariki nyote."
        </div>
        <div style={{fontSize:10.5,color:"#666",marginTop:8}}>— Fr. Martin, Parish Priest</div>
      </Card>
    </div>
  );
}
 
// ════════════════════════════════════════════════════════════════
// MAIN APP
// ════════════════════════════════════════════════════════════════
export default function App(){
  const [groups,setGroups]=useState(GROUPS_INIT);
  const [activities,setActivities]=useState(ACTIVITIES_INIT);
  const [income]=useState(INCOME_INIT);
  const [expenses]=useState(EXPENSES_INIT);
  const [selected,setSelected]=useState(null);
  const [showChat,setShowChat]=useState(false);
  const [tab,setTab]=useState("home");
 
  const insights=generateInsights(groups,income,expenses);
 
  function updateGroup(id,amount){
    setGroups(prev=>prev.map(g=>{
      if(g.id!==id)return g;
      const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      const mo=months[new Date().getMonth()];
      const ex=g.contribs.find(c=>c.m===mo);
      const cs=ex?g.contribs.map(c=>c.m===mo?{...c,a:c.a+amount}:c):[...g.contribs,{m:mo,a:amount}];
      return{...g,raised:g.raised+amount,contribs:cs};
    }));
  }
 
  const tabs=[
    {id:"home",      label:"Home",       icon:"🏠"},
    {id:"mawazo",    label:"Mawazo",     icon:"💡"},
    {id:"vikundi",   label:"Vikundi",    icon:"👥"},
    {id:"shughuli",  label:"Shughuli",   icon:"📔"},
    {id:"huduma",    label:"Huduma",     icon:"🤝"},
    {id:"uwazi",     label:"Uwazi",      icon:"👁️"},
    {id:"mafanikio", label:"Mafanikio",  icon:"🏆"},
    {id:"mtandao",   label:"Mtandao",    icon:"🌍"},
  ];
 
  return(
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 50% -10%, #161210 0%, #0a0806 55%)",color:"#f0ede8"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(201,151,62,.3);border-radius:2px}
        @keyframes fadeup{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        button{font-family:inherit}
        input{font-family:inherit}
      `}</style>
 
      {/* HEADER */}
      <div style={{borderBottom:"1px solid rgba(201,151,62,0.14)",background:"rgba(10,8,6,0.85)",position:"sticky",top:0,zIndex:40,backdropFilter:"blur(14px)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"11px 18px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10}}>
          <div style={{display:"flex",alignItems:"center",gap:11}}>
            <div style={{width:42,height:42,borderRadius:"50%",background:`linear-gradient(135deg,${gold},${goldD})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:21,boxShadow:`0 0 24px rgba(201,151,62,0.35)`,flexShrink:0}}>✝</div>
            <div>
              <div style={{fontSize:14,fontWeight:900,letterSpacing:2,fontFamily:"'Cinzel',serif",color:"#ede0c4",lineHeight:1.2}}>MADRE TERESA</div>
              <div style={{fontSize:8.5,color:gold,letterSpacing:1.3,fontWeight:600}}>ZIMMERMAN · NAIROBI · FR. MARTIN</div>
            </div>
          </div>
          <button onClick={()=>setShowChat(true)} style={{padding:"9px 17px",borderRadius:12,background:`linear-gradient(135deg,${gold},${goldD})`,border:"none",color:"white",cursor:"pointer",fontSize:11.5,fontWeight:800,boxShadow:`0 4px 18px rgba(201,151,62,0.35)`,letterSpacing:.5,display:"flex",alignItems:"center",gap:6}}>
            ✦ Ask AI
          </button>
        </div>
        {/* Tabs */}
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 12px",display:"flex",overflowX:"auto"}}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"10px 14px",background:"none",border:"none",borderBottom:`2px solid ${tab===t.id?gold:"transparent"}`,color:tab===t.id?goldL:"#666",cursor:"pointer",fontSize:11.5,fontWeight:tab===t.id?800:500,transition:"all .18s",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",flexShrink:0}}>
              <span style={{fontSize:13}}>{t.icon}</span><span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
 
      <div style={{maxWidth:1100,margin:"0 auto",padding:"20px 18px 50px",animation:"fadeup .35s ease"}} key={tab}>
        {tab==="home"      && <TabHome groups={groups} income={income} expenses={expenses} setTab={setTab} insights={insights}/>}
        {tab==="mawazo"    && <TabMawazo insights={insights}/>}
        {tab==="vikundi"   && <TabVikundi groups={groups} setSelected={setSelected}/>}
        {tab==="shughuli"  && <TabShughuli activities={activities} onAdd={a=>setActivities(p=>[a,...p])}/>}
        {tab==="huduma"    && <TabHuduma/>}
        {tab==="uwazi"     && <TabUwazi groups={groups} income={income} expenses={expenses}/>}
        {tab==="mafanikio" && <TabMafanikio/>}
        {tab==="mtandao"   && <TabMtandao/>}
 
        <div style={{marginTop:36,paddingTop:14,borderTop:"1px solid rgba(255,255,255,0.04)",textAlign:"center"}}>
          <div style={{fontSize:9.5,color:"#3a3530",letterSpacing:1}}>PAROKIA SYSTEM · MADRE TERESA CATHOLIC PARISH · ZIMMERMAN, NAIROBI</div>
        </div>
      </div>
 
      {selected && <GroupDetail group={selected} onClose={()=>setSelected(null)} onUpdate={updateGroup}/>}
      {showChat && <AIChat groups={groups} income={income} expenses={expenses} onClose={()=>setShowChat(false)}/>}
    </div>
  );
}