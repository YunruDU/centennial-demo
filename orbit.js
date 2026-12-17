let observatoryState={group:2,unit:-1}
function observatory(focusChapter){
 const room=$('#chapter2'),state=observatoryState,mode=matchMedia('(max-width:820px)'),order=[2,1,0]
 const words=['Mathematics & Physical Sciences','Life Sciences','Humanities & Social Sciences']
 const title=i=>t(...tags[fields[i]]),num=i=>pad(order.indexOf(i)+1)
 const total=i=>institutes[i].length
 const line=t('三大學組','Research divisions')
 const symbols=[
  '<ellipse cx="16" cy="16" rx="14" ry="5"/><ellipse transform="rotate(60 16 16)" cx="16" cy="16" rx="14" ry="5"/><ellipse transform="rotate(-60 16 16)" cx="16" cy="16" rx="14" ry="5"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/>',
  '<g transform="rotate(28 16 16)"><path d="M9 2C9 15 23 17 23 30M23 2C23 15 9 17 9 30M9 4H23M11 9H21M11 23H21M9 28H23"/></g>',
  '<path d="M16 9Q10 5 3 6V25Q10 24 16 28Q22 24 29 25V6Q22 5 16 9V28M6 11L12 12M6 15L12 16M20 12L26 11M20 16L26 15"/>'
 ]
 room.innerHTML=`<div class="arcLayer" aria-hidden="true"><canvas></canvas></div>
 <div class="oScene"><div class="oDirectory">
 <div class="divisionPicker" role="group" aria-label="${t('選擇學組','Choose a division')}">
 ${order.map(i=>`<button type="button" data-gr="${i}" aria-pressed="false"><svg viewBox="0 0 32 32" aria-hidden="true">${symbols[i]}</svg><span>${title(i)}</span></button>`).join('')}
 </div>
 <div class="oTitle" aria-live="polite"></div>
 <div class="oUnits"></div></div>
 <div class="oRight"><div class="armillary">
 <svg viewBox="-300 -300 600 600" aria-hidden="true" class="astrolabe"><defs><path id="circLabel" d="M-263 0 A263 263 0 1 1 263 0 A263 263 0 1 1 -263 0"/></defs>
 <circle r="238"/><circle r="250" stroke-dasharray=".8 4.436" stroke-width="6"/><circle r="249" stroke-dasharray="1.1 42.36" stroke-width="13"/><circle r="288" stroke-dasharray="1 6"/>
 <text><textPath href="#circLabel" textLength="1650">ACADEMIA SINICA　 ✦　 1928 — 2028　 ✦　 CENTENNIAL　 ✦　 ACADEMIA SINICA　 ✦　 1928 — 2028　 ✦　 CENTENNIAL　 ✦　 </textPath></text></svg>
 <div class="specModels">${fields.map((_,i)=>sculptureBox(i+1)).join('')}</div></div>
 <article class="oProfile" hidden tabindex="-1"></article></div></div>
`
 const q=s=>room.querySelector(s),models=[...room.querySelectorAll('.model')],profile=q('.oProfile'),directory=q('.oUnits'),label=q('.oTitle')
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const relative=d=>order[(order.indexOf(state.group)+3+d)%3]
 const slides=['#68caff','#71dfc2','#efb66c']
 let visible=false,anim=0,clock=0,stamp=0,burst=0,px=0,py=0,down=null
 function jump(){const y=scrollY+room.getBoundingClientRect().top-$('header').offsetHeight;scrollTo({top:y,behavior:'instant'})}
 function close(returnFocus=false){
  if(returnFocus)q('[aria-expanded=true]')?.focus({preventScroll:true})
  state.unit=-1;profile.hidden=true;profile.replaceChildren();room.classList.remove('studying')
  directory.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded','false'))
 }
 function showUnit(i,shouldFocus=true){
  const list=institutes[state.group];i=(i+list.length)%list.length
  const [z,url,e,enurl,desc,summary]=list[i],entry=divisionProfiles[z]
  state.unit=i
  profile.innerHTML=`<div class="oTop"><small>${pad(i+1)}　/　${list.length}</small><button data-close aria-label="${t('返回學組','Back to division')}">×</button></div>
  <div class="oBody" tabindex="0"><h3>${t(z,e)}</h3><div class="oSubtitle">${t(e,z)}</div>
  <p>${esc(entry[en?1:0])}</p>
  <small class="sourceNote">${t('簡介及電話取自 90 週年院慶資料，現況請見所網。','Profile and phone from the 90th anniversary archive. Check the institute website for updates.')}</small></div>
  <div class="oFoot">${ext(t(url,enurl),t('前往單位官網','Visit website')+'　↗')}<span>${esc(entry[2])}</span></div>
  <div class="oPaging"><button data-op="-1">←　${t('上一所','Previous')}</button><button data-op="1">${t('下一所','Next')}　→</button></div>`
  profile.hidden=false;room.classList.add('studying')
  directory.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-expanded',i===n))
  if(!paused)profile.animate([{opacity:.2,transform:'translateX(34px)'},{opacity:1,transform:'none'}],{duration:410,easing:'ease-out'})
  if(shouldFocus){profile.focus({preventScroll:true});if(mode.matches)jump()}
 }
 function change(i,first=false){
  const saved=first?state.unit:-1
  close();state.group=i;room.dataset.group=fields[i];room.style.setProperty('--brass',slides[i])
  label.innerHTML=`<h2>${title(i)}</h2><div>${t(words[i],tags[fields[i]][0])}</div>`
  directory.innerHTML=institutes[i].map(([z,u,e],n)=>`<button data-unit="${n}" aria-expanded="false"><small>${pad(n+1)}</small><span>${t(z,e)}</span><i>↗</i></button>`).join('')
  models.forEach((m,n)=>{m.hidden=n!==i;m.style.display=n===i?'block':'none'})
  room.querySelectorAll('[data-gr]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.gr)===i))

  if(!paused){
   label.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:550})
   directory.querySelectorAll('button').forEach((b,n)=>b.animate([{opacity:0,transform:'translateX(-15px)'},{opacity:1,transform:'none'}],{delay:n*27,duration:440,fill:'backwards'}))
   q('.armillary').animate([{opacity:0,transform:'scale(.54) rotate(-26deg)'},{opacity:1,transform:'none'}],{duration:950,easing:'cubic-bezier(.16,.8,.26,1)'})
  }
  burst=1;paint();if(saved>=0)showUnit(saved,false)
 }
 room.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.hasAttribute('data-gr')){
   if(state.group!==+b.dataset.gr||state.unit>=0)change(+b.dataset.gr)
   if(room.getBoundingClientRect().top<$('header').offsetHeight-2)jump()
  }
  else if(b.hasAttribute('data-unit')){if(state.unit===+b.dataset.unit)close(true);else showUnit(+b.dataset.unit)}
  else if(b.hasAttribute('data-close'))close(true)
  else if(b.hasAttribute('data-op'))showUnit(state.unit+Number(b.dataset.op))
 }
 room.onkeydown=e=>{if(e.key==='Escape'&&state.unit>=0){close(true);return}if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const delta=e.key==='ArrowLeft'?-1:1;if(e.target.closest('.divisionPicker')){change(relative(delta));q('[data-gr="'+state.group+'"]').focus({preventScroll:true});jump()}else if(state.unit>=0)showUnit(state.unit+delta);else change(relative(delta))}
 room.ontouchstart=e=>{down=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null}
 room.ontouchend=e=>{if(!down)return;let dx=e.changedTouches[0].clientX-down[0],dy=e.changedTouches[0].clientY-down[1];down=null;if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.6)return;let d=dx<0?1:-1;if(state.unit<0)change(relative(d));else showUnit(state.unit+d)}
 room.onpointermove=e=>{if(paused||mode.matches)return;let r=room.getBoundingClientRect();px=(e.clientX/r.width-.5)*.5;py=((e.clientY-r.top)/r.height-.5)*.5}
 const cv=q('canvas'),ctx=cv.getContext('2d'),tau=Math.PI*2
 let W=0,H=0,X=0,Y=0,R=0
 function measure(){
  const box=room.getBoundingClientRect(),orb=q('.armillary').getBoundingClientRect(),ratio=Math.min(1.5,devicePixelRatio)
  W=box.width;H=box.height;cv.width=W*ratio;cv.height=H*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
  X=orb.x+orb.width/2-box.x;Y=orb.y+orb.height/2-box.y;R=q('.armillary').offsetWidth/2;paint()
 }
 function paint(){
  if(!W)return
  ctx.clearRect(0,0,W,H)
  const i=state.group,s=clock*(i===2?.42:.65),ink=slides[i],k=paused?0:burst
  ctx.save();ctx.translate(X,Y)
  ctx.strokeStyle=ink;ctx.fillStyle=ink
  for(let b=0;b<44;b++){
   const a=b/43;ctx.beginPath()
   for(let j=0;j<=210;j++){
    let u=j*tau/210,phase=u*(i+2)+s+a*2.8,rr=R*(.59+a*.62+.125*Math.sin(phase)+.07*Math.cos(3*u-s+a)+.3*k)
    let x=rr*Math.cos(u)*(1.32+.2*Math.cos(a*4+s)),y=rr*Math.sin(u)*(.72+.22*Math.sin(phase+s*.32))
    ctx.lineTo(x+px*y,y+(.2+py)*x)
   }
   ctx.closePath();ctx.globalAlpha=.07+.21*Math.pow(Math.sin(3*a+s),4);ctx.lineWidth=b%10===0?1.1:.6;ctx.stroke()
  }
  for(let n=0;n<680;n++){
   const f=(n*.6180339)%1,a=n*2.4+s*(.1+.35*f),r=R*(.47+f*1.23+.25*Math.sin(a*3-s+f*11)+k*.38),x=r*Math.cos(a),y=r*Math.sin(a)*.79
   ctx.globalAlpha=(.52+.48*Math.sin(n*22+clock*1.6))*(1-f*.57);ctx.beginPath();ctx.arc(x+px*y,y+(.2+py)*x,n%21===0?1.7:.75,0,tau);ctx.fill()
  }
  ctx.restore()
 }
 function run(ms){if(!visible)return;anim=requestAnimationFrame(run);if(paused||ms-stamp<33)return;clock+=Math.min(.05,(ms-stamp)/1000);stamp=ms;burst*=.9;paint()}
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(anim);if(visible){measure();anim=requestAnimationFrame(run)}},{rootMargin:'120px'})
 const ro=new ResizeObserver(measure);ro.observe(room);io.observe(room)
 change(state.group,true)
 cleanup.push(()=>{io.disconnect();ro.disconnect();cancelAnimationFrame(anim)})
 if(focusChapter){jump();const f=requestAnimationFrame(jump);cleanup.push(()=>cancelAnimationFrame(f))}
}
