
/* ---------- insights dashboard (randomised demo data, open to all) ---------- */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const BP=['Msasa','Baobab','Zambezi','Kopje','Mopane','Jacaranda','Chimanimani','Nyanga','Kariba','Hwange','Matobo','Mukuvisi','Save','Limpopo','Gonarezhou','Shangani','Mazowe','Runde'];
const BS=[['Logistics','Transport'],['Solar','Energy'],['Foods','Agriculture'],['Capital','Finance'],['Studios','Creative'],['Engineering','Construction'],['Health','Healthcare'],['Farms','Agriculture'],['Tech','Technology'],['Tours','Tourism'],['Build','Construction'],['Media','Creative'],['Pharma','Healthcare'],['Ventures','Finance'],['Digital','Technology'],['Lodges','Tourism']];
const FN=['Tendai','Rudo','Farai','Chipo','Tinashe','Nyasha','Sipho','Thandiwe','Kuda','Tariro','Simba','Rutendo','Themba','Vimbai','Tapiwa','Zanele','Fungai','Lwazi'];
const LN=['Moyo','Ncube','Sibanda','Dube','Mpofu','Ndlovu','Chikore','Mutasa','Makoni','Hove','Shumba','Khumalo','Tshuma','Nkomo','Banda','Gumbo','Mlambo','Zvobgo'];
const DASH={};
function dash(s){
  if(DASH[s.id])return DASH[s.id];
  const r=rng(hashN(s.id+'insights'));const ri=(a,b)=>Math.round(a+r()*(b-a));const pick=a=>a[Math.floor(r()*a.length)];
  const sign=MON.map((m,i)=>ri(18,55)+i*ri(2,6));
  const don=MON.map((m,i)=>ri(3,14)*1000+i*ri(150,900));
  const tours=MON.map(()=>ri(2,24));
  const used=new Set();
  const biz=Array.from({length:10},()=>{let b;do{const [suf,sec]=pick(BS);b={name:pick(BP)+' '+suf,sector:sec}}while(used.has(b.name));used.add(b.name);
    return{...b,owner:pick(FN)+' '+pick(LN),cls:ri(1984,2015),rev:ri(40,2400)*1000,staff:ri(3,180),growth:ri(-8,38)}}).sort((a,b)=>b.rev-a.rev);
  const secs={};biz.forEach(b=>secs[b.sector]=(secs[b.sector]||0)+b.rev);
  const pass=[2019,2020,2021,2022,2023,2024,2025,2026].map(y=>({y,o:ri(70,97),a:ri(74,99)}));
  const sport=s.sports.slice(0,4).map(n=>({n,w:ri(4,14),d:ri(0,4),l:ri(1,8)}));
  const dias=[['Zimbabwe',ri(900,3200)],['South Africa',ri(220,900)],['United Kingdom',ri(150,800)],['United States',ri(80,500)],['Australia',ri(40,300)],['Canada',ri(30,250)]];
  const forms=['Form 1','Form 2','Form 3','Form 4','Lower 6','Upper 6'].map(f=>[f,ri(60,180)]);
  const evt=[`${s.alum} reunion dinner`,'Parents and teachers meeting','Inter-house sports day','Alumni Business Xpo','Speech and prize giving','Careers mentorship evening'];
  const days=[9,16,23,30];const mons=['Jan','Feb','Mar','Apr'];
  const events=[0,1,2,3].map(i=>{const cap=ri(120,400);return{t:evt[(hashN(s.id)+i*2)%evt.length],day:ri(3,27),mon:mons[i],cap,rsvp:ri(Math.round(cap*.35),cap)}});
  return DASH[s.id]={sign,don,tours,biz,sectors:Object.entries(secs).sort((a,b)=>b[1]-a[1]),pass,sport,dias,forms,events,
    verified:ri(55,92),bizCount:ri(40,260),fees:ri(70,97),engage:ri(48,90),mentors:ri(12,90)};
}
const sum=a=>a.reduce((t,v)=>t+v,0);
const money=v=>v>=1e6?'$'+(v/1e6).toFixed(2)+'M':'$'+Math.round(v/1000)+'k';
const tint=(c,p)=>`color-mix(in srgb,${c} ${p}%,white)`;
const chg=a=>{const n=Math.max(1,Math.min(3,Math.floor(a.length/2)));const x=sum(a.slice(-n)),y=sum(a.slice(-2*n,-n))||1;return Math.round((x-y)/y*100)};
const Chg=({v})=>html`<span class="chg" style=${{background:v>=0?'#e3f6ea':'#fde8e8',color:v>=0?'#137a3a':'#b42318'}}>${v>=0?'▲':'▼'} ${Math.abs(v)}%</span>`;
const Spark=({v,c})=>{const mx=Math.max(...v),mn=Math.min(...v);const pts=v.map((x,i)=>`${i/(v.length-1||1)*100},${34-(x-mn)/(mx-mn||1)*30}`).join(' ');
  return html`<svg viewBox="0 0 100 36" preserveAspectRatio="none" class="w-full" style=${{height:'36px'}} aria-hidden="true"><polyline points=${pts} fill="none" stroke=${c} stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
const Ring=({pct,c,track,size=120})=>{const C=2*Math.PI*40;return html`<svg viewBox="0 0 100 100" style=${{width:size+'px',height:size+'px',transform:'rotate(-90deg)'}} aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke=${track} stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke=${c} stroke-width="10" stroke-linecap="round" stroke-dasharray=${`${pct/100*C} ${C}`}/></svg>`};
const Lg=({c,l})=>html`<span class="flex items-center gap-1.5"><i class="lg" style=${{background:c}}></i>${l}</span>`;
function Bars({labels,a,b,ca,cb,la,lb,fa=fmt,fb=fmt,h=200}){
  const ma=Math.max(...a)||1,mb=b?Math.max(...b)||1:1;
  return html`<div><div class="flex gap-4 text-[12px] mb-3 dmute"><${Lg} c=${ca} l=${la}/>${b&&html`<${Lg} c=${cb} l=${lb}/>`}</div>
    <div class="bars2" style=${{height:h+'px'}}>${labels.map((l,i)=>html`<div key=${l} class="bcol">
      <div class="bstk"><span class="bar striped" style=${{height:a[i]/ma*100+'%',background:ca}} title=${la+' '+l+': '+fa(a[i])}></span>${b&&html`<span class="bar" style=${{height:b[i]/mb*100+'%',background:cb}} title=${lb+' '+l+': '+fb(b[i])}></span>`}</div>
      <small>${l}</small></div>`)}</div></div>`;
}
function Donut({parts,center,sub}){
  const tot=sum(parts.map(p=>p[1]))||1;const C=2*Math.PI*42;let off=0;
  return html`<div class="flex items-center gap-5">
    <div class="relative flex-none" style=${{width:'150px',height:'150px'}}>
      <svg viewBox="0 0 100 100" style=${{width:'150px',height:'150px',transform:'rotate(-90deg)'}} aria-hidden="true">${parts.map(([l,v,c])=>{const len=v/tot*C;const el=html`<circle key=${l} cx="50" cy="50" r="42" fill="none" stroke=${c} stroke-width="12" stroke-dasharray=${`${Math.max(0,len-1.2)} ${C}`} stroke-dashoffset=${-off}/>`;off+=len;return el})}</svg>
      <div class="absolute inset-0 grid place-items-center text-center"><div><b class="block text-[19px] leading-none">${center}</b><small class="dmute">${sub}</small></div></div></div>
    <ul class="m-0 p-0 list-none grid gap-2 text-[13px] flex-1">${parts.map(([l,v,c])=>html`<li key=${l} class="flex items-center gap-2"><i class="lg" style=${{background:c}}></i><span class="flex-1">${l}</span><b>${Math.round(v/tot*100)}%</b></li>`)}</ul></div>`;
}
function Lines({rows,series}){
  const W=320,H=150,lo=65,hi=100;const x=i=>i/(rows.length-1)*W;const y=v=>H-(v-lo)/(hi-lo)*H;
  return html`<div><div class="flex gap-4 text-[12px] mb-3 dmute">${series.map(([k,l,c])=>html`<${Lg} key=${k} c=${c} l=${`${l} · ${rows[rows.length-1][k]}% in ${rows[rows.length-1].y}`}/>`)}</div>
    <div class="relative" style=${{height:'176px'}}>
      <svg viewBox=${`0 0 ${W} ${H}`} preserveAspectRatio="none" class="absolute left-0 right-0 top-0 w-full" style=${{height:'150px'}} aria-hidden="true">
        ${[70,80,90,100].map(g=>html`<line key=${g} x1="0" x2=${W} y1=${y(g)} y2=${y(g)} stroke="#ececec" vector-effect="non-scaling-stroke"/>`)}
        ${series.map(([k,l,c])=>html`<polyline key=${k} points=${rows.map((r,i)=>x(i)+','+y(r[k])).join(' ')} fill="none" stroke=${c} stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`)}
      </svg>
      <div class="absolute left-0 right-0 bottom-0 flex justify-between text-[11px] dmute">${rows.map(r=>html`<span key=${r.y}>${r.y}</span>`)}</div></div></div>`;
}
function Kpi({label,value,v,c,delta,note}){
  return html`<div class="dk kpi"><div class="flex items-center justify-between gap-2"><p class="kh">${label}</p>${delta!=null&&html`<${Chg} v=${delta}/>`}</div>
    <p class="kv">${value}</p>${note&&html`<p class="m-0 text-[12px] dmute">${note}</p>`}${v&&html`<div class="mt-2"><${Spark} v=${v} c=${c}/></div>`}</div>`;
}
const DTABS=[['overview','Overview','overview'],['business','Alumni business','briefcase'],['school','School life','school'],['compare','Compare schools','chart']];
function Dashboard({go,initial}){
  const [sid,setSid]=useState(initial&&S.find(x=>x.id===initial)?initial:S[0].id);
  const [tab,setTab]=useState('overview');const [per,setPer]=useState(12);const [met,setMet]=useState('don');
  const s=S.find(x=>x.id===sid);const d=dash(s);
  const P=lum(s.p)>.75?'#6b6d73':s.p;const Q=lum(s.s)>.75||Math.abs(lum(s.s)-lum(s.p))<.02?tint(s.p,45):s.s;
  useEffect(()=>{const r=document.documentElement.style;r.setProperty('--p',s.p);r.setProperty('--s',s.s);r.setProperty('--a',s.a);r.setProperty('--onp',on(s.p));r.setProperty('--ons',on(s.s));r.setProperty('--ona',on(s.a));
    try{history.replaceState(null,'','#dashboard--'+s.id)}catch(e){};document.title=`${s.short} insights · Schools of Zimbabwe`},[sid]);
  const ml=MON.slice(-per),sg=d.sign.slice(-per),dn=d.don.slice(-per),tr=d.tours.slice(-per);
  const rc=roll(s)+store.get('soz-roll-'+s.id,[]).length;
  const rankDon=[...S].sort((a,b)=>sum(dash(b).don)-sum(dash(a).don)).findIndex(x=>x.id===s.id)+1;
  const h=new Date().getHours();const greet=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
  const MET={roll:['Roll Call members',x=>roll(x),fmt],don:['Donations, last 12 months',x=>sum(dash(x).don),money],biz:['Alumni businesses listed',x=>dash(x).bizCount,fmt],pass:['O-Level pass rate, 2026',x=>dash(x).pass[7].o,v=>v+'%'],tours:['Tour requests, last 12 months',x=>sum(dash(x).tours),fmt]};
  const head={overview:[`${greet}, alumni and parents`,`How ${s.name} is doing this year`],business:['Alumni business',`Businesses run by old pupils of ${s.name}`],school:['School life',`Results, sport, events and enrolment at ${s.name}`],compare:['Compare schools','All 20 schools side by side, each in its own colours']}[tab];
  const tot=sum(d.biz.map(b=>b.rev));
  const sectorParts=d.sectors.slice(0,5).map(([l,v],i)=>[l,v,[P,Q,tint(s.p,65),tint(s.p,40),tint(s.p,22)][i]]);
  return html`<div class="dash enter">
    <aside class="dside">
      <button class="flex items-center gap-3 text-left" onClick=${()=>go(null)} aria-label="Back to the website">
        <${Crest} size=${34} s=${s}/><span class="leading-tight"><b class="block">SOZ Insights</b><small class="dmute">Back to the website</small></span></button>
      <nav class="dnav" aria-label="Dashboard sections">${DTABS.map(([k,l,ic])=>html`<button key=${k} aria-current=${tab===k?'page':null} onClick=${()=>setTab(k)}><${Ic} n=${ic} size=${19}/>${l}</button>`)}</nav>
      <div><p class="kh mb-2">School</p>
        <div class="dcrests">${S.map(x=>html`<button key=${x.id} aria-pressed=${x.id===sid} onClick=${()=>setSid(x.id)} title=${x.name} aria-label=${x.name} style=${{'--cc':x.p}}><img src=${`img/c${pad(x.n)}.jpg`} alt=""/></button>`)}</div>
        <p class="m-0 mt-3 font-black leading-tight" style=${{color:P}}>${s.name}</p><p class="m-0 text-[12px] dmute">${s.city} · ${s.prov}</p>
        <div class="swatch mt-2"><span style=${{flex:3,background:s.p}}></span><span style=${{flex:2,background:s.s}}></span><span style=${{flex:1,background:s.a,boxShadow:'inset 0 0 0 1px rgba(0,0,0,.1)'}}></span></div></div>
      <div class="mt-auto rounded-2xl p-3 text-[12px]" style=${{background:'#f6f6f5'}}><b class="block mb-1">Open demo</b><span class="dmute">Open to all alumni and parents. Every figure is randomly generated for demonstration.</span></div>
    </aside>
    <main class="dmain">
      <header class="flex items-end justify-between gap-4 flex-wrap">
        <div><p class="kh">${s.name} · Insights</p><h1 class="m-0 text-[34px] font-black tracking-tight leading-tight">${head[0]}</h1><p class="m-0 dmute">${head[1]}</p></div>
        ${tab!=='compare'&&html`<div class="pchips" role="group" aria-label="Period">${[3,6,12].map(n=>html`<button key=${n} aria-pressed=${per===n} onClick=${()=>setPer(n)}>${n} months</button>`)}</div>`}
      </header>

      ${tab==='overview'&&html`<div class="dgrid" key=${'o'+sid}>
        <section class="dhero2 span3" style=${{background:s.p,color:on(s.p)}}>
          <div class="relative z-[1] flex gap-6 items-center justify-between h-full">
            <div><span class="text-[12px] font-bold rounded-full px-3 py-1" style=${{background:'rgba(255,255,255,.16)'}}>${s.short} · ${s.alum}</span>
              <h2 class="mt-3 mb-2 text-[30px] font-black leading-[1.05]">A ${dn[dn.length-1]>dn[0]?'strong':'steady'} year for the ${s.nick}</h2>
              <p class="m-0 opacity-85 max-w-[52ch]">${fmt(rc)} old pupils on the Roll Call, ${d.verified}% verified by the alumni office. ${fmt(sum(tr))} tour requests and ${money(sum(dn))} in donations over the last ${per} months. Ranked #${rankDon} of 20 schools for giving.</p>
              <div class="flex gap-2 mt-4 flex-wrap"><button class="btn" style=${{background:on(s.p),color:s.p}} onClick=${()=>go(s.id)}>Open fact file</button><button class="btn" style=${{background:'rgba(255,255,255,.16)',color:'inherit'}} onClick=${()=>setTab('business')}>Alumni business</button></div></div>
            <div class="relative flex-none grid place-items-center"><${Ring} pct=${d.verified} c=${on(s.p)} track=${on(s.p)==='#ffffff'?'rgba(255,255,255,.22)':'rgba(0,0,0,.12)'} size=${140}/>
              <div class="absolute text-center"><b class="block text-[28px] leading-none">${d.verified}%</b><small class="opacity-80">verified</small></div></div></div>
        </section>
        <section class="dk span1"><div class="flex items-center justify-between"><h3 class="dh">Upcoming</h3><span class="text-[12px] dmute">2027</span></div>
          <ul class="m-0 p-0 list-none grid gap-2 mt-3">${d.events.map(e=>html`<li key=${e.t} class="flex gap-3 items-center">
            <span class="dday" style=${{background:tint(s.p,12),color:P}}><b>${e.day}</b><small>${e.mon}</small></span>
            <span class="flex-1 min-w-0"><b class="block text-[13px] leading-tight">${e.t}</b><span class="block h-1.5 rounded-full mt-1.5" style=${{background:'#f0f0ef'}}><span class="block h-full rounded-full" style=${{width:e.rsvp/e.cap*100+'%',background:P}}></span></span><small class="dmute">${e.rsvp} of ${e.cap} RSVPs</small></span></li>`)}</ul></section>
        <${Kpi} label="Roll Call sign-ups" value=${fmt(sum(sg))} v=${sg} c=${P} delta=${chg(sg)} note=${`last ${per} months`}/>
        <${Kpi} label="Donations" value=${money(sum(dn))} v=${dn} c=${P} delta=${chg(dn)} note=${`last ${per} months`}/>
        <${Kpi} label="Tour requests" value=${fmt(sum(tr))} v=${tr} c=${P} delta=${chg(tr)} note=${`last ${per} months`}/>
        <${Kpi} label="Alumni businesses" value=${fmt(d.bizCount)} v=${d.biz.map(b=>b.rev).reverse()} c=${P} delta=${Math.round(sum(d.biz.map(b=>b.growth))/d.biz.length)} note="average growth"/>
        <section class="dk span3"><div class="flex items-center justify-between"><h3 class="dh">Roll Call sign-ups and donations</h3><span class="text-[12px] dmute">Monthly, 2026</span></div>
          <div class="mt-3"><${Bars} labels=${ml} a=${sg} b=${dn} ca=${P} cb=${Q} la="Sign-ups" lb="Donations" fb=${money}/></div></section>
        <section class="dk span1"><h3 class="dh">Where alumni live</h3>
          <ul class="m-0 p-0 list-none grid gap-3 mt-3">${d.dias.map(([c,v])=>html`<li key=${c} class="text-[13px]"><div class="flex justify-between"><span>${c}</span><b>${fmt(v)}</b></div>
            <span class="block h-2 rounded-full mt-1" style=${{background:'#f0f0ef'}}><span class="block h-full rounded-full" style=${{width:v/d.dias[0][1]*100+'%',background:c==='Zimbabwe'?P:Q}}></span></span></li>`)}</ul></section>
      </div>`}

      ${tab==='business'&&html`<div class="dgrid" key=${'b'+sid}>
        <${Kpi} label="Combined annual revenue" value=${money(tot)} v=${d.biz.map(b=>b.rev).reverse()} c=${P} note="top 10 listed businesses"/>
        <${Kpi} label="Jobs created" value=${fmt(sum(d.biz.map(b=>b.staff)))} note="people employed"/>
        <${Kpi} label="Average growth" value=${Math.round(sum(d.biz.map(b=>b.growth))/d.biz.length)+'%'} delta=${Math.round(sum(d.biz.map(b=>b.growth))/d.biz.length)} note="year on year"/>
        <${Kpi} label="Mentors offering time" value=${fmt(d.mentors)} note="to current pupils"/>
        <section class="dk span3"><div class="flex items-center justify-between"><h3 class="dh">Revenue by business</h3><span class="text-[12px] dmute">Annual, US$</span></div>
          <ul class="m-0 p-0 list-none grid gap-2.5 mt-3">${d.biz.map((b,i)=>html`<li key=${b.name} class="grid items-center gap-3" style=${{gridTemplateColumns:'200px minmax(0,1fr) 70px'}}>
            <span class="leading-tight min-w-0"><b class="block text-[13px] truncate">${b.name}</b><small class="dmute">${b.owner} · ${b.cls}</small></span>
            <span class="block h-3 rounded-full" style=${{background:'#f3f3f2'}}><span class="block h-full rounded-full ${''}" style=${{width:b.rev/d.biz[0].rev*100+'%',background:i<3?P:tint(s.p,i<6?60:35)}}></span></span>
            <b class="text-[13px] text-right">${money(b.rev)}</b></li>`)}</ul></section>
        <section class="dk span1"><h3 class="dh mb-3">Share by sector</h3><${Donut} parts=${sectorParts} center=${money(tot)} sub="revenue"/></section>
        <div class="span4 bcards">${d.biz.slice(0,8).map((b,i)=>html`<div key=${b.name} class="dk">
          <div class="flex items-center gap-3"><span class="bav" style=${{background:i%2?tint(s.p,14):s.p,color:i%2?P:on(s.p)}}>${b.name.split(' ').map(w=>w[0]).join('')}</span>
            <span class="leading-tight min-w-0"><b class="block truncate">${b.name}</b><small class="dmute">${b.sector}</small></span></div>
          <p class="m-0 mt-3 text-[12px] dmute">${b.owner}, Class of ${b.cls}</p>
          <div class="flex items-end justify-between mt-2"><span><b class="block text-[18px]">${money(b.rev)}</b><small class="dmute">${b.staff} staff</small></span><${Chg} v=${b.growth}/></div></div>`)}</div>
      </div>`}

      ${tab==='school'&&html`<div class="dgrid" key=${'s'+sid}>
        <${Kpi} label="O-Level pass rate" value=${d.pass[7].o+'%'} v=${d.pass.map(r=>r.o)} c=${P} delta=${d.pass[7].o-d.pass[6].o} note="2026, vs 2025"/>
        <${Kpi} label="A-Level pass rate" value=${d.pass[7].a+'%'} v=${d.pass.map(r=>r.a)} c=${Q} delta=${d.pass[7].a-d.pass[6].a} note="2026, vs 2025"/>
        <${Kpi} label="Fees collected" value=${d.fees+'%'} note="this term"/>
        <${Kpi} label="Parent engagement" value=${d.engage+'%'} note="attended a parents' meeting"/>
        <section class="dk span2"><h3 class="dh">Exam pass rates</h3><div class="mt-2"><${Lines} rows=${d.pass} series=${[['o','O-Level',P],['a','A-Level',Q]]}/></div></section>
        <section class="dk span2"><h3 class="dh">Pupils by form</h3><div class="mt-2"><${Bars} labels=${d.forms.map(f=>f[0].replace('Form ','F').replace('Lower 6','L6').replace('Upper 6','U6'))} a=${d.forms.map(f=>f[1])} ca=${P} la="Pupils enrolled" h=${170}/></div></section>
        <section class="dk span2"><div class="flex items-center justify-between"><h3 class="dh">Sports record</h3><span class="flex gap-3 text-[12px] dmute"><${Lg} c=${P} l="Won"/><${Lg} c=${tint(s.p,40)} l="Drawn"/><${Lg} c="#d9d9d7" l="Lost"/></span></div>
          <ul class="m-0 p-0 list-none grid gap-3 mt-3">${d.sport.map(x=>{const t=x.w+x.d+x.l;return html`<li key=${x.n} class="text-[13px]"><div class="flex justify-between mb-1"><b>${x.n}</b><span class="dmute">${x.w}W ${x.d}D ${x.l}L · ${Math.round(x.w/t*100)}% wins</span></div>
            <span class="flex h-3 rounded-full overflow-hidden"><span style=${{width:x.w/t*100+'%',background:P}}></span><span style=${{width:x.d/t*100+'%',background:tint(s.p,40)}}></span><span style=${{width:x.l/t*100+'%',background:'#d9d9d7'}}></span></span></li>`})}</ul></section>
        <section class="dk span2"><div class="flex items-center justify-between"><h3 class="dh">Tour requests</h3><span class="text-[12px] dmute">Last ${per} months</span></div><div class="mt-2"><${Bars} labels=${ml} a=${tr} ca=${Q} la="Tours requested" h=${170}/></div></section>
      </div>`}

      ${tab==='compare'&&(()=>{const [ml2,fn,ff]=MET[met];const rows=[...S].map(x=>[x,fn(x)]).sort((a,b)=>b[1]-a[1]);const mx=rows[0][1];
        return html`<div class="grid gap-4" key="c">
          <div class="pchips self-start" role="group" aria-label="Measure">${Object.entries(MET).map(([k,v])=>html`<button key=${k} aria-pressed=${met===k} onClick=${()=>setMet(k)}>${v[0].split(',')[0]}</button>`)}</div>
          <section class="dk"><div class="flex items-center justify-between"><h3 class="dh">${ml2}</h3><span class="text-[12px] dmute">${s.short} ranks #${rows.findIndex(r=>r[0].id===s.id)+1} of 20</span></div>
            <ul class="m-0 p-0 list-none grid gap-2 mt-4">${rows.map(([x,v],i)=>html`<li key=${x.id}><button class="cmprow" aria-current=${x.id===sid?'true':null} onClick=${()=>setSid(x.id)} style=${{'--cc':x.p}}>
              <span class="w-6 text-right text-[12px] dmute">${i+1}</span><img src=${`img/c${pad(x.n)}.jpg`} alt="" class="dcr"/>
              <span class="w-[220px] text-left text-[13px] font-semibold truncate">${x.name}</span>
              <span class="flex-1 h-4 rounded-full" style=${{background:'#f3f3f2'}}><span class="block h-full rounded-full" style=${{width:Math.max(3,v/mx*100)+'%',background:x.p,boxShadow:lum(x.p)>.75?'inset 0 0 0 1px #bbb':'none'}}></span></span>
              <b class="w-[72px] text-right text-[13px]">${ff(v)}</b></button></li>`)}</ul></section></div>`})()}
      <p class="m-0 text-[12px] dmute">Demo dashboard. All figures are randomly generated for each school and do not describe the real schools.</p>
    </main>
  </div>`;
}
