(()=>{
const examples=[
 ['London, UK','The Rathbone Hotel','The hotel advertises a rate reserved for direct bookings.','A web agency could review where that rate appears in the mobile booking journey.','When guests compare rooms on mobile, where do they first see your direct booking rate?'],
 ['Sydney, Australia','Sydney Implant Institute','The clinic publishes a dedicated Sydney location page.','A local SEO team could check whether treatment pages point patients to the right location.','When someone starts on an implant treatment page, how do they find the right clinic for a consultation?'],
 ['New York, US','Marble','A Y Combinator listing describes restaurant inventory software.','Kitchen teams need training on the inventory workflow, which gives a SaaS team a practical opening.','How do new kitchen teams learn the inventory workflow during a busy service?']
]
const select=$('#projectChoice'),story=$('#story'),picksRow=[...document.querySelectorAll('#storyPick button')]
const sheet=examples.map(([,name,fact,,ask],i)=>[data[i*20][0],name,fact,ask])
const host=url=>new URL(url).hostname.replace('www.','')
/* One example fills the brief, the page, the question and the highlighted row together */
function draw(){
 const i=select.selectedIndex,[city,name,fact,why,ask]=examples[i],source=sheet[i][0]
 story.dataset.tone=i
 $('#storyArt').src='/service-'+i+'.svg'
 for(const [id,text] of [['briefMarket',niches[i][3]],['briefAsk',niches[i][4]],['pageCity',city],['pageName',name],['pageFact',fact],['pageWhy',why],['askText',ask]])$('#'+id).textContent=text
 $('#pageLink').href=source;$('#pageLink').textContent=host(source)+' ↗';$('#pageLink').setAttribute('aria-label','Open the page for '+name)
 $('#askCopy').textContent='Copy question'
 picksRow.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 ;[...$('#sheetRows').children].forEach((row,k)=>row.classList.toggle('on',k===i))
}
picksRow.forEach((b,k)=>b.onclick=()=>{select.selectedIndex=k;draw()})
$('#askCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#askText').textContent);$('#askCopy').textContent='Copied'}catch{$('#askCopy').textContent='Select the text to copy'}}
document.addEventListener('serviceChoice',e=>{select.selectedIndex=e.detail;draw()})
$('#sheetRows').replaceChildren(...sheet.map(([source,name,fact,ask])=>{
 const row=document.createElement('tr')
 for(const [label,value] of [['Company',name],['What they publish',fact],['Question to open with',ask]]){
  const cell=document.createElement(label==='Company'?'th':'td');cell.dataset.label=label
  const text=document.createElement('span');text.textContent=value;cell.append(text)
  if(label==='Company')cell.scope='row'
  if(label==='What they publish'){const a=document.createElement('a');a.href=source;a.target='_blank';a.rel='noopener noreferrer';a.textContent=host(source);text.append(document.createElement('br'),a)}
  row.append(cell)
 }
 return row
}))
$('#sheetSave').onclick=()=>downloadRows(sheet,'example')
const requested=new URLSearchParams(location.search).get('project')
const match=niches.findIndex(row=>row[0]===requested)
if(match>=0)select.selectedIndex=match
draw()
})()
