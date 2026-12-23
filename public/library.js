
/* Rows other scripts read: source, saved name, public observation, question to investigate. Details live in prospects.js */
const data=prospects.map((p,i)=>[p.src,p.key,i<40?p.city+' · '+p.sig:p.sig,p.act]),$=s=>document.querySelector(s),tabs=[...document.querySelectorAll('.tabs button')];let group=0,expanded=false;
const saved=(()=>{try{const v=JSON.parse(localStorage.getItem('meridian-picks'));return Array.isArray(v)?v:[]}catch{return []}})();
const picks=new Set(saved.filter(name=>data.some(row=>row[1]===name)));
const small=matchMedia('(max-width:760px)');
let reviewing=false;
function setReview(on){
 reviewing=on;
 $('#reviewPicks').textContent=on?'Back to collection':'Show picks';
 $('#reviewPicks').setAttribute('aria-pressed',on);
 $('#sheet').hidden=$('#adapt').hidden=on;
 $('#find').placeholder=on?'Search all picks':'Search this collection';
 clearFilters();show();
}
$('#reviewPicks').onclick=()=>setReview(!reviewing);

function reflect(){try{localStorage.setItem('meridian-picks',JSON.stringify([...picks]))}catch{}document.querySelector(".selection").hidden=!picks.size;document.getElementById("pickCount").textContent=picks.size+(picks.size===1?" account":" accounts")+" selected";
 $('#picks').disabled=!picks.size;
 $('#picks').textContent='Download picks ('+picks.size+')';
 $('#clearPicks').hidden=!picks.size;
}
$('#clearPicks').onclick=()=>{picks.clear();reflect();reviewing?setReview(false):show()};
const wide=matchMedia('(min-width:1000px)');
let kind='',active=-1;
function clearFilters(){kind='';$('#find').value=$('#city').value=$('#trait').value='';expanded=false}
const make=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
function options(select,none,list){const keep=select.value;select.replaceChildren(new Option(none,''),...list.map(([value,text])=>new Option(text,value)));select.value=list.some(x=>x[0]===keep)?keep:''}
const tally=(list,key)=>{const c=new Map();list.forEach(p=>[p[key]].flat().forEach(k=>c.set(k,(c.get(k)||0)+1)));return [...c]};
function setPick(p,on){on?picks.add(p.key):picks.delete(p.key);reflect()}
/* The research on one company. It sits beside the list on wide screens and opens under its row on small ones */
function report(p){
 const box=make('article','','report'),top=make('div','','reportTop'),site=make('span',p.domain);
 top.append(make('span',p.type,'tag'),make('h3',p.name),site);
 const facts=make('dl');for(const [k,v] of [['Signal',p.sig],['City',p.city],...p.facts]){const d=make('div');d.append(make('dt',k),make('dd',v));facts.append(d)}
 const src=make('a',p.set==='US SaaS'?'See the Y Combinator list ↗':'Check the source ↗');Object.assign(src,{href:p.src,target:'_blank',rel:'noopener noreferrer'});
 const seen=make('p',p.checked?'Page opened 23 December 2026 ':'The page didn’t open on 23 December 2026, so check it first. ','seen'+(p.checked?'':' stale'));seen.append(src);
 const ask=make('div','','askBox'),copy=make('button','Copy');ask.append(make('b','Question to open with'),make('blockquote',p.ask),copy);
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(p.ask);copy.textContent='Copied'}catch{copy.textContent='Select the text to copy'}};
 const notes=make('dl','','notes');for(const [k,v] of [['Why it’s worth a look',p.why],['What I’d investigate',p.act],['Who to ask for',p.role],['Confirm first',p.confirm]]){const d=make('div');d.append(make('dt',k),make('dd',v));notes.append(d)}
 const pick=make('button',picks.has(p.key)?'Remove from picks':'Add to picks','pick');pick.onclick=()=>{setPick(p,!picks.has(p.key));show();($('#panel .pick')||$('#rows .pick'))?.focus({preventScroll:true})};
 box.append(top,make('h4','On their public page'),facts,seen,make('h4','How I’d use it'),notes,ask,pick);return box;
}
function show(){
  tabs.forEach((t,n)=>t.setAttribute('aria-pressed',String(!reviewing&&n===group)));
  const base=reviewing?prospects.filter(p=>picks.has(p.key)):prospects.slice(group*20,group*20+20);
  options($('#city'),'All cities',tally(base,'city').sort((a,b)=>a[0].localeCompare(b[0])).map(([c,n])=>[c,c+' ('+n+')']));
  options($('#trait'),'Any page detail',tally(base,'traits').map(([t,n])=>[t,traitNames[t]+' ('+n+')']));
  const kinds=tally(base,'type').sort((a,b)=>b[1]-a[1]);if(!kinds.some(k=>k[0]===kind))kind='';
  $('#kinds').replaceChildren(...[['',base.length],...kinds].map(([k,n])=>{const b=make('button',k||'All signals');b.append(make('span',n));b.setAttribute('aria-pressed',k===kind);b.onclick=()=>{kind=k;expanded=false;show();$('#kinds [aria-pressed=true]').focus({preventScroll:true})};return b}));
  const query=$('#find').value.trim().toLowerCase(),city=$('#city').value,trait=$('#trait').value;
  $('#reset').hidden=!(query||city||trait||kind);
  const results=base.filter(p=>(!kind||p.type===kind)&&(!city||p.city===city)&&(!trait||p.traits.includes(trait))&&[p.name,p.domain,p.city,p.type,p.sig,p.act,p.role].join(' ').toLowerCase().includes(query));
  const by=$('#sort').selectedIndex;if(by)results.sort((a,b)=>(by===2?a.city.localeCompare(b.city):0)||a.name.localeCompare(b.name));
  const size=small.matches?6:8,visible=expanded?results:results.slice(0,size),rows=$('#rows');rows.replaceChildren();
  if(!results.length)rows.append(make('p',reviewing&&!picks.size?'No picks yet. Go back to the collection and tick a company.':'Nothing matches these filters. Clear one to see more.','emptyResults'));
  if(wide.matches&&!visible.some(p=>prospects.indexOf(p)===active))active=visible.length?prospects.indexOf(visible[0]):-1;
  for(const p of visible){
    const i=prospects.indexOf(p),on=i===active,row=make('div','','acct');row.setAttribute('role','listitem');row.classList.toggle('active',on);
    const label=make('label'),check=make('input');check.type='checkbox';check.checked=picks.has(p.key);check.setAttribute('aria-label','Pick '+p.name);
    check.onchange=()=>{setPick(p,check.checked);show();$('#rows [data-i="'+i+'"]')?.parentElement.querySelector('input')?.focus({preventScroll:true})};label.append(check);
    const open=make('button');open.type='button';open.dataset.i=i;open.setAttribute('aria-expanded',on);open.append(make('b',p.name),make('span',p.city+'. '+p.sig),make('i',p.type));
    open.onclick=()=>{active=on&&!wide.matches?-1:i;show();$('#rows [data-i="'+i+'"]').focus({preventScroll:true})};
    row.append(label,open);if(on&&!wide.matches)row.append(report(p));rows.append(row);
  }
  const panel=$('#panel'),p=wide.matches&&prospects[active];panel.hidden=!wide.matches||!p;
  if(p){const changed=panel.dataset.i!==String(active);panel.replaceChildren(report(p));panel.dataset.i=active;
   if(changed&&!matchMedia('(prefers-reduced-motion:reduce)').matches)panel.firstChild.animate([{opacity:.25},{opacity:1}],{duration:220,easing:'ease-out'})}
  $('#range').textContent=results.length?'Showing '+visible.length+' of '+results.length:'';
  $('#more').hidden=results.length<=size;$('#more').textContent=expanded?'Show fewer':'Show all '+results.length;$('#more').setAttribute('aria-expanded',expanded);
}
function collection(n){group=n;active=-1;if(reviewing){setReview(false);return}clearFilters();show()}
$('#find').oninput=()=>{expanded=false;show()};
tabs.forEach((t,n)=>t.onclick=()=>collection(n));small.onchange=wide.onchange=()=>show();
for(const id of ['city','trait'])$('#'+id).onchange=()=>{expanded=false;show()};
$('#reset').onclick=()=>{clearFilters();show();$('#find').focus({preventScroll:true})};

