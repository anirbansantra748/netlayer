import{n as e,s as t,t as n}from"./jsx-runtime-DTJ6URaS.js";import{a as r,i,n as a,r as o,t as s}from"./PageHero-CwccQaTg.js";import{t as c}from"./CTABanner-DIOqg31f.js";var l=t(e()),u=n(),d=[{method:`GET`,path:`/v1/circuits`,desc:`List all circuits associated with your account.`,request:`GET /v1/circuits?status=active&page=1
Host: api.netlayer.in
Authorization: Bearer nl_live_xxxxx`,response:`{
  "data": [
    {
      "id": "ckt_1042",
      "type": "ILL",
      "bandwidth": "100mbps",
      "status": "active",
      "pop": "mum-01"
    }
  ],
  "meta": { "total": 24, "page": 1 }
}`},{method:`GET`,path:`/v1/circuits/:id/metrics`,desc:`Get real-time performance metrics for a specific circuit.`,request:`GET /v1/circuits/ckt_1042/metrics
Host: api.netlayer.in
Authorization: Bearer nl_live_xxxxx`,response:`{
  "circuit_id": "ckt_1042",
  "metrics": {
    "latency_ms": 2.4,
    "jitter_ms": 0.8,
    "packet_loss": 0.001,
    "throughput_mbps": 94.2
  },
  "timestamp": "2026-03-15T10:30:00Z"
}`},{method:`POST`,path:`/v1/tickets`,desc:`Create a new support ticket with subject, description, and priority.`,request:`POST /v1/tickets
Content-Type: application/json
Authorization: Bearer nl_live_xxxxx

{
  "subject": "Bandwidth upgrade",
  "priority": "medium",
  "circuit_id": "ckt_1042"
}`,response:`{
  "id": "tkt_4502",
  "subject": "Bandwidth upgrade",
  "status": "open",
  "priority": "medium",
  "created_at": "2026-03-15T11:00:00Z"
}`},{method:`GET`,path:`/v1/invoices`,desc:`Retrieve invoices with filtering by date range and status.`,request:`GET /v1/invoices?status=paid&from=2026-01-01
Host: api.netlayer.in
Authorization: Bearer nl_live_xxxxx`,response:`{
  "data": [
    {
      "id": "inv_2026_003",
      "amount": 245000,
      "currency": "INR",
      "status": "paid",
      "due_date": "2026-02-28"
    }
  ],
  "meta": { "total": 12, "page": 1 }
}`}],f=[{lang:`Python`,install:`pip install netlayer`,icon:`Py`,color:`from-[#3776AB] to-[#FFD43B]`},{lang:`Node.js`,install:`npm install @netlayer/sdk`,icon:`JS`,color:`from-[#339933] to-[#68A063]`},{lang:`Go`,install:`go get github.com/netlayer/go-sdk`,icon:`Go`,color:`from-[#00ADD8] to-[#00A29C]`},{lang:`Ruby`,install:`gem install netlayer`,icon:`Rb`,color:`from-[#CC342D] to-[#E44D26]`}];function p({code:e,lang:t=`bash`,showLines:n=!1}){let r=e.split(`
`);return(0,u.jsxs)(`div`,{className:`bg-[#0A0E1A] border border-border-dim rounded-xl overflow-hidden`,children:[(0,u.jsxs)(`div`,{className:`flex items-center justify-between px-4 py-2 border-b border-border-dim/50 bg-deep/50`,children:[(0,u.jsx)(`span`,{className:`text-[10px] font-mono text-txt-dim uppercase tracking-wider`,children:t}),(0,u.jsx)(`button`,{onClick:()=>navigator.clipboard?.writeText(e),className:`text-[10px] font-mono text-txt-dim hover:text-accent-blue transition-colors`,children:`Copy`})]}),(0,u.jsx)(`pre`,{className:`p-4 overflow-x-auto text-[13px] font-mono leading-relaxed`,children:n?(0,u.jsx)(`code`,{children:r.map((e,t)=>(0,u.jsxs)(`div`,{className:`flex`,children:[(0,u.jsx)(`span`,{className:`w-8 shrink-0 text-right pr-4 text-txt-dim/40 select-none`,children:t+1}),(0,u.jsx)(`span`,{className:`text-txt-secondary`,children:e})]},t))}):(0,u.jsx)(`code`,{className:`text-txt-secondary`,children:e})})]})}function m(){let[e,t]=(0,l.useState)(0),n=(0,l.useRef)(null),m=o(n,{once:!0,margin:`-80px`}),h=(0,l.useRef)(null),g=o(h,{once:!0,margin:`-80px`}),_=(0,l.useRef)(null),v=o(_,{once:!0,margin:`-80px`}),y=(0,l.useRef)(null),b=o(y,{once:!0,margin:`-80px`});return(0,u.jsxs)(a,{children:[(0,u.jsx)(s,{eyebrow:`Platform`,title:`API`,titleAccent:`Documentation`,description:`Integrate Netlayer into your NOC. Our RESTful API gives you programmatic access to circuits, metrics, tickets, and billing data.`,badge:`Developer API`}),(0,u.jsx)(`section`,{className:`py-12 lg:py-20`,ref:n,children:(0,u.jsx)(`div`,{className:`max-w-5xl mx-auto px-6 lg:px-12`,children:(0,u.jsxs)(i.div,{initial:{opacity:0,y:25},animate:m?{opacity:1,y:0}:{},transition:{duration:.6},children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-3 mb-8`,children:[(0,u.jsx)(`div`,{className:`w-8 h-[1px] bg-accent-blue`}),(0,u.jsx)(`span`,{className:`text-xs font-mono text-txt-dim uppercase tracking-[0.3em]`,children:`Quick Start`})]}),(0,u.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-5 gap-8`,children:[(0,u.jsxs)(`div`,{className:`lg:col-span-2 space-y-6`,children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`h3`,{className:`font-display font-bold text-lg text-txt-primary mb-2`,children:`Base URL`}),(0,u.jsx)(`div`,{className:`px-4 py-3 bg-deep border border-border-dim rounded-xl font-mono text-sm text-accent-blue`,children:`https://api.netlayer.in/v1`})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`h3`,{className:`font-display font-bold text-lg text-txt-primary mb-2`,children:`Authentication`}),(0,u.jsxs)(`div`,{className:`px-4 py-3 bg-deep border border-border-dim rounded-xl font-mono text-sm`,children:[(0,u.jsx)(`span`,{className:`text-txt-dim`,children:`Authorization:`}),` `,(0,u.jsx)(`span`,{className:`text-accent-cyan`,children:`Bearer`}),` `,(0,u.jsx)(`span`,{className:`text-status-up`,children:`nl_live_xxxxx`})]})]}),(0,u.jsx)(`div`,{className:`space-y-2`,children:[{k:`Protocol`,v:`HTTPS only`},{k:`Format`,v:`JSON`},{k:`Versioning`,v:`URL-based (v1)`},{k:`Pagination`,v:`Cursor-based`}].map(e=>(0,u.jsxs)(`div`,{className:`flex items-center justify-between py-2 border-b border-border-dim/30 text-sm`,children:[(0,u.jsx)(`span`,{className:`text-txt-dim`,children:e.k}),(0,u.jsx)(`span`,{className:`font-mono text-txt-secondary`,children:e.v})]},e.k))})]}),(0,u.jsx)(`div`,{className:`lg:col-span-3`,children:(0,u.jsx)(p,{code:`# List your circuits
curl -X GET "https://api.netlayer.in/v1/circuits" \\
  -H "Authorization: Bearer nl_live_a1b2c3d4" \\
  -H "Content-Type: application/json"

# Response
{
  "data": [
    {
      "id": "ckt_1042",
      "type": "ILL",
      "bandwidth": "100mbps",
      "status": "active"
    }
  ],
  "meta": { "total": 24, "page": 1 }
}`,lang:`bash`,showLines:!0})})]})]})})}),(0,u.jsx)(`section`,{className:`py-12 lg:py-20 bg-deep/20`,ref:h,children:(0,u.jsx)(`div`,{className:`max-w-5xl mx-auto px-6 lg:px-12`,children:(0,u.jsxs)(i.div,{initial:{opacity:0,y:20},animate:g?{opacity:1,y:0}:{},transition:{duration:.6},children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-3 mb-8`,children:[(0,u.jsx)(`div`,{className:`w-8 h-[1px] bg-accent-blue`}),(0,u.jsx)(`span`,{className:`text-xs font-mono text-txt-dim uppercase tracking-[0.3em]`,children:`Endpoints`})]}),(0,u.jsx)(`div`,{className:`space-y-3`,children:d.map((n,a)=>{let o=e===a,s=n.method===`GET`?`bg-status-up/15 text-status-up border-status-up/20`:`bg-accent-blue/15 text-accent-blue border-accent-blue/20`;return(0,u.jsxs)(i.div,{initial:{opacity:0,y:15},animate:g?{opacity:1,y:0}:{},transition:{duration:.4,delay:a*.08},className:`border border-border-dim rounded-xl overflow-hidden bg-navy/30`,children:[(0,u.jsxs)(`button`,{onClick:()=>t(o?null:a),className:`w-full flex items-center gap-4 px-5 py-4 hover:bg-elevated/10 transition-colors text-left`,children:[(0,u.jsx)(`span`,{className:`px-3 py-1 rounded-lg text-[11px] font-mono font-bold border ${s}`,children:n.method}),(0,u.jsx)(`span`,{className:`font-mono text-sm text-txt-primary flex-1`,children:n.path}),(0,u.jsx)(`span`,{className:`text-sm text-txt-dim hidden md:block max-w-[280px] truncate`,children:n.desc}),(0,u.jsx)(`svg`,{className:`w-4 h-4 text-txt-dim transition-transform duration-200 ${o?`rotate-180`:``}`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,u.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M19.5 8.25l-7.5 7.5-7.5-7.5`})})]}),(0,u.jsx)(r,{children:o&&(0,u.jsx)(i.div,{initial:{height:0,opacity:0},animate:{height:`auto`,opacity:1},exit:{height:0,opacity:0},transition:{duration:.3},className:`overflow-hidden`,children:(0,u.jsxs)(`div`,{className:`border-t border-border-dim p-5 grid grid-cols-1 lg:grid-cols-2 gap-4`,children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`p`,{className:`text-[10px] font-mono text-txt-dim uppercase tracking-wider mb-2`,children:`Request`}),(0,u.jsx)(p,{code:n.request,lang:`http`,showLines:!0})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`p`,{className:`text-[10px] font-mono text-txt-dim uppercase tracking-wider mb-2`,children:`Response`}),(0,u.jsx)(p,{code:n.response,lang:`json`,showLines:!0})]})]})})})]},a)})})]})})}),(0,u.jsx)(`section`,{className:`py-12 lg:py-20`,ref:_,children:(0,u.jsx)(`div`,{className:`max-w-5xl mx-auto px-6 lg:px-12`,children:(0,u.jsxs)(i.div,{initial:{opacity:0,y:20},animate:v?{opacity:1,y:0}:{},transition:{duration:.6},children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-3 mb-8`,children:[(0,u.jsx)(`div`,{className:`w-8 h-[1px] bg-accent-blue`}),(0,u.jsx)(`span`,{className:`text-xs font-mono text-txt-dim uppercase tracking-[0.3em]`,children:`Rate Limits`})]}),(0,u.jsx)(`div`,{className:`bg-[#0A0E1A] border border-border-dim rounded-xl overflow-hidden`,children:(0,u.jsxs)(`table`,{className:`w-full text-sm`,children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{className:`border-b border-border-dim bg-deep/50`,children:[(0,u.jsx)(`th`,{className:`text-left py-4 px-6 font-mono text-txt-dim text-xs uppercase tracking-wider`,children:`Plan`}),(0,u.jsx)(`th`,{className:`text-left py-4 px-6 font-mono text-txt-dim text-xs uppercase tracking-wider`,children:`Req/min`}),(0,u.jsx)(`th`,{className:`text-left py-4 px-6 font-mono text-txt-dim text-xs uppercase tracking-wider`,children:`Burst`}),(0,u.jsx)(`th`,{className:`text-left py-4 px-6 font-mono text-txt-dim text-xs uppercase tracking-wider hidden sm:table-cell`,children:`Daily`}),(0,u.jsx)(`th`,{className:`text-left py-4 px-6 font-mono text-txt-dim text-xs uppercase tracking-wider hidden md:table-cell`,children:`Webhooks`})]})}),(0,u.jsx)(`tbody`,{className:`divide-y divide-border-dim/30`,children:[{plan:`Free`,rpm:`60`,burst:`10`,daily:`50K`,wh:`5`,highlight:!1},{plan:`Pro`,rpm:`300`,burst:`50`,daily:`250K`,wh:`25`,highlight:!0},{plan:`Enterprise`,rpm:`1,000`,burst:`200`,daily:`Unlimited`,wh:`Unlimited`,highlight:!1}].map(e=>(0,u.jsxs)(`tr`,{className:`hover:bg-elevated/10 transition-colors ${e.highlight?`bg-accent-blue/[0.03]`:``}`,children:[(0,u.jsxs)(`td`,{className:`py-4 px-6 font-display font-bold text-txt-primary`,children:[e.plan,e.highlight&&(0,u.jsx)(`span`,{className:`ml-2 text-[9px] font-mono bg-accent-blue/10 text-accent-blue px-1.5 py-0.5 rounded-full`,children:`Popular`})]}),(0,u.jsx)(`td`,{className:`py-4 px-6 font-mono text-txt-muted`,children:e.rpm}),(0,u.jsx)(`td`,{className:`py-4 px-6 font-mono text-txt-muted`,children:e.burst}),(0,u.jsx)(`td`,{className:`py-4 px-6 font-mono text-txt-muted hidden sm:table-cell`,children:e.daily}),(0,u.jsx)(`td`,{className:`py-4 px-6 font-mono text-txt-muted hidden md:table-cell`,children:e.wh})]},e.plan))})]})})]})})}),(0,u.jsx)(`section`,{className:`py-12 lg:py-20`,ref:y,children:(0,u.jsx)(`div`,{className:`max-w-5xl mx-auto px-6 lg:px-12`,children:(0,u.jsxs)(i.div,{initial:{opacity:0,y:20},animate:b?{opacity:1,y:0}:{},transition:{duration:.6},children:[(0,u.jsxs)(`div`,{className:`flex items-center gap-3 mb-8`,children:[(0,u.jsx)(`div`,{className:`w-8 h-[1px] bg-accent-blue`}),(0,u.jsx)(`span`,{className:`text-xs font-mono text-txt-dim uppercase tracking-[0.3em]`,children:`SDKs`})]}),(0,u.jsx)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`,children:f.map((e,t)=>(0,u.jsxs)(i.div,{initial:{opacity:0,y:20},animate:b?{opacity:1,y:0}:{},transition:{duration:.4,delay:t*.08},className:`bg-navy/40 border border-border-dim rounded-xl p-5 hover:border-border-mid transition-all group`,children:[(0,u.jsx)(`div`,{className:`w-10 h-10 rounded-lg bg-gradient-to-br ${e.color} flex items-center justify-center text-white font-mono font-bold text-sm mb-4`,children:e.icon}),(0,u.jsx)(`h3`,{className:`font-display font-bold text-txt-primary mb-3`,children:e.lang}),(0,u.jsxs)(`div`,{className:`px-3 py-2 bg-deep/80 rounded-lg font-mono text-xs text-accent-cyan truncate`,children:[`$ `,e.install]})]},e.lang))})]})})}),(0,u.jsx)(c,{heading:`Ready to integrate?`,description:`Get your API key from the Customer Portal and start building today.`,ctaText:`Get API Key →`,ctaHref:`/platform/customer-portal`})]})}export{m as default};