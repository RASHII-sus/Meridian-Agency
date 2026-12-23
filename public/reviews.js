/* Two rows that drift in opposite directions.
   Real reviews go here, each with the client's permission:
   {quote:'', name:'', photo:'/client-name.jpg', link:'https://'}
   Until there is one, the rows show real research from prospects.js: the question I'd ask, and the source. Never add invented reviews. */
(()=>{
const reviews=[];
const box=document.getElementById('voiceRows'),button=document.getElementById('drift'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const el=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
/* Seven checked companies from each market, mixed so neighbours differ */
const research=()=>{const sets=[...new Set(prospects.map(p=>p.set))].map(s=>prospects.filter(p=>p.set===s&&p.checked).slice(0,7));return sets[0].flatMap((_,i)=>sets.map(s=>s[i])).filter(Boolean)};
const cards=reviews.length?reviews.map(r=>({quote:r.quote,who:r.name,photo:/^\/[\w.\/-]+$/.test(r.photo)&&r.photo,link:/^https:/.test(r.link)&&r.link,say:'Check this client'})):research().map(p=>({quote:p.ask,who:p.name,about:p.sig,link:p.src,say:'Source'}));
if(reviews.length){document.getElementById('rowsTitle').textContent='What clients say';document.getElementById('rowsNote').textContent='Each review is published with the client’s permission.';box.setAttribute('aria-label','Client reviews')}
function card(r){
 const li=el('li','','voice'),by=el('div','','by'),name=el('div');name.append(el('b',r.who));if(r.about)name.append(el('span',r.about));
 if(!r.about){const face=el('i',r.photo?'':r.who.split(/\s+/).map(w=>w[0]).slice(0,2).join(''),'face');face.setAttribute('aria-hidden','true');if(r.photo){const p=el('img');p.src=r.photo;p.alt='';face.append(p)}by.append(face)}
 by.append(name);
 if(r.link){const a=el('a',r.say);a.href=r.link;a.target='_blank';a.rel='noopener noreferrer';if(r.about)a.setAttribute('aria-label','Source for '+r.who);by.append(a)}
 li.append(el('blockquote',r.quote),by);return li;
}
const few=reviews.length>0&&reviews.length<6,rows=few?[cards]:[cards.filter((_,i)=>i%2===0),cards.filter((_,i)=>i%2)];
const lanes=rows.map(list=>{const lane=el('div','','lane'),ul=el('ul');ul.append(...list.map(card));lane.append(ul);box.append(lane);return {lane,ul}});
let moves=[],paused=false,raf=0,rate=1;
const calm=()=>reduce.matches||few;
/* Repeats each row until it covers the screen, then moves it by exactly one copy, so the loop has no seam */
function build(){
 const at=moves.map(m=>m.effect.getComputedTiming().progress||0);moves.forEach(m=>m.cancel());moves=[];
 box.classList.toggle('calm',calm());box.classList.toggle('few',few);button.hidden=calm();
 lanes.forEach(({lane,ul},i)=>{
  lane.replaceChildren(ul);if(calm())return;
  const w=ul.getBoundingClientRect().width,n=Math.ceil(box.clientWidth/w)+1;if(!w)return;
  for(let k=1;k<n;k++){const c=ul.cloneNode(true);c.inert=true;c.setAttribute('aria-hidden','true');lane.append(c)}
  const m=lane.animate([{transform:`translate3d(${-w}px,0,0)`},{transform:'translate3d(0,0,0)'}],{duration:w/(i?38:44)*1000,iterations:Infinity,direction:i?'reverse':'normal'});
  m.currentTime=(at[i]||0)*m.effect.getComputedTiming().duration;if(i&&at[i])m.currentTime=(1-at[i])*m.effect.getComputedTiming().duration;moves.push(m);
 });
 rate=paused?0:1;ease();
}
/* The rows never stop by themselves. Only the pause button eases them to a stop and back */
function ease(){
 cancelAnimationFrame(raf);const to=paused?0:1;
 rate+=(to-rate)*.09;
 if(Math.abs(to-rate)<.01)rate=to;
 moves.forEach(m=>{if(rate===0)m.pause();else{m.playbackRate=rate;if(m.playState==='paused')m.play()}});
 if(rate!==to)raf=requestAnimationFrame(ease);
}
button.onclick=()=>{paused=!paused;button.textContent=paused?'Move cards':'Pause cards';ease()};
let width=0;new ResizeObserver(()=>{if(box.clientWidth!==width){width=box.clientWidth;build()}}).observe(box);
document.fonts.ready.then(build);reduce.onchange=build;
})();
