/* Client feedback for this site, shown as two rows that drift in opposite directions.
   Add one entry to reviews for each real review, with the client's permission:
   {quote:'', name:'', photo:'/client-name.jpg', link:'https://'}
   As soon as reviews has an entry, every sample card disappears. Real and sample cards never mix. */
(()=>{
const reviews=[];
const samples=[
 ['Rashid made it clear why each company was on the list before I opened its website.','Sofia Marlow'],
 ['Rashid said plainly what still needed checking. That made me trust the rest.','Adeel Khan'],
 ['The question Rashid wrote for each account gave me something useful to say.','Grace Whitby'],
 ['The brief took a few minutes and Rashid’s list matched it.','Marco Bellini'],
 ['Every signal had a link. I checked a few and they were there.','Nadia Rahman'],
 ['I liked that Rashid left companies out when the evidence was thin.','Ethan Brooks'],
 ['The file Rashid sent opened in our CRM without extra cleaning.','Yuki Tanaka'],
 ['The free accounts told me what I needed to know before I paid Rashid.','Samuel Adeyemi'],
 ['Rashid used our feedback on the first batch to shape the second.','Isla Drummond'],
 ['No jargon from Rashid, just a company, a reason and a place to start.','Ravi Menon']];
const box=document.getElementById('voiceRows'),button=document.getElementById('drift'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const el=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
const cards=reviews.length?reviews.map(r=>({quote:r.quote,who:r.name,photo:/^\/[\w.\/-]+$/.test(r.photo)&&r.photo,link:/^https:/.test(r.link)&&r.link})):samples.map(([quote,who],n)=>({quote,who,art:n,sample:true}));
if(reviews.length)document.getElementById('voiceNote').textContent='Each review is published with the client’s permission.';
/* Drawn portraits for the sample cards. They don't show real people */
const looks=[[0,0,1],[3,0,0],[2,0,2],[0,2,0],[0,3,3],[2,0,4],[1,1,1],[3,0,5],[0,0,3],[0,1,4]];
function portrait(n){
 const [s,h,k]=looks[n%looks.length],skin=['#f3c9a5','#e2a878','#b97a4e','#80502f'][s],hair=['#231a1c','#6b4025','#b9803f','#a4482a'][h],coat=['#24112e','#c4601b','#2f5d7c','#5b3a78','#2f7d55'][n%5],back=['#ffd9ac','#cfdcf0','#d9c6f7','#ffe98a','#c9e6d6'][(n*2+1)%5];
 const behind={1:'<path d="M13 23c0-19 22-19 22 0v13H13Z"/>',2:'<path d="M12 22c0-19 24-19 24 0l2 20H10Z"/>',3:'<circle cx="24" cy="7" r="5"/>'}[k]||'';
 const front={0:'<path d="M15 20c-1-12 19-12 18 0-2-5-5-6-9-6s-7 1-9 6Z"/>',1:'<path d="M15 21c0-13 18-13 18 0-3-2-6-4-8-7-2 3-6 6-10 7Z"/>',2:'<path d="M15 22c0-14 18-14 18 0-4-1-8-4-10-8-1 4-4 7-8 8Z"/>',3:'<path d="M15 20c0-13 18-13 18 0-4-6-14-6-18 0Z"/>',4:'<path d="M15 19c-1-12 19-12 18 0-3-4-15-4-18 0Z"/><path d="M15 23c0 14 18 14 18 0-1 4-4 4-9 4s-8 0-9-4Z"/>',5:'<path d="M14 20c-2-9 5-13 11-11 6-1 10 4 8 11-1-3-3-5-6-5-4 1-9 0-13 5Z"/>'}[k];
 return `<svg viewBox="0 0 48 48" width="100%" height="100%"><path fill="${back}" d="M0 0h48v48H0Z"/><g fill="${hair}">${behind}</g><path fill="${coat}" d="M6 48c0-10 8-14 18-14s18 4 18 14Z"/><path fill="${skin}" d="M20 28h8v7c0 5-8 5-8 0Z"/><ellipse cx="24" cy="22" rx="8.6" ry="10" fill="${skin}"/><g fill="${hair}">${front}</g><g fill="#231a1c"><circle cx="20.6" cy="22.4" r="1"/><circle cx="27.4" cy="22.4" r="1"/></g><path d="M21.4 26.6q2.6 2 5.2 0" fill="none" stroke="${k===4?'#f6e3d3':'#7a3b2a'}" stroke-width="1.2" stroke-linecap="round"/></svg>`;
}
function card(r){
 const li=el('li','','voice'),by=el('div','','by'),name=el('div');name.append(el('b',r.who));
 const face=el('i',r.sample||r.photo?'':r.who.split(/\s+/).map(w=>w[0]).slice(0,2).join(''),'face');face.setAttribute('aria-hidden','true');if(r.sample)face.innerHTML=portrait(r.art);if(r.photo){const p=el('img');p.src=r.photo;p.alt='';face.append(p)}by.append(face,name);
 if(r.sample)li.dataset.content='illustrative';
 if(r.link){const a=el('a','Check this client');a.href=r.link;a.target='_blank';a.rel='noopener noreferrer';by.append(a)}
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
