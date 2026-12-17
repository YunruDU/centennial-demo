let programmeState={year:'',stopped:false},campusIndex=0
function centenaryEvents(reset){
 if(reset)programmeState={year:'',stopped:paused}
 const S=programmeState,events=db.events,chosen=['e09','e07','e04'].map(id=>events.find(x=>x.id===id)).filter(Boolean),kinds=['','seminar','exhibition','celebration']
 const pictures={e01:'ink/cover.png',e02:'ring.webp',e08:'assets/img/photos/campus-lawn.jpg',e04:'s7.webp',e05:'assets/img/photos/campus-aerial.jpg'}
 const namesake=t('百年院慶系列活動','Centennial events')
 const photo=x=>pathOf(pictures[x.id]||x.image)
 const globe=`<svg viewBox="-180 -115 360 230" aria-hidden="true"><g transform="rotate(-23)" stroke="#9adffd" stroke-width=".65" fill="none">
 ${Array.from({length:14},(_,j)=>`<ellipse rx="${8+j*8}" ry="116" opacity=".56"/>`).join('')}
 ${Array.from({length:15},(_,j)=>`<ellipse cy="${(j-7)*15}" rx="${Math.sqrt(116**2-((j-7)*15)**2)}" ry="7" opacity=".48"/>`).join('')}
 ${[0,35,70].map((n,j)=>`<g transform="rotate(${n})"><ellipse rx="165" ry="42" stroke="#ffdda5"/><circle r="3.5" fill="#ffe4a0" stroke="none" class="traveller" style="animation-delay:-${j*3}s"/></g>`).join('')}</g></svg>`
 main.innerHTML=`<section class="playbill"><div class="eventHead"><div><h1>${namesake}</h1><small>${t('規劃示例，場次以正式公告為準','Programme preview · Details subject to confirmation')}</small></div><button class="toProgramme">${t('全部場次','All events')}　↓</button></div>
 <div class="headlineList">${chosen.map((x,j)=>`<button class="headline" data-id="${x.id}">
 <span class="posterArt" aria-hidden="true">${j===0?'<em>100</em><canvas></canvas>':j===1?'<img src="'+photo(x)+'" alt="">':globe}</span>
 <span class="serial">0${j+1}</span>
 <span class="eventName"><span>${t(...tags[x.tag])}　 /　${v(x.time)}</span><strong>${v(x.title)}</strong></span>
 <span class="eventOpen">${t('活動詳情','Details')} <i>↗</i></span></button>`).join('')}</div></section>
 <section class="programme"><div class="programHead"><h2>${t('活動日程','Programme')}</h2><input type="search" placeholder="${t('搜尋活動、時間或地點','Search events, dates or venues')}" aria-label="${t('活動搜尋','Search events')}"></div>
 <div class="billTools"><div>${kinds.map(k=>`<button data-genre="${k}">${k?t(...tags[k]):t('全部','All')}</button>`).join('')}</div>
 <select aria-label="${t('活動年份','Event year')}"><option value="">${t('所有年份','All years')}</option>${[...new Set(events.flatMap(x=>v(x.time).match(/20\d\d/g)||[]))].sort().map(y=>'<option>'+y+'</option>').join('')}</select></div>
 <div class="lineup" aria-live="polite"></div></section>`
 const stage=$('.playbill'),cv=$('.headline canvas'),g=cv.getContext('2d'),input=$('.programHead input'),yearsMenu=$('.billTools select')
 let shown=false,elapsed=0,last=0,raf=0
 function paint(){
  const w=cv.width,h=cv.height,time=elapsed/1450
  if(!w||!h)return
  g.clearRect(0,0,w,h)
  const ink=g.createLinearGradient(0,0,w,0)
  ink.addColorStop(0,'#ff957100');ink.addColorStop(.34,'#d1685960');ink.addColorStop(.66,'#fff2b6');ink.addColorStop(1,'#ff915b')
  g.strokeStyle=ink
  for(let j=0;j<58;j++){
   let n=j/57;g.beginPath()
   for(let k=0;k<=155;k++){
    const u=k/155,y=.71+.19*Math.cos(7*u+2*n+.42*time)+.135*Math.sin(8*u+3*n-time*.52)+.16*(n-.5)
    g.lineTo(u*w,h*y)
   }
   g.globalAlpha=.26+.39*Math.pow(Math.cos(n*6+time),4);g.lineWidth=(j%11? .001:.0022)*h;g.stroke()
  }
  g.fillStyle='#ffdfa0'
  for(let j=1;j<125;j++){
   const r=(j*.618)%1,a=j*3.17+time*.1,x=.754+.32*r*Math.cos(a),y=.48+.54*r*Math.sin(a)
   g.globalAlpha=.5+.43*Math.sin(j+time*2);g.beginPath();g.arc(w*x,h*y,(j%7===0?2.2:1.1)*w/1650,0,7);g.fill()
  }
 }
 function size(){cv.width=Math.min(2100,cv.clientWidth*1.5);cv.height=Math.round(cv.width*cv.clientHeight/cv.clientWidth);paint()}
 function tick(ms){if(!shown)return;raf=requestAnimationFrame(tick);if(S.stopped||dlg.open||document.hidden){last=ms;return}if(ms-last<33)return;elapsed+=Math.min(60,ms-last);last=ms;paint()}
 const io=new IntersectionObserver(([e])=>{shown=e.isIntersecting;cancelAnimationFrame(raf);if(shown)raf=requestAnimationFrame(tick)})
 io.observe(stage);const ro=new ResizeObserver(size);ro.observe(cv)
 const onMotion=()=>{S.stopped=paused;stage.classList.toggle("noMovement",paused)};addEventListener('motionChange',onMotion)
 cleanup.push(()=>{io.disconnect();ro.disconnect();cancelAnimationFrame(raf);removeEventListener('motionChange',onMotion)})
 onMotion()
 $('.toProgramme').onclick=()=>$('.programme').scrollIntoView({behavior:paused?'instant':'smooth'})
 input.value=term;yearsMenu.value=S.year
 function list(){
  const found=events.filter(x=>(!filter||filter===x.tag)&&(!S.year||v(x.time).includes(S.year))&&matches(x,term))
  $('.lineup').innerHTML=found.map(x=>`<button class="showRow" data-id="${x.id}"><time>${v(x.time)}</time><div class="concertPic">${x.id==='e09'?'100':`<img alt="" loading="lazy" src="${photo(x)}">`}</div><span><small>${t(...tags[x.tag])}　 ·　${v(x.extra)}</small><strong>${v(x.title)}</strong></span><i>↗</i></button>`).join('')||empty()
  main.querySelectorAll('[data-genre]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.genre===filter)))
 }
 input.oninput=()=>{term=input.value;list()};yearsMenu.onchange=()=>{S.year=yearsMenu.value;list()}
 main.querySelectorAll('[data-genre]').forEach(b=>b.onclick=()=>{filter=b.dataset.genre;list()})
 list()
}
function campusWalk(reset){
 const records=db.campus,last=records.length-1
 let current=-1,spacing=1,frameId=0
 const title=x=>v(x.title),when=x=>v(x.time),image=x=>pathOf(x.image)
 main.innerHTML=`<div class="valleyWalk"><section class="valley">
 <div class="aerial" aria-hidden="true"><img src="${pathOf(campus)}" alt=""></div>
 <div class="mapLines" aria-hidden="true"><svg viewBox="0 0 1000 600" preserveAspectRatio="none">${Array.from({length:36},(_,j)=>`<path d="M-10 ${j*4+342} C 265 ${355+j*10} 203 ${700-j*2} 500 ${540+j*4} S 770 ${250+j*9} 1050 ${390+j*6}"/>`).join('')}</svg></div>
 <div class="valleyCaption"><h1>${label('campus')}　 /　 NANGANG</h1><div class="epoch"></div></div>
 <div class="prints">${records.map((x,n)=>`<button class="printFrame" data-id="${x.id}" aria-label="${when(x)}　${title(x)}"><img src="${image(x)}" alt=""><small>AS　/　${pad(n+1)}　　 ${when(x)}</small></button>`).join('')}</div>
 <div class="ridge"><div class="ridgeIntro"><span>${t('向下滑動，走過南港院區','Scroll through Nangang')}</span><button id="jumpView">${t('對照今昔','Compare eras')}　↓</button></div><div class="ridgeYears">${records.map((x,n)=>`<button data-era="${n}">${when(x)}</button>`).join('')}</div></div></section></div>
 <section class="compareValley"><div class="thenNow"><div class="ridgeIntro"><h2>${t('同一座山谷，兩個年代','One valley, two eras')}</h2><button id="goFirst">${t('回到起點','Start again')} ↑</button></div><p>${t('左右拖曳分界線，對照 1961 年和今日從不同角度拍攝的南港院區。','Drag the divider to compare two different perspectives on Nangang, in 1961 and today.')}</p><div class="views"><img src="${pathOf(campus)}" alt="${t('南港院區空拍','Nangang today')}"><img src="${image(records[2])}" alt="${t('1961 年院區','Nangang in 1961')}"><b>1961</b><b>${t('今日','Today')}</b><i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${t('調整兩張照片的顯示比例','Compare images')}"></div></div></section>`
 const hall=$('.valley'),wrap=$('.valleyWalk'),prints=[...main.querySelectorAll('.printFrame')],stops=[...main.querySelectorAll('[data-era]')]
 function size(){spacing=Math.max(420,Math.round(hall.offsetHeight*.93));wrap.style.height=hall.offsetHeight+spacing*(last+.56)+'px'}
 function paint(){
  frameId=0
  let x=Math.min(last,Math.max(0,scrollY/spacing)),index=Math.round(x)
  hall.style.setProperty('--through',x/last)
  prints.forEach((el,j)=>{
   let d=j-x,u=Math.min(1,Math.abs(d)),active=j===index
   el.style.opacity=paused?+active:Math.max(0,1-u**2*1.9)
   el.style.transform=paused?'none':`translate3d(${d*63}%,${u*4}%,0) rotate(${d*11+(j%2?2:-2)}deg) scale(${1-.32*u})`
   el.inert=!active;el.style.visibility=u>.82?'hidden':'visible'
  })
  if(current===index)return
  current=campusIndex=index
  const x1=records[index]
  stops.forEach((b,j)=>b.setAttribute('aria-current',j===index?'step':'false'))
  $('.epoch').innerHTML=`<div>${when(x1)}</div><h2>${title(x1)}</h2><p>${v(x1.body)}</p><button data-id="${x1.id}">${t('放大史料','View photograph')}　＋</button>`
  if(!paused)$('.epoch').animate([{opacity:.1,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:530})
 }
 function scroll(){if(!frameId)frameId=requestAnimationFrame(paint)}
 function go(n){scrollTo({top:spacing*Math.min(last,Math.max(0,n)),behavior:paused?'instant':'smooth'})}
 function resize(){let part=scrollY/spacing;size();if(part<=last+.55)scrollTo({top:part*spacing,behavior:'instant'});paint()}
 function key(e){if(dlg.open||e.target.matches('input')||!['ArrowLeft','ArrowRight'].includes(e.key)||hall.getBoundingClientRect().top<0)return;e.preventDefault();go(current+(e.key==='ArrowLeft'?-1:1))}
 stops.forEach((b,n)=>b.onclick=()=>go(n))
 $('#jumpView').onclick=()=>$('.compareValley').scrollIntoView({behavior:paused?'instant':'smooth'})
 $('#goFirst').onclick=()=>go(0)
 $('.views input').oninput=e=>$('.thenNow').style.setProperty('--pos',e.target.value+'%')
 size();if(!reset&&scrollY<spacing*last)scrollTo({top:campusIndex*spacing,behavior:'instant'});paint()
 addEventListener('scroll',scroll,{passive:true});addEventListener('resize',resize);addEventListener('keydown',key)
 cleanup.push(()=>{cancelAnimationFrame(frameId);removeEventListener('scroll',scroll);removeEventListener('resize',resize);removeEventListener('keydown',key)})
}
