(()=>{
 const buttons=[...document.querySelectorAll('.accountChoices button')]
 buttons.forEach(b=>b.onclick=()=>{
  for(const item of buttons){
   item.setAttribute('aria-pressed',item===b)
   document.getElementById(item.getAttribute('aria-controls')).hidden=item!==b
  }
 })
 for(const b of document.querySelectorAll('.copyAsk'))b.onclick=async()=>{
  try{await navigator.clipboard.writeText(b.previousElementSibling.textContent);b.textContent='Copied'}
  catch{b.textContent='Select the question to copy'}
 }
})()
