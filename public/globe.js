(()=>{
 const planet=$('.planet'),ctx=planet.querySelector('canvas').getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 const rad=Math.PI/180,cos=Math.cos,sin=Math.sin
 const points=earthData.dots.map(([a,b])=>[cos(a*rad)*sin(b*rad),sin(a*rad),cos(a*rad)*cos(b*rad)])
 const markets=[['UK',51.5,-.12,'The Rathbone Hotel','London, UK','A direct booking rate gives a web agency a specific mobile checkout journey to review.'],['AU',-33.87,151.2,'Sydney Implant Institute','Sydney, Australia','A dedicated location page offers a starting point for checking local treatment searches.'],['US',40.71,-74,'Marble','New York, US','Restaurant inventory software raises a practical question about training kitchen teams.']]
 let active=0,lon=-25,lat=12,goal=null,playing=!motion.matches,visible=true,last=0,frame=0,custom=null,drag=null
 const pins=markets.map(([label],i)=>{
  const b=document.createElement('button');b.textContent=label;b.className='pin';b.setAttribute('aria-label','Show '+label+' research');b.onclick=()=>choose(i);planet.append(b);return b
 })
 const locator=document.createElement('span');locator.className='pin localPin';planet.append(locator)
 const schedule=()=>{if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
 function draw(time){
  frame=0
  const dt=Math.min(60,time-last)
  if(dt<32&&playing){schedule();return}
  last=time
  if(goal){
   const f=motion.matches?1:1-Math.exp(-dt/175)
   lon+=(goal[0]-lon)*f;lat+=(goal[1]-lat)*f
   if(Math.abs(goal[0]-lon)+Math.abs(goal[1]-lat)<.08)goal=null
  }else if(playing)lon+=dt*.004
  const a=sin(lon*rad),b=cos(lon*rad),c=sin(lat*rad),d=cos(lat*rad)
  ctx.clearRect(0,0,900,900);ctx.fillStyle='#a0b3d3';ctx.beginPath()
  for(const [x,y,z] of points){
   const v=x*a+z*b
   if(y*c+v*d<=0)continue
   const X=450+448*(x*b-z*a),Y=450-448*(y*d-v*c)
   ctx.moveTo(X+3.4,Y);ctx.arc(X,Y,3.4,0,7)
  }
  ctx.fill()
  const project=([,phi,lambda])=>{
   const t=(lambda-lon)*rad,u=phi*rad,z=cos(u)*cos(t)
   return [450+441*cos(u)*sin(t),450-441*(sin(u)*d-z*c),sin(u)*c+z*d]
  }
  const [sx,sy,sz]=project(markets[active])
  if(!custom&&sz>.08){
   ctx.strokeStyle='#ffbc78';ctx.lineWidth=4;ctx.setLineDash([10,10])
   for(const market of markets){
    const [tx,ty,tz]=project(market)
    if(tz<=.08||market===markets[active])continue
    ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo((sx+tx)/2,(sy+ty)/2-110,tx,ty);ctx.stroke()
   }
  }
  const occupied=[], gap=48/planet.clientWidth
  function place(el,phi,lambda){
   const t=(lambda-lon)*rad,u=phi*rad,z=cos(u)*cos(t)
   const px=cos(u)*sin(t),py=sin(u)*d-z*c
   el.hidden=sin(u)*c+z*d<.12||occupied.some(([x,y])=>Math.hypot(px-x,py-y)<gap*2)
   if(el.hidden)return
   occupied.push([px,py])
   el.style.left=(50+49*cos(u)*sin(t))+'%';el.style.top=(50-49*(sin(u)*d-z*c))+'%'
  }

  if(custom)place(locator,...custom);else locator.hidden=true
  markets.forEach((m,i)=>place(pins[i],m[1],m[2]))
  for(const [button,row] of more)place(button,row[2],row[3])
  if(playing||goal)schedule()
 }
 function spin(on){playing=on;planet.title=on?'Click to pause rotation':'Click to resume rotation';if(on)goal=null;schedule()}
 function focusAt(phi,lambda){spin(false);goal=[lon+((lambda-lon)%360+540)%360-180,phi];schedule()}
 const sell=[...document.querySelectorAll('.sell button')]
 function press(i){sell.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))}
 function pick(i,move=true){
  $('.sample').href='#research';$('.sample .foot b').textContent='See the research ↗';$('.sample small').textContent='Account spotlight';$('.sample .tag').textContent='Source linked'
  active=i;press(i);const [code,phi,lambda,name,place,note]=markets[i]
  if(move){custom=null;focusAt(phi,lambda)}

  $('.sample h3').textContent=name;$('.sample p').textContent=note;$('.sample .foot span').textContent=place
  $('.sample').onclick=()=>{$('#sort').selectedIndex=0;collection(i)}
 }


 // One choice sets the example, the service demo, the company list, the project and the form.
 function choose(i){pick(i);collection(i);document.dispatchEvent(new CustomEvent('serviceChoice',{detail:i}))}
 sell.forEach((b,i)=>b.onclick=()=>choose(i))
 const countries=earthData.countries
 const codes='PK CA BR ZA IN AE SG JP NZ MX AR NG DE FR ES ID KE SA PH TR KR EG'.split(' ')
 const more=codes.map(code=>countries.find(r=>r[1]===code)).filter(Boolean).map(row=>{
  const b=document.createElement('button')
  b.className='pin extra';b.textContent=row[1];b.title=row[0];b.setAttribute('aria-label','Locate '+row[0]);b.onclick=()=>chooseCountry(row);planet.append(b)
  return [b,row]
 })
 function chooseCountry([name,code,phi,lambda]){
  const i=['GB','AU','US'].indexOf(code)
  if(i>=0)choose(i)
  else{
   press(-1);custom=[phi,lambda];locator.textContent=code;focusAt(phi,lambda)
   $('.sample small').textContent='Market enquiry';$('.sample .tag').textContent='Custom brief'
   $('.sample h3').textContent=name;$('.sample p').textContent='Tell Rashid which companies to look for. Research availability will be confirmed by email.'
   $('.sample .foot span').textContent=code;$('.sample .foot b').textContent='Start a brief ↗'
   $('.sample').href='#brief'
   $('.sample').onclick=()=>document.dispatchEvent(new CustomEvent('countryBrief',{detail:name}))
  }
 }
planet.onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY,lon,lat,playing];planet.setPointerCapture(e.pointerId);goal=null;spin(false)}
 planet.onpointermove=e=>{if(!drag)return;lon=drag[2]-(e.clientX-drag[0])*140/planet.clientWidth;lat=Math.max(-85,Math.min(85,drag[3]+(e.clientY-drag[1])*.25));schedule()}
 planet.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5)spin(!drag[4]);drag=null}
 planet.onkeydown=e=>{
  if(e.target!==planet)return
  if(['Enter',' '].includes(e.key)){e.preventDefault();spin(!playing)}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();focusAt(lat,lon+(e.key==='ArrowLeft'?-35:35))}
 }
 planet.onlostpointercapture=()=>drag=null
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(planet)
 document.addEventListener('visibilitychange',schedule);motion.onchange=()=>spin(!motion.matches)
 new ResizeObserver(schedule).observe(planet);pick(0,false);spin(playing)
})()
