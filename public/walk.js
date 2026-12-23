(()=>{
const examples=[
 ['London, UK','The Rathbone Hotel','The hotel advertises a rate reserved for direct bookings.','A web agency could review where that rate appears in the mobile booking journey.','When guests compare rooms on mobile, where do they first see your direct booking rate?'],
 ['Sydney, Australia','Sydney Implant Institute','The clinic publishes a dedicated Sydney location page.','A local SEO team could check whether treatment pages point patients to the right location.','When someone starts on an implant treatment page, how do they find the right clinic for a consultation?'],
 ['New York, US','Marble','A Y Combinator listing describes restaurant inventory software.','Kitchen staff training is a possible angle. I’d check current roles before treating hiring as a signal.','How do new kitchen teams learn the inventory workflow during a busy service?']
]
const tabs=[...document.querySelectorAll('.caseTabs button')],select=$('#projectChoice')
const stages=['Your target market','What I’d investigate','A first conversation','Your spreadsheet']
const notes=['You define a good fit. I’ll check whether the criteria can be verified publicly before I start.','I separate the published fact from the opportunity we still need to explore.','I turn the observation into a specific question so the prospect can explain how things work today.','Here’s one example row. Paid pilots include a question per account. Monthly batches exclude previous picks.']
let step=0
function draw(n){
 step=n
 const i=select.selectedIndex,[city,name,fact,why,ask]=examples[i],source=data[i*20][0]
 $('.caseArt img').src='/service-'+i+'.svg'
 $('#caseName').textContent=name
 $('#caseCity').textContent=city
 tabs.forEach((btn,k)=>btn.setAttribute('aria-pressed',k===n))
 $('#caseDots').replaceChildren(...tabs.map((_,k)=>{const dot=document.createElement('i');dot.classList.toggle('on',k===n);return dot}))
 $('#caseTitle').textContent=stages[n]
 $('#caseText').textContent=notes[n]
 const box=$('#caseExample')
 box.replaceChildren()
 function add(tag,text){const e=document.createElement(tag);e.textContent=text;box.append(e);return e}
 if(n===0){add('strong',niches[i][3]);add('p',niches[i][4])}
 if(n===1){add('strong',fact);add('p',why);Object.assign(add('a','Check the source ↗'),{href:source,target:'_blank',rel:'noopener noreferrer'})}
 if(n===2){add('blockquote','“'+ask+'”');const copy=add('button','Copy question');copy.onclick=async()=>{try{await navigator.clipboard.writeText(ask);copy.textContent='Copied'}catch{copy.textContent='Select the question to copy'}}}
 if(n===3){
 for(const [label,value] of [['Company',name],['Signal',fact],['Question',ask]]){const row=add('div','');const key=document.createElement('b');key.textContent=label;row.append(key,value)}
 add('button','Download example CSV ↓').onclick=()=>downloadRows([[source,name,fact,ask]],niches[i][0]+'-example')
 }
 $('#walkBack').disabled=n===0
 $('#walkNext').textContent=n===3?'Start again ↺':tabs[n+1].textContent+' →'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.casePage').animate([{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:180})
}
tabs.forEach((btn,n)=>btn.onclick=()=>draw(n))
select.onchange=()=>draw(0)
$('#walkNext').onclick=()=>draw((step+1)%4)
$('#walkBack').onclick=()=>draw(Math.max(0,step-1))
const requested=new URLSearchParams(location.search).get('project')
const match=niches.findIndex(row=>row[0]===requested)
if(match>=0)select.selectedIndex=match
draw(0)
})()
