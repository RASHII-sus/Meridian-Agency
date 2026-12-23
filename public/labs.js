(()=>{
const $=q=>document.querySelector(q)
const at=id=>document.getElementById(id),idx=id=>at(id).selectedIndex
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function reveal(el){if(!reduced.matches)el.animate([{opacity:.3,clipPath:'inset(0 0 30% 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:330})}
if(at('city')){
function hotel(){
 const [city,area,price,domain]=[['London','Soho','£165','co.uk'],['New York','Tribeca','$249','com'],['Sydney','The Rocks','A$285','com.au'],['Lahore','Gulberg','Rs 24,000','pk']][idx('city')]
 const n=idx('goal')
 at('domain').textContent='linden.'+domain+'/'+city.toLowerCase().replace(' ','-')
 $('.hotel h4').textContent=['Stay in '+area,'Meet in '+city,'A table in '+area][n]
 $('.hotel p').textContent=[city+' · From '+price+' per night','Private events · Up to 80 guests',city+' · Dinner from 6 pm'][n]
 at('hotelAction').textContent=['Check availability','Plan an event','Find a table'][n]+' →'
 at('hotelFlow').hidden=true
 at('hotelFlow').textContent=['Garden room · '+price+' · Breakfast included','Boardroom · 12 seats  /  Terrace · 80 guests','Two guests · 6:30 pm or 8:15 pm'][n]
 reveal($('.hotel'))
}
at('hotelAction').onclick=()=>{const panel=at('hotelFlow');panel.hidden=!panel.hidden;if(!panel.hidden)reveal(panel)}
at('device').onclick=()=>{const mobile=$('.mockWindow').classList.toggle('compact');at('device').textContent=mobile?'Desktop view':'Mobile view';at('device').setAttribute('aria-pressed',mobile)}
at('city').onchange=at('goal').onchange=hotel;hotel()
}
if(at('term')){
const pages=[
 ['Harbour Dental','Sydney','Dental implants consultation',0],
 ['Brightline','Melbourne','Dental implant costs and finance',1],
 ['Riverbank','Brisbane','Dental implants recovery guide',2],
 ['Orchard','Sydney','Teeth whitening prices',1],
 ['Elm Street','Melbourne','Emergency dentist appointments',0],
 ['North Park','Brisbane','Teeth whitening guide',2]]
const terms=s=>s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(w=>w.replace(/s$/,''))
function search(){
 const query=[...new Set(terms(at('term').value))],city=at('area').value
 const before=new Map([...at('ranking').children].map(e=>[e.dataset.id,e.offsetTop]))
 const ranked=pages.map(([brand,place,title,intent],id)=>{
 const words=terms(title+' '+brand+' '+place)
 const hits=query.filter(w=>words.includes(w)).length
 return {id,brand,place,title,hits,score:hits*5+(place===city?3:0)+(idx('intent')===intent?4:0)}
 }).filter(x=>x.hits).sort((a,b)=>b.score-a.score)
 const pos=ranked.findIndex(x=>x.id===0)+1
 at('visibility').textContent='Harbour Dental · '+(pos?'Rank '+pos+' of '+ranked.length:'Outside matching results')
 at('ranking').replaceChildren()
 for(const [j,r] of ranked.slice(0,3).entries()){
 const el=document.createElement('div');el.dataset.id=r.id
 el.innerHTML='<b>'+(j+1)+'</b><div><strong>'+r.title+'</strong><br>'+r.brand+' · '+r.place+'</div>'
 at('ranking').append(el)
 if(!reduced.matches)el.animate([{transform:'translateY('+(before.has(String(r.id))?before.get(String(r.id))-el.offsetTop:12)+'px)',opacity:.5},{transform:'none',opacity:1}],{duration:320})
 }
 at('why').textContent=ranked.length?'Top match · '+ranked[0].hits+' matching terms'+(ranked[0].place===city?' + local page':'')+(pages[ranked[0].id][3]===idx('intent')?' + matching intent':''):'Try “implants”, “whitening” or “emergency dentist”.'
}
at('term').oninput=at('area').onchange=at('intent').onchange=search;search()
}
if(at('business')){
let count=0,timer
function setup(){
 clearInterval(timer);count=0
 const i=idx('business'),j=idx('need')
 const jobs=[['Project brief','Client workspace','Revision request'],['Demo request','Trial account','Product ticket'],['Product enquiry','First order','Return request']][i]
 const steps=[['Check fit','Assign owner','Queue follow-up'],['Create profile','Assign checklist','Schedule review'],['Tag issue','Route to specialist','Track resolution']][j]
 at('moduleName').textContent=at('business').value+' / '+['Sales CRM','Customer success','Help desk'][j]
 at('feature').textContent=jobs[j]
 at('flow').innerHTML=steps.map(s=>'<li>'+s+'</li>').join('')
 const pending=[12,28,45][i]+j,done=[35,65,110][i]-j
 const paint=delta=>{at('metrics').innerHTML='<div>Pending<b>'+(pending-delta)+'</b></div><div>Processed<b>'+(done+delta)+'</b></div>'}
 paint(0);at('taskStatus').textContent=''
 const run=at('runTask');run.disabled=false;run.textContent='Run sample task →'
 run.onclick=()=>{
 if(count===3){setup();return}
 run.disabled=true
 function next(){
 at('flow').children[count++].classList.add('done')
 if(count===3){clearInterval(timer);paint(1);run.disabled=false;run.textContent='Reset demo';at('taskStatus').textContent='One task processed'}
 }
 if(reduced.matches)while(count<3)next()
 else{next();timer=setInterval(next,550)}
 }
}
at('business').onchange=at('need').onchange=setup;setup()
}
function selection(key){
 const value=id=>at(id).value.trim()
 if(key==='web-development')return {key,market:'Hotels in '+value('city'),criteria:'Find independent hotel websites focused on '+value('goal').toLowerCase()+'. Review the '+(at('device').getAttribute('aria-pressed')==='true'?'mobile':'desktop')+' journey and include a source link and a question for each account.'}
 if(key==='seo')return {key,market:'Dental clinics in '+value('area'),criteria:'Review local search opportunities for “'+(value('term')||'dental services')+'”. Search intent: '+value('intent')+'. Check treatment pages and location relevance.'}
 return {key,market:value('business')+' teams',criteria:'Find teams that need to '+value('need').toLowerCase()+'. Look for public evidence related to '+at('feature').textContent.toLowerCase()+' workflows.'}
}
for(const link of document.querySelectorAll('.useDemo')){
 const page=!!at('interactive')
 const targets=page?[link,...document.querySelectorAll('.serviceHero .cta,#pilotLink')]:[link]
 for(const target of targets)target.addEventListener('click',e=>{
  const draft=selection(link.dataset.service)
  if(!page){
   const event=new CustomEvent('meridian:demo',{detail:draft,cancelable:true})
   if(!document.dispatchEvent(event))e.preventDefault()
   return
  }
  try{sessionStorage.setItem('meridian-demo',JSON.stringify({...draft,expires:Date.now()+120000}))}
  catch{e.preventDefault();window.alert('Tab storage is unavailable. Copy these details into your brief: '+draft.market+' — '+draft.criteria)}
 })
}
})()
