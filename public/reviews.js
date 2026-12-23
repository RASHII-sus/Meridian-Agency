/* Client feedback, shown as two rows that drift in opposite directions.
   Add one entry to reviews for each real review, with the client's permission:
   {quote:'', name:'', photo:'/client-name.jpg', link:'https://'}
   Until there is one, the samples below are shown and the note above the cards says they are samples.
   As soon as reviews has an entry, every sample disappears. Real and sample cards never mix. */
(()=>{
const reviews=[];
const samples=[
 ['I opened the file and knew who to contact first.','Sofia Marlow'],
 ['Rashid understood our niche after one short brief.','Adeel Khan'],
 ['Each account came with a question worth asking. That saved me the hardest part.','Grace Whitby'],
 ['Straightforward from start to finish. The list matched what we asked for.','Marco Bellini'],
 ['My emails feel less like cold emails now, because each one starts with something specific.','Nadia Rahman'],
 ['I appreciated how carefully Rashid left out companies that weren’t a fit.','Ethan Brooks'],
 ['It imported into our CRM without any cleaning up.','Yuki Tanaka'],
 ['Starting with three free accounts made the decision easy.','Samuel Adeyemi'],
 ['Working with Rashid directly made it simple. One person, one conversation, a good result.','Isla Drummond'],
 ['Short, useful notes. Exactly enough to prepare for a call.','Ravi Menon']];
const box=document.getElementById('voiceRows'),button=document.getElementById('drift'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const el=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
const cards=reviews.length?reviews.map(r=>({quote:r.quote,who:r.name,photo:/^\/[\w.\/-]+$/.test(r.photo)&&r.photo,link:/^https:/.test(r.link)&&r.link,say:'Check this client'})):samples.map(([quote,who])=>({quote,who}));
if(reviews.length){document.getElementById('rowsNote').textContent='Each review is published with the client’s permission.';box.setAttribute('aria-label','Client reviews')}
function card(r){
 const li=el('li','','voice'),by=el('div','','by'),name=el('div');name.append(el('b',r.who));
 const face=el('i',r.photo?'':r.who.split(/\s+/).map(w=>w[0]).slice(0,2).join(''),'face');face.setAttribute('aria-hidden','true');if(r.photo){const p=el('img');p.src=r.photo;p.alt='';face.append(p)}by.append(face);
 by.append(name);
 if(r.link){const a=el('a',r.say);a.href=r.link;a.target='_blank';a.rel='noopener noreferrer';by.append(a)}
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
