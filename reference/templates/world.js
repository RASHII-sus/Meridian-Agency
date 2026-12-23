const navLinks=[...document.querySelectorAll('#nav a')]
function currentSection(){
 const active=navLinks.filter(a=>document.querySelector(a.hash)?.getBoundingClientRect().top<=document.querySelector('header').offsetHeight+70).pop()
 for(const a of navLinks)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
currentSection()
addEventListener('scroll',currentSection,{passive:true})