$('#more').onclick=()=>{expanded=!expanded;show();if(!expanded&&$('.table').getBoundingClientRect().top<0)$('.table').scrollIntoView({block:'start'})};reflect();show();
document.querySelectorAll('[data-sector]').forEach(a=>a.onclick=()=>collection(Number(a.dataset.sector)));
const niches=[["web-development","Website redesign leads for web agencies","Web development","Independent hotels in London","Find direct booking offers. Include the offer page and a mobile booking question. Exclude chain hotels."],["seo","Local SEO prospect research for agencies","SEO","Multi-location dental clinics in Australia","Compare service information across locations. Include a source for each observation and flag any uncertainty."],["saas","B2B SaaS account research and buying signals","B2B SaaS","US software companies hiring customer success leads","Look for recent roles that mention onboarding or implementation. Include a source and likely buyer role. Exclude closed positions."]];
const selected=niches.findIndex(n=>n[0]===new URLSearchParams(location.search).get('collection'));
if(selected>=0)collection(selected);
$('#sheet').onclick=()=>downloadRows(data.slice(group*20,group*20+20),niches[group][0]);
$('#picks').onclick=()=>downloadRows(data.filter(r=>picks.has(r[1])),'shortlist');
/* Column names match the Meridian CRM importer, see prospects.js */
function downloadRows(list,title){
 const text=prospectCsv(list.map(row=>prospects.find(p=>p.src===row[0]&&(p.key===row[1]||p.name===row[1]))));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'}));a.download='Meridian-'+title+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};


const navLinks=[...document.querySelectorAll('#nav a')]
function currentSection(){
 const line=document.querySelector('header').offsetHeight+70
 const top=a=>document.querySelector(a.dataset.at||a.hash).getBoundingClientRect().top
 const passed=navLinks.filter(a=>top(a)<=line).sort((a,b)=>top(a)-top(b)).pop()
 // The form has no menu link, so nothing is highlighted there.
 const active=$('#brief').getBoundingClientRect().top<=line?null:passed
 for(const a of navLinks)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
currentSection()
addEventListener('scroll',currentSection,{passive:true})

$('#sort').onchange=()=>{expanded=false;show()};