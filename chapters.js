let programmeState={year:'',stopped:false},campusIndex=0
function centenaryEvents(reset){
 if(reset)programmeState={year:'',stopped:paused}
 const S=programmeState,events=db.events,chosen=['e09','e07','e04'].map(id=>events.find(x=>x.id===id)).filter(Boolean),kinds=['','seminar','exhibition','celebration']
 const pictures={e01:'ink/cover.webp',e02:'ring.webp',e08:'assets/img/photos/campus-lawn.jpg',e04:'s7.webp',e05:'assets/img/photos/campus-aerial.jpg'}
 const namesake=t('百年院慶系列活動','Centennial events')
 const photo=x=>pathOf(pictures[x.id]||x.image)
 const globe=`<svg viewBox="-180 -115 360 230" aria-hidden="true"><g transform="rotate(-23)" stroke="#9adffd" stroke-width=".65" fill="none">
 ${Array.from({length:14},(_,j)=>`<ellipse rx="${8+j*8}" ry="116" opacity=".56"/>`).join('')}
 ${Array.from({length:15},(_,j)=>`<ellipse cy="${(j-7)*15}" rx="${Math.sqrt(116**2-((j-7)*15)**2)}" ry="7" opacity=".48"/>`).join('')}
 ${[0,35,70].map((n,j)=>`<g transform="rotate(${n})"><ellipse rx="165" ry="42" stroke="#ffdda5"/><circle r="3.5" fill="#ffe4a0" stroke="none" class="traveller" style="animation-delay:-${j*3}s"/></g>`).join('')}</g></svg>`
 main.innerHTML=eventStage(chosen,namesake,globe,photo)+`
 <section class="programme"><div class="programHead"><h2>${t('活動日程','Programme')}</h2><input type="search" placeholder="${t('搜尋活動、時間或地點','Search events, dates or venues')}" aria-label="${t('活動搜尋','Search events')}"></div>
 <div class="billTools"><div>${kinds.map(k=>`<button data-genre="${k}">${k?t(...tags[k]):t('全部','All')}</button>`).join('')}</div>
 <select aria-label="${t('活動年份','Event year')}"><option value="">${t('所有年份','All years')}</option>${[...new Set(events.flatMap(x=>v(x.time).match(/20\d\d/g)||[]))].sort().map(y=>'<option>'+y+'</option>').join('')}</select></div>
 <div class="lineup" aria-live="polite"></div></section>`
 const input=$('.programHead input'),yearsMenu=$('.billTools select')
 windStage(chosen,S)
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
function campusMap(reset){
 const records=db.campus,last=records.length-1,image=x=>pathOf(x.image)
 const captions=[['舊院門','Old entrance'],['會議室','Meeting hall'],['傅斯年圖書館','Fu Ssu-nien Library'],['臺灣考古館','Archaeology Building'],['物理研究所','Physics'],['歷史文物陳列館','Museum of the IHP']]
 const yearsShort=['1950s','1955','1961','1968','1970–80s',t('今日','Today')]
 main.innerHTML=`<div class="valleyWalk"><section class="siteValley">
 <div class="siteIntro"><button class="backStory">←　${t("回到百年故事","Return to story")}</button><h1>${label('campus')} <i></i> NANGANG</h1><div class="siteEra"></div></div>
 <div class="siteModel">
 <div class="siteStage"><canvas role="img" aria-label="${t('南港院區立體變遷示意，可使用下方按鈕旋轉','Illustrative 3D campus model. Rotate using the buttons below.')}"></canvas>
 <img class="realShot" alt="" hidden><button class="sitePin"></button><button class="seeSource" aria-pressed="false"></button></div>
 <div class="siteTools"><button data-lens="-1" aria-label="${t('拉遠','Zoom out')}">−</button><button data-lens="1" aria-label="${t('拉近','Zoom in')}">＋</button><button data-view="-1" aria-label="${t('向左轉','Rotate left')}">↶</button><button data-view="0">${t('重設視角','Reset view')}</button><button data-view="1" aria-label="${t('向右轉','Rotate right')}">↷</button><button class="highView" aria-pressed="false">${t('俯視','Overhead')}</button></div>
 <small>${t('地圖定位・早期建物與部分年代為推估','Mapped footprints · Early buildings and phasing approximate')}</small></div>
 <div class="siteRail"><div><button id="walkAuto"></button><button id="jumpView">${t('對照今昔','Compare eras')}　↓</button></div>
 <div class="ridgeYears">${records.map((x,n)=>`<button data-era="${n}" aria-label="${v(x.time)} ${v(x.title)}">${yearsShort[n]}</button>`).join('')}</div></div></section></div>
 <section class="compareValley"><p class="geoCredit">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Mapzen Terrain Tiles　/　<a href="https://yunrudu.github.io/openhouse-demo/3D%E5%9C%B0%E5%9C%96/index.html">${t('院區地圖底本','Map reference')}</a>　/　<a href="https://95th.ihp.sinica.edu.tw/ihp95th/buildings">${t('史語所建築地景','IHP building history')}</a></p><div class="thenNow"><div class="ridgeIntro"><h2>${t('同一座山谷，兩個年代','One valley, two eras')}</h2><button id="goFirst">${t('回到起點','Start again')} ↑</button></div><p>${t('左右拖曳分界線，對照 1961 年和今日從不同角度拍攝的南港院區。','Drag the divider to compare two different perspectives on Nangang, in 1961 and today.')}</p><div class="views"><img src="${pathOf(campus)}" alt="${t('南港院區空拍','Nangang today')}"><img src="${image(records[2])}" alt="${t('1961 年院區','Nangang in 1961')}"><b>1961</b><b>${t('今日','Today')}</b><i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${t('調整兩張照片的顯示比例','Compare images')}"></div></div></section>`
 const stage=$('.siteStage'),pin=$('.sitePin'),hall=$('.siteValley'),wrap=$('.valleyWalk'),stops=[...main.querySelectorAll('[data-era]')]
 const cv=stage.querySelector('canvas'),auto=$('#walkAuto')
 let current=-1,spacing=1,frame=0,yaw=0,tilt=0,above=false,held=null,timer=0,phase=0,live=true,lastDraw=-1
 let engine,zoom=1
 let loading=requestAnimationFrame(()=>requestAnimationFrame(async()=>{
  if(!live)return
  try{await Promise.all(["scene-bundle.js","ground.js","terrain.js"].map(loadSiteScript));if(!live)return;engine=valleyEngine(cv,()=>{if(live)draw()});cv.style.background='';pin.style.display='';draw()}
  catch(err){if(live){console.warn(err);$('.siteTools').hidden=true}}
 }))
 function size(){spacing=Math.max(480,Math.round(innerHeight*.95));hall.style.top='calc(var(--bar) - '+Math.max(0,hall.offsetHeight+wrap.getBoundingClientRect().top+scrollY-innerHeight)+'px)';wrap.style.height=hall.offsetHeight+spacing*(last+.45)+'px'}
 function draw(){
  const scale=Math.min(2,devicePixelRatio,1500/Math.max(1,stage.clientWidth))
  const w=Math.round(stage.clientWidth*scale),h=Math.round(stage.clientHeight*scale)
  if(!w||!h)return
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const a=.33-.037*phase+yaw,e=above?1.34:Math.min(.99,Math.max(.25,.355+tilt+.061*phase))
  if(!engine){cv.style.background='url("frames/'+Math.round(phase)+'.jpg") center/cover';pin.style.display='none';return}
  const [px,py]=engine.draw(w,h,phase,a,e,zoom)
  pin.hidden=px<5||px>95||py<8||py>98;pin.style.left=Math.min(81,Math.max(19,px))+'%';pin.style.top=Math.max(23,py)+'%'
 }
 const shot=$('.realShot'),sr=$('.seeSource')
 function swap(on){
  shot.hidden=!on;sr.setAttribute('aria-pressed',String(on))
  sr.textContent=on?t('回到模型','3D model'):t('看實景','Photo')
  if(on)stop()
 }
 sr.onclick=()=>swap(shot.hidden)
 function paint(){
  frame=0
  const p=Math.min(last,Math.max(0,scrollY/spacing)),index=Math.round(p)
  hall.style.setProperty('--through',p/last)
  phase=paused?index:p
  if(lastDraw!==phase){draw();lastDraw=phase}
  if(current===index)return
  current=campusIndex=index
  const x=records[index]
  shot.src=image(x);shot.alt=v(x.alt);swap(false)
  pin.dataset.id=x.id;pin.textContent=t(...captions[index])+'　＋'
  stops.forEach((b,i)=>b.setAttribute('aria-current',i===index?'step':'false'))
  $('.siteEra').innerHTML=`<div class="siteDate">${yearsShort[index]}</div><h2>${v(x.title)}</h2><p>${v(x.body)}</p><button data-id="${x.id}" class="siteArchive"><img src="${image(x)}" alt="${v(x.alt)}"><span><small>FIG.　${pad(index+1)}</small>${t('查看史料','View archive')}　↗</span></button>`
  if(!paused)$('.siteEra').animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:430})
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 function go(n){scrollTo({top:spacing*Math.min(last,Math.max(0,n)),behavior:paused?'instant':'smooth'})}
 function stop(){cancelAnimationFrame(timer);timer=0;auto.textContent=t('▷　播放變遷','▷　Play timeline')}
 function resize(){let part=scrollY/spacing;size();lastDraw=-1;if(part<=last+.43)scrollTo({top:part*spacing,behavior:'instant'});paint()}
 function key(e){if(dlg.open||e.target.matches('input,select')||hall.getBoundingClientRect().top<0)return
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stop();go(current+(e.key==='ArrowLeft'?-1:1))}
  else if(['PageDown','PageUp','Home','End','ArrowUp','ArrowDown',' '].includes(e.key))stop()
 }
 main.querySelectorAll('[data-lens]').forEach(b=>b.onclick=()=>{stop();swap(false);zoom=Math.max(.65,Math.min(2,zoom*Math.pow(1.2,Number(b.dataset.lens))));draw()})
 function setView(v){swap(false);above=v;$('.highView').setAttribute('aria-pressed',String(v));draw()}
 main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{let d=Number(b.dataset.view);stop();swap(false);if(!d){zoom=1;yaw=tilt=0;setView(false)}else{yaw+=d*Math.PI/8;draw()}})
 $('.highView').onclick=()=>{stop();setView(!above)}
 cv.onpointerdown=e=>{stop();held=[e.clientX,e.clientY,yaw,tilt];cv.setPointerCapture(e.pointerId)}
 cv.onpointermove=e=>{if(held){yaw=held[2]+(e.clientX-held[0])*5/stage.clientWidth;tilt=Math.min(.38,Math.max(-.2,held[3]+(e.clientY-held[1])/stage.clientHeight));lastDraw=-1;schedule()}}
 cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=()=>held=null
 stops.forEach((b,i)=>b.onclick=()=>{stop();go(i)})
 $('#jumpView').onclick=()=>{stop();$('.compareValley').scrollIntoView({behavior:paused?'instant':'smooth'})}
 $('#goFirst').onclick=()=>go(0)
 $('.views input').oninput=e=>$('.compareValley .thenNow').style.setProperty('--pos',e.target.value+'%')
 auto.onclick=()=>{
  if(timer)return stop()
  swap(false);let start=current===last?0:phase,origin=performance.now()
  auto.textContent=t('Ⅱ　暫停','Ⅱ　Pause')
  function advance(now){
   if(document.hidden||dlg.open||!live)return stop()
   const tick=(now-origin)/6000
   let next=Math.min(last,start+(paused?Math.floor(tick):tick))
   scrollTo({top:next*spacing,behavior:'instant'})
   if(next>=last)return stop()
   timer=requestAnimationFrame(advance)
  }
  timer=requestAnimationFrame(advance)
 }
 const interact=e=>{if(!auto.contains(e.target))stop()}
 function motion(){stop();lastDraw=-1;schedule()}
 $(".backStory").onclick=()=>{unmount();campusWalk(false);$(".toMap").focus({preventScroll:true})};size();if(scrollY<spacing*last)scrollTo({top:campusIndex*spacing,behavior:'instant'});paint();stop()
 const ro=new ResizeObserver(()=>{if(live){size();draw()}});ro.observe(stage);ro.observe(hall)
 for(const [name,fn] of [['scroll',schedule],['resize',resize],['keydown',key],['wheel',stop],['pointerdown',interact],['motionChange',motion],['visibilitychange',stop]]){
  const target=name==='visibilitychange'?document:window
  target.addEventListener(name,fn);cleanup.push(()=>target.removeEventListener(name,fn))
 }
 cleanup.push(()=>{live=false;engine?.dispose();stop();ro.disconnect();cancelAnimationFrame(frame)})
}
function sitePrint(x,back){
 const i=db.campus.findIndex(r=>x.id===r.id)
 const notes=[
 ['舊院門的位置，可用今天傅斯年圖書館的草坪、歷史文物陳列館和經濟所、民族所之間的空間來辨認。','The early gate stood near today’s library lawn, museum and the institutes of Economics and Ethnology.'],
 ['照片記錄早期交通車。模型中這座會議室的位置，約在今日歷史文物陳列館前半部。','The photograph shows an early shuttle. The meeting hall stood roughly where the front half of the museum now stands.'],
 ['照片從遠處拍下南港山谷。模型用今天的圖書館輪廓標出位置，第一棟的範圍與現況有別。','This valley view shows the early campus. The model locates the library using its present footprint, which includes later additions.'],
 ['畫面中的臺灣考古館是辨認方位的參照。對照老照片，觀察早期道路兩側的空地。','Use the archaeology building as a landmark and look at the open ground beside the road in the photograph.'],
 ['依序打開三張照片，比較數學館的直向立面、化學館的柱列和物理館的紅白窗格。','Compare the vertical strips of Mathematics, the columns of Chemistry and the red and white grid of Physics.'],
 ['以歷史文物陳列館為起點，沿著林木與館舍辨認今日院區。空拍與模型的拍攝角度不同。','Start at the museum and follow the buildings through the trees. The aerial view and the model use different angles.']
 ]
 const plates=[[x.image,v(x.alt)]]
 if(!i)plates.push([imagePath(years[4]),t(years[4][9],years[4][10])])
 if(i===4)plates.push([imagePath(years[7]),t('數學所大樓，1972','Mathematics, 1972')],['assets/img/history/ch6_02_chem_building_1983.jpg',t('化學館，1983','Chemistry, 1983')])
 if(i===4)plates.push(plates.shift())
 dlg.innerHTML=`<article class="albumBook bulletinSheet siteSheet"><div class="albumHead"><span>ACADEMIA SINICA　<i>NANGANG</i></span><button data-do="close" aria-label="${t('關閉','Close')}">×</button></div><div class="albumSpread"><div class="studio"><div class="viewer"><button class="showStill" aria-label="${t('放大或還原','Toggle zoom')}"><img></button></div><div class="photoControl"><output></output></div></div><div class="folioNote"><div>${label('campus')}　 /　${v(x.time)}</div><h2 id="dt">${v(x.title)}</h2><p>${v(x.body)}</p><p>${t(...notes[i])}</p>${plates.length>1?plates.map((r,j)=>`<button class="plateSwitch" data-plate="${j}">${r[1]}</button>`).join(''):''}<p>${ext('https://anniversary.sec.sinica.edu.tw/tpe70/',t('南港院區史料','Nangang archives'))}</p>${back?'<button data-do="back">← '+t('回到搜尋','Back to results')+'</button>':''}</div></div></article>`
 const viewer=dlg.querySelector('.viewer'),btn=viewer.firstChild,choices=dlg.querySelectorAll('.plateSwitch')
 function zoom(on){viewer.classList.toggle('enlarge',on);btn.setAttribute('aria-pressed',on);viewer.scrollLeft=(viewer.scrollWidth-viewer.clientWidth)/2;viewer.scrollTop=(viewer.scrollHeight-viewer.clientHeight)/2}
 function see(j){const [src,alt]=plates[j];btn.firstChild.src=src;btn.firstChild.alt=alt;dlg.querySelector('output').textContent=alt;choices.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===j)));zoom(false)}
 choices.forEach((b,j)=>b.onclick=()=>{see(j);dlg.scrollTop=0});btn.onclick=()=>zoom(!viewer.classList.contains('enlarge'))
 see(0);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;dlg.querySelector('[data-do=close]').focus({preventScroll:true})
}
