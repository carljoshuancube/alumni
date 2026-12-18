
/* ---------- 3-school comparison matrix (illustrative data) ---------- */
const GEO={Harare:[-17.83,31.05],Bulawayo:[-20.15,28.58],Chishawasha:[-17.75,31.2],Esigodini:[-20.28,28.93],Goromonzi:[-17.87,31.37],Gweru:[-19.45,29.82],Marondera:[-18.19,31.55],Masvingo:[-20.07,30.83],Mutare:[-18.97,32.67],Zvimba:[-17.6,30.5]};
const km=(a,b)=>{const R=6371,r=Math.PI/180,[la1,lo1]=a,[la2,lo2]=b;const x=Math.sin((la2-la1)*r/2)**2+Math.cos(la1*r)*Math.cos(la2*r)*Math.sin((lo2-lo1)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const hm=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
const LEVELS=['Basic','Developing','Strong','Exceptional'];
const STYLES=['Restorative','Traditional','Firm and fair','Honour code','Pastoral'];
const MCATS=[
 ['Hardware and specs','The physical build',[
  ['campus','Campus build and maintenance','m_building','Like a phone\u2019s build quality: grounds, buildings, labs and how well they are kept.'],
  ['ratio','Class size and teacher ratio','m_users','Like RAM: fewer pupils per teacher means more bandwidth for each child.'],
  ['safety','Safety and security','m_shield','Like a phone\u2019s security chip: gate control, supervision, health care and safeguarding.'],
  ['commute','Distance and commute','m_pin','Like signal strength: how easy it is to get there every day.'],
  ['tech','Tech and connectivity','m_wifi','Like the chipset: Wi-Fi, devices, coding and computer labs.']]],
 ['Software and performance','The learning experience',[
  ['curric','Curriculum and exam board','m_book','Like the operating system: which exams the school runs and how well they fit your plans.'],
  ['acad','Academic track record','m_trophy','Like benchmark scores: O-Level pass rate and its direction.'],
  ['teach','Teaching quality and staff stability','school','Like software updates: skilled teachers who stay for years.'],
  ['support','Learning support and inclusion','m_heart','Like accessibility settings: help for children who learn differently.'],
  ['pressure','Homework and exam pressure','m_battery','Like battery drain: balanced is best, too intense wears children out.']]],
 ['Ecosystem and features','Life beyond the classroom',[
  ['extra','Extracurriculars and sports','m_award','Like the app store: clubs, teams and activities on offer.'],
  ['disc','Discipline and culture','m_scale','Like system stability: clear rules, fairly applied.'],
  ['comms','Communication and transparency','m_msg','Like notifications: how well the school keeps parents informed.'],
  ['values','Values and character building','m_compass','Like the design philosophy: what kind of young adult the school shapes.'],
  ['food','Food and nutrition','m_food','Like charging: what fuels pupils through the day.']]],
 ['Value and longevity','Total cost of ownership',[
  ['cost','Total annual cost (all-in)','m_wallet','Like the price plus accessories: tuition and the hidden extras (uniform, trips, levies).'],
  ['pay','Payment flexibility and scholarships','m_percent','Like trade-in and instalments: payment plans, bursaries and sibling discounts.'],
  ['alum','Alumni network and outcomes','m_network','Like the ecosystem: how far old pupils reach and help each other.'],
  ['trans','Transition and progression','m_arrow','Like years of updates: how smoothly a child moves from Form 1 to Upper 6 and beyond.'],
  ['reviews','Parent reviews and word of mouth','m_msgheart','Like user reviews: what other parents say.']]]];
const METRICS=MCATS.flatMap(c=>c[2]);
const CMP={};
function cmpData(s,from){
  const key=s.id+'|'+from;if(CMP[key])return CMP[key];
  const r=rng(hashN(s.id+'cmp'));const ri=(a,b)=>Math.round(a+r()*(b-a));const half=(a,b)=>Math.round((a+r()*(b-a))*2)/2;
  const ind=/Independent|Anglican/.test(s.kind),cath=/Catholic|Jesuit|Marist/.test(s.kind),gov=/Government/.test(s.kind);
  const d={};const st=(v,k)=>({v,score:v/5*100});
  d.campus=st(half(ind?3.5:2.5,5));
  const ratio=ind?ri(12,18):cath?ri(16,24):ri(20,32);d.ratio={v:ratio,score:Math.max(0,Math.min(100,(34-ratio)/22*100))};
  d.safety={v:ri(ind?84:72,98)};d.safety.score=d.safety.v;
  const here=GEO[s.city]||GEO.Harare,base=GEO[from];const dist=km(here,base);
  const mins=dist<8?ri(12,30):Math.round(dist*1.25/80*60+15);
  const dots=mins<=25?5:mins<=45?4:mins<=90?3:mins<=210?2:1;d.commute={v:dots,mins,score:dots/5*100};
  d.tech={v:ri(ind?68:40,ind?98:88)};d.tech.score=d.tech.v;
  const tags=ind?(r()<.35?['Cambridge','IB']:['Cambridge']):cath?(r()<.5?['ZIMSEC','Cambridge']:['ZIMSEC']):['ZIMSEC'];
  d.curric={tags,v:ri(62,97)};d.curric.score=d.curric.v;
  const ps=dash(s).pass;d.acad={v:ps[7].o,trend:ps[7].o-ps[6].o,score:ps[7].o};
  d.teach=st(half(3,5));
  const lv=ri(ind?2:1,4);d.support={v:lv,score:lv/4*100};
  const pr=ri(20,88);d.pressure={v:pr,label:pr<35?'Low':pr<=65?'Balanced':'Intense',score:Math.round(100-Math.abs(pr-50)*1.6)};
  d.extra={v:ri(55,97),clubs:ri(10,42)};d.extra.score=d.extra.v;
  d.disc={...st(half(3,5)),style:STYLES[Math.floor(r()*STYLES.length)]};
  d.comms={v:ri(52,96)};d.comms.score=d.comms.v;
  const vd=ri(3,5);d.values={v:vd,score:vd/5*100};
  d.food=st(half(2.5,5));
  const tu=ind?ri(60,120)*100:cath?ri(25,60)*100:gov?ri(5,20)*100:ri(8,20)*100;const ex=ri(3,25)*100;
  d.cost={tuition:tu,extras:ex,v:tu+ex,score:Math.max(0,Math.min(100,100-(tu+ex-500)/13000*100))};
  const pills=['Payment plans','Bursaries','Sibling discount'].filter(()=>r()<.62);d.pay={pills,v:Math.min(99,ri(38,62)+pills.length*12)};d.pay.score=d.pay.v;
  d.alum={v:ri(52,96)};d.alum.score=d.alum.v;
  const tr=ri(2,5);d.trans={v:tr,score:tr/5*100};
  d.reviews={v:Math.round((3.4+r()*1.5)*10)/10,count:ri(24,320)};d.reviews.score=d.reviews.v/5*100;
  return CMP[key]=d;
}
/* --- visual pieces --- */
const Stars=({v,c})=>html`<span class="stars" aria-label=${v+' out of 5'}><span class="sbg">★★★★★</span><span class="sfg" style=${{width:v/5*100+'%',color:c}}>★★★★★</span></span>`;
const Dots=({v,c,n=5})=>html`<span class="flex gap-1.5" aria-label=${v+' of '+n}>${Array.from({length:n},(_,i)=>html`<i key=${i} class="cdot" style=${{background:i<v?c:'#e4e4e2'}}></i>`)}</span>`;
const PBar=({v,c,h=8})=>html`<span class="block w-full rounded-full overflow-hidden" style=${{height:h+'px',background:'#efefed'}}><span class="block h-full rounded-full cgrow" style=${{width:Math.max(2,v)+'%',background:c}}></span></span>`;
const Gauge=({v,c})=>{const L=Math.PI*34;return html`<svg viewBox="0 0 80 46" width="80" height="46" aria-hidden="true"><path d="M6 40a34 34 0 0 1 68 0" fill="none" stroke="#efefed" stroke-width="8" stroke-linecap="round"/><path d="M6 40a34 34 0 0 1 68 0" fill="none" stroke=${c} stroke-width="8" stroke-linecap="round" stroke-dasharray=${`${v/100*L} ${L}`}/><text x="40" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="#151517">${v}%</text></svg>`};
const Pill=({t,c,soft})=>html`<span class="cpill" style=${soft?{background:tint(c,12),color:c}:{background:c,color:on(c)}}>${t}</span>`;
function Cell({m,d,c,mx}){
  switch(m){
    case 'campus':case 'teach':case 'food':return html`<div class="flex items-center gap-2"><${Stars} v=${d.v} c=${c}/><b>${d.v.toFixed(1)}</b></div>`;
    case 'ratio':return html`<div class="grid gap-2"><span class="cbadge" style=${{borderColor:c,color:c}}>1:${d.v}</span><${PBar} v=${d.score} c=${c}/></div>`;
    case 'safety':return html`<${Gauge} v=${d.v} c=${c}/>`;
    case 'commute':return html`<div class="grid gap-1.5"><${Dots} v=${d.v} c=${c}/><small class="dmute">${hm(d.mins)} by road</small></div>`;
    case 'tech':case 'comms':return html`<div class="grid gap-1.5"><b>${d.v}<small class="dmute font-normal">/100</small></b><${PBar} v=${d.v} c=${c}/></div>`;
    case 'curric':return html`<div class="grid gap-2"><span class="flex gap-1 flex-wrap">${d.tags.map(t=>html`<${Pill} key=${t} t=${t} c=${c}/>`)}</span><small class="dmute">${d.v}% fit</small></div>`;
    case 'acad':return html`<div class="grid gap-1.5"><span class="flex items-center gap-2"><b>${d.v}%</b><span class="text-[12px] font-bold" style=${{color:d.trend>=0?'#137a3a':'#b42318'}}>${d.trend>=0?'▲':'▼'} ${Math.abs(d.trend)}</span></span><${PBar} v=${d.v} c=${c}/></div>`;
    case 'support':return html`<div class="grid gap-1.5"><span class="flex gap-1">${LEVELS.map((l,i)=>html`<i key=${l} class="cseg" style=${{background:i<d.v?c:'#e4e4e2'}}></i>`)}</span><small class="dmute">${LEVELS[d.v-1]}</small></div>`;
    case 'pressure':return html`<div class="grid gap-1.5"><span class="cbal"><i style=${{left:d.v+'%',background:c}}></i></span><span class="flex justify-between text-[10px] dmute"><span>Low</span><span>Balanced</span><span>Intense</span></span><small><b>${d.label}</b></small></div>`;
    case 'extra':return html`<div class="flex items-center gap-3"><span class="relative grid place-items-center"><${Ring} pct=${d.v} c=${c} track="#efefed" size=${46}/><b class="absolute text-[11px]">${d.v}%</b></span><span class="cbadge" style=${{borderColor:c,color:c}}>${d.clubs} clubs</span></div>`;
    case 'disc':return html`<div class="grid gap-1.5"><span class="flex items-center gap-2"><${Stars} v=${d.v} c=${c}/><b>${d.v.toFixed(1)}</b></span><span><${Pill} t=${d.style} c=${c} soft/></span></div>`;
    case 'values':return html`<${Dots} v=${d.v} c=${c}/>`;
    case 'trans':return html`<div class="grid gap-1.5"><${Dots} v=${d.v} c=${c}/><small class="dmute">${['','Some gaps','Some gaps','Smooth','Very smooth','Seamless'][d.v]}</small></div>`;
    case 'cost':return html`<div class="grid gap-1.5"><b>$${fmt(d.v)}<small class="dmute font-normal"> a year</small></b>
      <span class="flex w-full rounded-full overflow-hidden" style=${{height:'10px',background:'#efefed'}}><span class="cgrow" style=${{width:d.tuition/mx*100+'%',background:c}}></span><span class="cgrow" style=${{width:d.extras/mx*100+'%',background:tint(c,45)}}></span></span>
      <small class="dmute">Tuition $${fmt(d.tuition)} + extras $${fmt(d.extras)}</small></div>`;
    case 'pay':return html`<div class="grid gap-1.5"><span class="flex gap-1 flex-wrap">${d.pills.length?d.pills.map(t=>html`<${Pill} key=${t} t=${t} c=${c} soft/>`):html`<small class="dmute">No options listed</small>`}</span><${PBar} v=${d.v} c=${c}/></div>`;
    case 'alum':return html`<div class="grid gap-1.5"><b>${d.v}% <small class="dmute font-normal">reach</small></b><${PBar} v=${d.v} c=${c}/></div>`;
    case 'reviews':return html`<div class="grid gap-1"><span class="flex items-center gap-2"><${Stars} v=${d.v} c=${c}/><b>${d.v.toFixed(1)}</b></span><small class="dmute">${d.count} reviews</small></div>`;
  }
}
const colC=s=>lum(s.p)>.75?'#6b6d73':s.p;
function Picker({taken,onPick,onClose}){
  const [q,setQ]=useState('');const ref=useRef(null);
  useEffect(()=>{ref.current&&ref.current.focus();const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  const list=S.filter(x=>!taken.includes(x.id)&&(x.name+' '+x.city+' '+x.short).toLowerCase().includes(q.toLowerCase()));
  return html`<div class="cpick" role="dialog" aria-label="Choose a school">
    <label class="search" style=${{minHeight:'42px'}}><span class="sico"><${Ic} n="search" size=${16} sw=${2.2}/></span><input ref=${ref} value=${q} onInput=${e=>setQ(e.target.value)} placeholder="Search schools…" aria-label="Search schools"/></label>
    <ul class="m-0 p-0 list-none mt-2 grid gap-1 overflow-auto" style=${{maxHeight:'300px'}}>${list.map(x=>html`<li key=${x.id}><button class="cpickrow" onClick=${()=>onPick(x.id)}><img src=${`img/c${pad(x.n)}.jpg`} alt="" class="dcr"/><span class="text-left leading-tight"><b class="block text-[13px]">${x.name}</b><small class="dmute">${x.city}</small></span></button></li>`)}
      ${!list.length&&html`<li class="text-[13px] dmute p-2">No school matches.</li>`}</ul></div>`;
}
const DEF_CMP=['prince-edward-school','chisipite-senior-school','falcon-college'];
function Compare({go,initial}){
  const init=()=>{const ids=(initial&&initial!=='all'?initial.split(','):[]).filter(id=>S.some(x=>x.id===id));
    if(ids.length===1){for(const d of DEF_CMP)if(ids.length<3&&!ids.includes(d))ids.push(d)}return [0,1,2].map(i=>(ids.length?ids:DEF_CMP)[i]||null)};
  const [slots,setSlots]=useState(init);const [pick,setPick]=useState(-1);const [diff,setDiff]=useState(false);const [stars,setStars]=useState([]);const [from,setFrom]=useState('Harare');
  const sch=slots.map(id=>id&&S.find(x=>x.id===id));const act=sch.filter(Boolean);
  useEffect(()=>{try{history.replaceState(null,'','#compare--'+slots.filter(Boolean).join(','))}catch(e){};document.title='Compare schools · Schools of Zimbabwe'},[slots]);
  const data=sch.map(s=>s&&cmpData(s,from));
  const w=k=>stars.includes(k)?3:1;
  const total=d=>d?Math.round(METRICS.reduce((t,[k])=>t+d[k].score*w(k),0)/METRICS.reduce((t,[k])=>t+w(k),0)):0;
  const totals=data.map(total);const best=act.length>1?totals.indexOf(Math.max(...totals.map((t,i)=>sch[i]?t:-1))):-1;
  const mxCost=Math.max(1,...data.filter(Boolean).map(d=>d.cost.v));
  const rowInfo=k=>{const sc=data.map(d=>d?d[k].score:null);const vals=sc.filter(v=>v!=null);const mx=Math.max(...vals),mn=Math.min(...vals);return{sc,win:vals.length>1&&mx-mn>=1?mx:null,same:vals.length<2||mx-mn<5}};
  const toggleStar=k=>setStars(st=>st.includes(k)?st.filter(x=>x!==k):st.length<3?[...st,k]:st);
  const setSlot=(i,id)=>{setSlots(sl=>sl.map((x,j)=>j===i?id:x));setPick(-1)};
  const verdict=sch.map((s,i)=>{if(!s)return null;const rel=METRICS.map(([k,l])=>{const others=data.filter((d,j)=>d&&j!==i).map(d=>d[k].score);const ref=others.length?others.reduce((a,b)=>a+b,0)/others.length:50;return[l,data[i][k].score-ref]}).sort((a,b)=>b[1]-a[1]);return{str:rel[0][0],off:rel[rel.length-1][0]}});
  const summary=()=>'School comparison on Schools of Zimbabwe:\n'+sch.map((s,i)=>s&&`${s.name}: ${totals[i]}/100${i===best?' (best match)':''}. Strength: ${verdict[i].str}. Trade-off: ${verdict[i].off}.`).filter(Boolean).join('\n')+'\n'+location.href;
  const share=async()=>{const t=summary();try{if(navigator.share){await navigator.share({title:'School comparison',text:t});return}}catch(e){return}open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')};
  const cols={gridTemplateColumns:'290px repeat(3,minmax(0,1fr))'};
  return html`<div class="cmp enter">
    <nav class="dtop" aria-label="Main app" style=${{margin:0}}>
      <button class="dback" style=${{background:'#151517',color:'#fff'}} onClick=${()=>go(null)}><${Ic} n="back" size=${18}/>Back to the app</button>
      <div class="dlinks">
        <button onClick=${()=>go(null)}><${Ic} n="grid" size=${17}/>All schools</button>
        <button onClick=${()=>go('alumni')}><${Ic} n="alumni" size=${17}/>Alumni directory</button>
        <button onClick=${()=>go('dashboard'+(act[0]?'--'+act[0].id:''))}><${Ic} n="dash" size=${17}/>Insights</button>
        <button aria-current="page" style=${{background:'#efefed',color:'#151517'}}><${Ic} n="compare" size=${17}/>Compare</button>
      </div>
    </nav>
    <div class="cwrap">
      <header class="flex items-end justify-between gap-4 flex-wrap">
        <div><p class="kh">Schools of Zimbabwe · Compare</p><h1 class="m-0 text-[34px] font-black tracking-tight leading-tight">Compare up to 3 schools</h1>
          <p class="m-0 dmute">20 measures in 4 groups. Star up to 3 that matter most to you and the scores reweight.</p></div>
        <div class="flex items-center gap-3 flex-wrap">
          <label class="flex items-center gap-2 text-[13px] font-semibold">Commute from
            <select class="csel" value=${from} onChange=${e=>setFrom(e.target.value)}><option>Harare</option><option>Bulawayo</option><option>Gweru</option><option>Mutare</option><option>Masvingo</option></select></label>
          <button class="ctog" role="switch" aria-checked=${diff} onClick=${()=>setDiff(!diff)}><i></i>Differences only</button>
          <span class="cprio"><${Ic} n="star" size=${16}/>${stars.length} of 3 priorities${stars.length?html` <button class="underline ml-1" onClick=${()=>setStars([])}>clear</button>`:''}</span>
        </div>
      </header>

      <div class="chead" style=${cols}>
        <div class="flex flex-col justify-end gap-1 pb-2"><p class="kh">Overall score</p><p class="m-0 text-[12px] dmute">Weighted average out of 100${stars.length?', priorities count 3×':''}.</p></div>
        ${sch.map((s,i)=>s?html`<div key=${'s'+i} class="cslot" style=${{'--cc':colC(s)}}>
            ${i===best&&html`<span class="cbest" style=${{background:colC(s),color:on(colC(s))}}><${Ic} n="star" size=${12} sw=${2.4}/>Best match</span>`}
            <button class="cx" onClick=${()=>setSlot(i,null)} aria-label=${'Remove '+s.name}><${Ic} n="x" size=${14} sw=${2.4}/></button>
            <div class="flex items-center gap-3">
              <img src=${`img/c${pad(s.n)}.jpg`} alt="" class="ccrest"/>
              <span class="relative grid place-items-center flex-none"><${Ring} pct=${totals[i]} c=${colC(s)} track="#efefed" size=${62}/><b class="absolute text-[17px]">${totals[i]}</b></span>
            </div>
            <b class="block mt-2 leading-tight" style=${{color:colC(s)}}>${s.name}</b><small class="dmute">${s.city} · ${s.prov}</small>
            <div class="relative mt-2"><button class="cswap" onClick=${()=>setPick(pick===i?-1:i)} aria-expanded=${pick===i}>Swap school</button>
              ${pick===i&&html`<${Picker} taken=${slots.filter(Boolean)} onPick=${id=>setSlot(i,id)} onClose=${()=>setPick(-1)}/>`}</div>
          </div>`:html`<div key=${'e'+i} class="cslot cempty relative">
            <button class="cadd" onClick=${()=>setPick(pick===i?-1:i)} aria-expanded=${pick===i}><span>+</span>Add a school</button>
            ${pick===i&&html`<${Picker} taken=${slots.filter(Boolean)} onPick=${id=>setSlot(i,id)} onClose=${()=>setPick(-1)}/>`}</div>`)}
      </div>

      ${MCATS.map(([cat,sub,ms],ci)=>{const rows=ms.filter(([k])=>!diff||!rowInfo(k).same);return html`<section key=${cat} class="ccat">
        <div class="ccath" style=${cols}><div><span class="cnum">${ci+1}</span><b>${cat}</b> <small class="dmute">· ${sub}</small></div></div>
        ${rows.map(([k,label,icon,tip])=>{const ri=rowInfo(k);const starred=stars.includes(k);return html`<div key=${k} class=${'crow'+(starred?' cstar':'')} style=${cols}>
          <div class="cmet">
            <button class="cst" aria-pressed=${starred} disabled=${!starred&&stars.length>=3} onClick=${()=>toggleStar(k)} aria-label=${(starred?'Remove ':'Mark ')+label+' as a priority'} title=${starred?'Priority':'Mark as priority'}>${starred?'★':'☆'}</button>
            <span class="cic"><${Ic} n=${icon} size=${18}/></span>
            <span class="ctipw" tabindex="0"><span class="text-[13px] font-semibold leading-tight">${label}</span><span class="ctip" role="tooltip">${tip}</span></span>
          </div>
          ${sch.map((s,i)=>s?html`<div key=${i} class="ccell" style=${ri.win!=null&&ri.sc[i]===ri.win?{background:tint(colC(s),9),boxShadow:`inset 0 0 0 1.5px ${tint(colC(s),45)}`}:null}>
              ${ri.win!=null&&ri.sc[i]===ri.win&&html`<span class="cwin" style=${{background:colC(s),color:on(colC(s))}} aria-label="Best in this row"><${Ic} n="check" size=${11} sw=${3}/></span>`}
              <${Cell} m=${k} d=${data[i][k]} c=${colC(s)} mx=${mxCost}/></div>`:html`<div key=${i} class="ccell"></div>`)}
        </div>`})}
        ${!rows.length&&html`<p class="m-0 p-4 text-[13px] dmute">No big differences in this group.</p>`}
      </section>`})}

      <section class="cverd" style=${cols}>
        <div><p class="kh">Verdict</p><p class="m-0 mt-1 text-[13px] dmute">Each school's biggest strength and trade-off against the others.</p>
          <div class="flex gap-2 mt-3 flex-wrap cnoprint"><button class="btn" style=${{background:'#151517',color:'#fff'}} onClick=${()=>print()}>Print</button><button class="btn btn-o" onClick=${share}>Share comparison</button></div></div>
        ${sch.map((s,i)=>s?html`<div key=${i} class="cv" style=${{borderTopColor:colC(s)}}>
          <b style=${{color:colC(s)}}>${s.short} · ${totals[i]}/100</b>
          <p class="m-0 mt-2 text-[13px]"><span class="cvk" style=${{background:'#e3f6ea',color:'#137a3a'}}>Strength</span> ${verdict[i].str}</p>
          <p class="m-0 mt-2 text-[13px]"><span class="cvk" style=${{background:'#fde8e8',color:'#b42318'}}>Trade-off</span> ${verdict[i].off}</p></div>`:html`<div key=${i}></div>`)}
      </section>
      <p class="m-0 text-[12px] dmute">Demo comparison. Scores, fees, ratings and reviews are randomly generated for each school and do not describe the real schools. Road times are rough estimates.</p>
    </div>
  </div>`;
}
