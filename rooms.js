const roomState={chronicle:0,contributions:0};
function showRoom(historyMode,reset){
 const all=db[page],count=all.length;
 let i=reset?0:roomState[page],division=filter;
 if(!historyMode&&radioStart){i=2;radioStart=false}
 if(!historyMode&&featuredEntry!==null){i=featuredEntry;featuredEntry=null}
 const entries=()=>all.map((x,j)=>j).filter(j=>!division||all[j].tag===division);
 if(!entries().includes(i))i=entries()[0];
 let playing=historyMode&&!paused, timer, zoom=1,drag,focus=0;
 const num=n=>String(n+1).padStart(3,'0'),title=n=>v(all[n].title);
 const dot=(x,j)=>`<button data-j="${j}" title="${title(j)}" aria-label="${x.time} ${title(j)}"><i></i><span>${x.time}${x.time===1949?(x.id==="c1949"?"ᵃ":"ᵇ"):""}</span></button>`;
 const art=j=>all[j].id==="k010"?legacyArt(0):all[j].id==="k008"||j>=12?`<img class="specimen" style="object-fit:contain" src="${mediaPath(all[j].image)}" alt="">`:j<2?`<span class="specimen cover${j}"></span>`:legacyArt(j-2);
 const legacyArt=j=>`<span class="specimen ${j?'sheetArt':'firstArt'}" style="background-position:${(j-1)%3*50}% ${Math.floor((j-1)/3)*50}%"></span>`;
 const arrow=(sign,txt)=>`<button class="way" data-dir="${sign}" aria-label="${txt}">${sign<0?'←':'→'}</button>`;
 main.innerHTML=`<section class="sinicaHall ${historyMode?'passage':'vault'}" aria-label="${label(page)}">
 ${historyMode?'<div class="walls"></div>':'<button class="objectView" aria-label="'+t('放大展品，拖曳查看細節','Zoom and drag to inspect')+'"></button>'}
 <article class="museumCopy"></article>
 <div class="roomControls">
 ${historyMode?'<button class="run"></button>':''}
 ${arrow(-1,t('上一件','Previous'))}
 ${historyMode?'<div class="timeTrack">'+all.map(dot).join('')+'</div>':''}
 ${arrow(1,t('下一件','Next'))}
 ${historyMode?'':'<div class="lens"><button data-z="-1" aria-label="'+t('縮小','Zoom out')+'">−</button><button data-z="0">1×</button><button data-z="1" aria-label="'+t('放大','Zoom in')+'">＋</button></div><div class="samples"></div>'}
 <button class="directory" aria-label="${t('搜尋與目錄','Search and index')}" title="${t('搜尋與目錄','Search and index')}"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor"><path d="M2 2h8v8H2zM16 2h8v8h-8zM2 16h8v8H2zM16 16h8v8h-8z"/></svg><small>${t('搜尋','Search')}</small></button>
 </div></section>`;
 const stage=$('.sinicaHall'),copy=$('.museumCopy'),wall=$('.walls'),obj=$('.objectView'),track=$('.timeTrack');
 
 const run=$('.run');
 const last=count-1, narrow=matchMedia('(max-aspect-ratio:6/5)');
 let unit=1, pos=i, raf=0, snap=0, program=null, tail=0, oldY=0, direction=1, hint, wrapEl;
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 const motion=x=>x*x*(3-2*x);
 const pictures=new Map();
 function schedule(){
   clearTimeout(timer);if(!run)return;
   run.textContent=playing?'Ⅱ':i===last?'↻':'▶';
   run.setAttribute('aria-label',playing?t('暫停','Pause'):i===last?t('重播','Replay'):t('播放','Play'));
   if(playing)timer=setTimeout(()=>{
    if(document.hidden||dlg.open)schedule();
    else if(i<last)go(i+1,true);
    else halt()
   },7000)
 }
 function halt(){playing=false;schedule()}
 function measure(){
   unit=Math.round(clamp(stage.clientHeight*.78,380,840));
   tail=Math.max(390,Math.round(stage.clientHeight*.86));
   wrapEl.style.height=(stage.offsetHeight+last*unit+tail)+'px';
 }
 function paint(p,force=false){
   pos=p;
   const idx=Math.round(p);
   if(force||i!==idx){
     show(idx);
     [...track.children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
     const cursor=track.children[i];
     track.scrollLeft=cursor.offsetLeft-track.clientWidth/2+cursor.clientWidth/2;
     hint.textContent=i===last?t('展覽終點　↓ 頁尾','End of exhibition  ↓ Footer'):t('點照片看故事　／　往下捲動 ↓','Select a photo or scroll ↓');
   }
   let mobile=narrow.matches;
   const fract=p-Math.floor(p);
   const eased=paused?idx:Math.floor(p)+motion(clamp((fract-.065)/.87,0,1));
   for(const [j,el] of pictures){
     if(j<eased-1.01||j>eased+4.2){el.remove();pictures.delete(j)}
   }
   for(let j=Math.max(0,Math.floor(eased));j<=Math.min(last,Math.floor(eased)+4);j++){
    let el=pictures.get(j);
    if(!el){
      el=document.createElement('button');el.className='wallArt';el.dataset.j=j;
      el.innerHTML='<img alt="" src="'+all[j].image+'">';
      el.setAttribute('aria-label',all[j].time+' '+title(j));wall.append(el);pictures.set(j,el);
    }
   }
   for(const [j,el] of pictures){
    const k=j-eased, depth=Math.pow(.46,k);
    const opacity=mobile?clamp(1.35-Math.abs(k)*1.45,0,1):clamp(Math.min(1.32+k*1.8,4-k),0,1);
    el.style.opacity=opacity;el.style.zIndex=count-j;
    el.inert=opacity<.15;el.tabIndex=el.inert?-1:0;
    el.style.transform=mobile?
      'translate3d('+(-k*108)+'%,0,0) scale('+(1-.10*Math.min(Math.abs(k),1))+')':
      'translate3d('+((depth-1)*144)+'%,'+((1-depth)*26)+'%,0) scale('+depth+') perspective(96vw) rotateY(-39deg) skewY(-5deg)';
   }
   stage.style.setProperty('--walkProgress',(p/last*100)+'%');
 }
 function cancelTravel(){
   clearTimeout(snap);cancelAnimationFrame(raf);program=null;
 }
 function seek(n,duration){
   cancelTravel();
   const from=scrollY,to=Math.round(n*unit),start=performance.now();
   program=n;
   function tick(now){
     const t=paused||!duration?1:clamp((now-start)/duration,0,1);
     oldY=Math.round(from+(to-from)*motion(t));
     window.scrollTo({top:oldY,behavior:'instant'});paint(clamp(oldY/unit,0,last));
     if(t<1)raf=requestAnimationFrame(tick);
     else{program=null;if(n===last)halt();else schedule()}
   }
   tick(start)
 }
 function go(n,auto=false){
   if(!historyMode){selectItem(n);return}
   if(!auto)halt();
   const target=clamp(n,0,last),distance=Math.abs(pos-target);
   const ms=auto?2150:Math.min(2300,650+distance*420);
   seek(target,distance>4?0:ms)
 }
 function manual(){
   if(dlg.open)return;
   if(program!==null)cancelTravel();
   if(playing)halt()
 }
 function scrolled(){
   if(Math.abs(scrollY-oldY)<.9||dlg.open)return;
   manual();
   const delta=scrollY-oldY;oldY=scrollY;
   direction=delta>0?1:-1;clearTimeout(snap);
   const raw=scrollY/unit;
   paint(clamp(raw,0,last));
   if(raw<=0||raw>=last||paused)return;
   snap=setTimeout(()=>{
     if(program!==null||dlg.open||playing||touching)return;
     const f=raw-Math.floor(raw),next=direction>0?Math.floor(raw)+(f>.105?1:0):Math.ceil(raw)-(f<.895?1:0);
     seek(next,340+Math.abs(next-raw)*770)
   },235)
 }
 let touching=false;
 function down(e){touching=true;if(e.pointerType==='touch'&&program!==null)manual()}
 function up(){touching=false}
 function walkKey(e){
  if(['PageDown','PageUp','ArrowUp','ArrowDown','Home','End',' '].includes(e.key))manual()
 }
 function initWalk(){
   wrapEl=document.createElement('div');wrapEl.className='walkDistance';
   stage.before(wrapEl);wrapEl.append(stage);
   hint=document.createElement('div');hint.className='scrollGuide';stage.append(hint);
   measure();oldY=i*unit;window.scrollTo({top:oldY,behavior:'instant'});paint(i,true);
   const events={scroll:scrolled,wheel:manual,pointerdown:down,pointerup:up,pointercancel:up,keydown:walkKey};
   for(const [type,handler] of Object.entries(events))window.addEventListener(type,handler,{passive:true});
   cleanup.push(()=>{cancelTravel();for(const [type,handler] of Object.entries(events))window.removeEventListener(type,handler)});
 }
 let still=paused, toggle;
 const mediaPath=f=>typeof srcFor==='function'?srcFor(f):f;
 function refreshVideo(){
   const movie=obj.querySelector('video');
   if(obj.querySelector('.quantumPhoto,.radioScope')){
     toggle.hidden=false;stage.classList.toggle('frozen',still);
     toggle.textContent=still?t('▷ 播放','▷ Play'):t('Ⅱ 暫停','Ⅱ Pause');return
   }
   toggle.hidden=!movie;
   if(!movie)return;
   function caption(){if(movie.isConnected)toggle.textContent=movie.paused?t('▷ 播放','▷ Play'):t('Ⅱ 暫停','Ⅱ Pause')}
   movie.onpause=movie.onplay=caption;
   movie.muted=true;
   if(!still&&!paused)movie.play().catch(caption);else movie.pause();
   caption()
 }
 function selectItem(n){
   unit=Math.max(450,Math.round(innerHeight*.95));
   const list=entries(),p=list.indexOf(n);
   wrapEl.style.height=stage.offsetHeight+unit*(list.length-1)+'px';
   window.scrollTo({top:p*unit,behavior:'instant'});
   show(n,Math.sign(n-i))
 }
 function initCollection(){
   wrapEl=document.createElement('div');wrapEl.className='walkDistance collection';
   stage.before(wrapEl);wrapEl.append(stage);
   toggle=document.createElement('button');toggle.className='filmSwitch';stage.append(toggle);
   toggle.onclick=()=>{if(obj.querySelector('.quantumPhoto,.radioScope')){still=!still;refreshVideo();return}still=!obj.querySelector('video').paused;if(!still&&paused){obj.querySelector('video').play().catch(()=>{});return}refreshVideo()};
   let locked=0,previous=-1000,total=0;
   function turn(e){
     if(e.ctrlKey||e.metaKey||dlg.open||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
     const now=performance.now(),gap=now-previous,d=Math.sign(e.deltaY),list=entries(),p=list.indexOf(i);
     if(scrollY>(list.length-1)*unit+1)return;
     previous=now;
     if(now<locked||gap<130&&total===null){e.preventDefault();return}
     if(p+d<0||p+d>=list.length)return;
     e.preventDefault();
     if(gap>180||total===null||Math.sign(total)!==d)total=0;
     total+=e.deltaY*(e.deltaMode===1?30:e.deltaMode===2?unit:1);
     if(Math.abs(total)<18)return;
     total=null;locked=now+540;selectItem(list[p+d])
   }
   function sync(){
     if(dlg.open)return;
     const list=entries(),n=list[clamp(Math.round(scrollY/unit),0,list.length-1)];
     if(n!==i)show(n,Math.sign(n-i))
   }
   function fit(){if(!dlg.open&&scrollY<=(entries().length-1)*unit+1)selectItem(i)}
   function change(e){if(e.target.closest('[data-do="motion"]')){still=paused;refreshVideo()}}
   stage.addEventListener('wheel',turn,{passive:false});
   window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',fit);
   document.addEventListener('click',change);
   cleanup.push(()=>{stage.removeEventListener('wheel',turn);window.removeEventListener('scroll',sync);window.removeEventListener('resize',fit);document.removeEventListener('click',change);obj.querySelector('video')?.pause()});
   selectItem(i)
 }
 let px=0,py=0;
 function magnify(n,x=0,y=0){
   zoom=Math.min(3,Math.max(1,n));
   const clamp=(m,len)=>Math.sign(m)*Math.min(Math.abs(m),len*(zoom-1)/2);
   px=clamp(x,obj.clientWidth);py=clamp(y,obj.clientHeight);
   obj.firstElementChild.style.transform='translate('+px+'px,'+py+'px) scale('+zoom+')';
   obj.classList.toggle('enlarged',zoom>1);$('.lens [data-z="0"]').textContent=zoom+'×';
 }
 function show(n,dir=0){
   i=n;roomState[page]=i;let x=all[i],yr=years.find(y=>y[0]===x.time);
   const where=x.time<1949?(x.time===1928?t('上海','Shanghai'):t('南京','Nanjing')):x.time===1949?t('楊梅','Yangmei'):t('南港','Nangang');
   copy.innerHTML=historyMode?`<div>${label(page)}　/　1928 — 2028</div><strong>${x.time}</strong><h1>${title(i)}</h1><p>${where}　│　<button class="openEntry">${t('查看史料','View archive')} ↗</button></p>`:
   `<div>${label(page)}${t('選展',' · Preview')}　/　${t(...tags[x.tag])}</div><strong>${num(i)}<small> / ${String(count).padStart(3,'0')}</small></strong><h1>${title(i)}</h1><p>${x.org?x.time.slice(0,4)+"　·　"+v(x.org):x.id==='k008'?t('天文及天文物理研究所','Institute of Astronomy and Astrophysics'):x.id==='k010'?t('歷史語言研究所','Institute of History and Philology'):t('研究選輯','Selected research')}</p><button class="openEntry">${t('探索研究','Explore research')} ↗</button><small class="previewNote">${x.id==="k008"?t("ALMA 空拍 · 掃描線為示意","ALMA aerial view · Simulated scan"):x.clip==='quantum'?t('實機照片｜中央研究院　·　點圖放大','Photo by Academia Sinica · Click to zoom'):x.source&&!x.clip?t('研究選輯 · 來源為中研院官網','Selection · Academia Sinica'):x.clip?t('動態示意 · 點探索研究看原圖','Animation · Open research for original image'):t('概念選展 · 展品為示意圖','Preview · Illustrative objects')}</small>`;
   if(x.id==='k008')copy.insertAdjacentHTML('beforeend',filmCuts(33,true));
   if(!paused&&copy.animate)copy.animate([{opacity:historyMode?.58:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:historyMode?340:640});
   if(!historyMode){
    stage.dataset.scene=x.id==='k008'?'radio':x.clip||(x.source?'study':'other');
    obj.querySelector('video')?.pause();
    obj.innerHTML=x.id==='k008'?radioArt():x.clip==='quantum'?`<span class="quantumPhoto specimen"><img src="${mediaPath(x.image)}" alt="${v(x.alt)}"></span>`:x.clip?`<video aria-hidden="true" class="specimen" playsinline muted loop poster="${mediaPath(x.clip+'.webp')}" src="${mediaPath(x.clip+'.mp4')}"></video>`:art(i);
    refreshVideo();magnify(1);
    const pageList=entries(),at=pageList.indexOf(i);
    stage.style.setProperty('--progress',100*(at+1)/pageList.length+'%');
    copy.insertAdjacentHTML('beforeend','<span class="turnHint">'+(at===pageList.length-1?t('↓ 滑往頁尾','↓ Footer'):t('↓ 往下滑看下一件','↓ Scroll for next exhibit'))+'</span>');
    const list=entries(),p=list.indexOf(i);
    $('.samples').innerHTML=Array.from({length:Math.min(3,list.length)},(_,k)=>list[(p+k)%list.length]).map(j=>`<button data-j="${j}" aria-label="${title(j)}" title="${title(j)}">${art(j)}</button>`).join('');
    if(!paused&&obj.animate)obj.animate([{opacity:0,transform:'translateX('+dir*14+'%) scale(.84)'},{opacity:1,transform:'none'}],{duration:720,easing:'cubic-bezier(.17,.74,.22,1)'});
   }
   schedule()
 }
 function step(d,auto=false){
   if(historyMode){go((program??i)+d,auto);return}const list=entries();selectItem(list[(list.indexOf(i)+d+list.length)%list.length])
 }
 function open(at=i){
  if(!historyMode){halt();detail(all[i].id);return}
  cancelTravel();halt()
  const startY=scrollY,from=document.activeElement
  const stories={
   1955:['第一部交通車把南港院區和市區連在一起。從這張照片，可以看見研究人員每天往返院區所依靠的交通工具。','The first staff bus connected the Nangang campus to the city. This vehicle was part of the everyday routine of getting to work.'],
   1956:['留意照片中的門柱與道路。再翻到 1968 年的大門拓寬照片，對照同一個入口如何隨院區發展而改變。','Look at the gateposts and the road in this photograph. Compare them with the widened entrance in the 1968 photograph.'],
   1957:['從 1948 年第一屆院士會議到這張合影，相隔九年。對照兩張照片，可以從與會者與合影背景讀出院史的變化。','Nine years separate this group portrait from the first convocation in 1948. Compare the participants and surroundings in the two photographs.'],
   1959:['研究人員在動物所的實驗室裡查看標本。從手邊的器具到標本的擺放，照片留下當年研究工作的細節。','Researchers examine specimens in the zoology laboratory. The instruments and arrangement of specimens offer a glimpse into their daily work.'],
   1961:['從山腳下的院舍到四周的田野，這張全景留下南港院區早期的樣貌。翻到最後一幅，看看今天的建築如何沿著山勢展開。','The early campus stood among fields at the foot of the hills. Compare this panorama with the aerial view at the end of the gallery.'],
   1983:['化學館在 1983 年落成。從 1972 年的數學館、這一年落成的化學館到次年的物理館，三張照片記錄了南港院區研究空間的擴展。','The Chemistry Building opened in 1983. The photographs of the Mathematics, Chemistry and Physics buildings trace the expansion of research space in Nangang.'],
   1994:['李遠哲接任中央研究院院長，接續吳大猷的任期。照片記錄了交接典禮上兩人同台的時刻。李遠哲擔任院長至 2006 年。','Yuan T. Lee succeeded Ta-You Wu as president of Academia Sinica. This photograph captures them together at the ceremony. Lee served until 2006.'],
   2006:['李遠哲卸任，翁啟惠接任中央研究院院長。對照上一張 1994 年的交接照，李遠哲從接任者成為卸任者，兩個畫面相隔十二年。','Chi-Huey Wong succeeded Yuan T. Lee. In the previous photograph, taken twelve years earlier, Lee was the incoming president. Here he is the outgoing president.'],
   2016:['廖俊智接任中央研究院院長。十年後的交接典禮，他將院務交給陳建仁。兩張照片記錄了這段任期的起點與終點。','James C. Liao became president in 2016. Ten years later he handed over the presidency to Chen Chien-jen. The two photographs mark the beginning and end of his term.']
  }
  const pNames={1994:['李遠哲接任院長','Yuan T. Lee takes office'],2006:['翁啟惠接任院長','Chi-Huey Wong takes office'],2016:['廖俊智接任院長','James C. Liao takes office'],2026:['陳建仁接任院長','Chen Chien-jen takes office']}
  dlg.innerHTML=`<div class="archiveView"><button class="exitArchive" data-do="close" aria-label="${t('關閉','Close')}">×</button><div class="archivePlate"></div><div class="archiveEssay" aria-live="polite"></div><div class="archiveFoot"><button data-shift="-1">←　${t('上一幅','Previous')}</button><output></output><button data-shift="1">${t('下一幅','Next')}　→</button></div></div>`
  const plate=dlg.querySelector('.archivePlate'),essay=dlg.querySelector('.archiveEssay'),out=dlg.querySelector('output')
  function renderPhoto(delta){
   at=(at+delta+count)%count
   const x=all[at],year=x.time,yr=years.find(r=>r[0]===year),desc=stories[year]?t(...stories[year]):yr?t(yr[6],yr[7]):v(x.body)
   const head=pNames[year]?t(...pNames[year]):title(at)
   plate.innerHTML=`<div class="archiveMat"><button class="inspect" aria-pressed="false" aria-label="${t('放大或還原照片','Zoom or restore photograph')}"><img alt="${v(x.body)}" src="${x.image}"></button></div><div class="legend"><span>${v(x.body)}</span><button class="glass"></button></div>`
   const mat=plate.firstElementChild,inspect=plate.querySelector('.inspect'),glass=plate.querySelector('.glass')
   const resizePhoto=(z)=>{mat.classList.toggle('zoomed',z);inspect.setAttribute('aria-pressed',String(z));glass.textContent=z?t('− 還原','− Reset'):t('＋ 放大','＋ Zoom');mat.scrollLeft=(mat.scrollWidth-mat.clientWidth)/2;mat.scrollTop=(mat.scrollHeight-mat.clientHeight)/2}
   resizePhoto(false);glass.onclick=inspect.onclick=()=>resizePhoto(!mat.classList.contains('zoomed'))
   const url=pNames[year]&&year!==2026?'https://www.sinica.edu.tw/cp/713':eventSource(year)
   essay.innerHTML=`<small>${t('百年大事記','MILESTONES')}　 /　${t('影像典藏','ARCHIVE')}</small><strong>${year}</strong><h2 id="dt">${head}</h2><p>${desc}</p><div>${t('圖像來源　中央研究院','Image · Academia Sinica')}<br>${ext(url,t('相關院史資料 ↗','Historical context ↗'))}</div>`
   out.textContent=pad(at+1)+'　/　'+count
   if(!paused){plate.animate([{opacity:.45,translate:delta<0?'-12px':'12px'},{opacity:1,translate:'0'}],{duration:360});essay.animate([{opacity:0},{opacity:1}],{duration:420})}
   dlg.scrollTop=0
  }
  renderPhoto(0);dlg.showModal();dlg.querySelector('.exitArchive').focus({preventScroll:true})
  dlg.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>renderPhoto(+b.dataset.shift))
  const arrows=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)&&!plate.querySelector('.zoomed')){e.preventDefault();renderPhoto(e.key==='ArrowLeft'?-1:1)}}
  dlg.addEventListener('keydown',arrows)
  dlg.addEventListener('close',()=>{dlg.removeEventListener('keydown',arrows);if(stage.isConnected){from?.focus({preventScroll:true});window.scrollTo({top:startY,behavior:'instant'})}},{once:true})
 }
 function index(){
  if(historyMode)cancelTravel();halt();modal(label(page),'<input class="roomQuery" type="search" placeholder="'+(historyMode?t('搜尋年份或事件','Year or event'):t('搜尋關鍵字、研究所或年份','Keyword, institute or year'))+'" aria-label="'+t('展覽搜尋','Search exhibits')+'"><div class="exFilters"></div><div class="exList"></div>');
  const list=dlg.querySelector('.exList'),controls=dlg.querySelector('.exFilters');
  const query=dlg.querySelector('.roomQuery');
  query.oninput=fill;
  function fill(){
   if(!historyMode)controls.innerHTML=['','math','life','humanities'].map(k=>`<button data-cat="${k}" aria-pressed="${division===k}">${k?t(...tags[k]):t('全部','All')}</button>`).join('');
   list.innerHTML=entries().filter(j=>matches(all[j],query.value)||(!historyMode&&query.value.trim()===num(j))||(historyMode&&String(all[j].time-1911)===query.value.trim().replace('民國','').replace('年',''))).map(j=>`<button data-j="${j}">${historyMode?'<img alt="" src="'+all[j].image+'">':art(j)}<span>${historyMode?all[j].time:num(j)}　${title(j)}</span></button>`).join('')
  if(!list.children.length)list.innerHTML=empty();
  }
  const saved=division;
  controls.onclick=e=>{let b=e.target.closest('[data-cat]');if(b){division=b.dataset.cat;fill();controls.querySelector('[aria-pressed=true]').focus()}};
  list.onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;filter=division;dlg.close();go(+b.dataset.j);$('.directory').focus({preventScroll:true})};
  dlg.addEventListener('close',()=>{if(filter!==division)division=saved},{once:true});fill()
 }
 if(run)run.onclick=()=>{cancelTravel();playing=!playing;if(playing&&i===last)seek(0,0);else schedule()};
 stage.onclick=e=>{
   if(historyMode&&e.target.closest('.museumCopy h1,.museumCopy strong')){open();return}
   const b=e.target.closest('button');if(!b||focus&&b.matches('.wallArt,.objectView'))return;
   if(b.matches('.directory'))index();
   else if(b.matches('.wallArt'))open(+b.dataset.j);else if(b.matches('.openEntry'))open();
   else if(b.hasAttribute('data-j')){go(+b.dataset.j)}
   else if(b.dataset.dir)step(+b.dataset.dir);
   else if(b.dataset.z)magnify(+b.dataset.z?zoom+Number(b.dataset.z)*.5:1);
   else if(b===obj&&!focus)magnify(zoom===1?2:1);
 };
 stage.onpointerdown=e=>{if(e.target.closest('.roomControls, .openEntry'))return;focus=0;drag=[e.clientX,e.clientY,px,py];if(zoom>1)obj.setPointerCapture(e.pointerId)};
 stage.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.hypot(dx,dy)>7)focus=1;if(zoom>1)magnify(zoom,drag[2]+dx,drag[3]+dy)};
 stage.onpointercancel=()=>drag=null;
 stage.onpointerup=e=>{if(!drag)return;const dx=e.clientX-drag[0];drag=null;if(zoom===1&&Math.abs(dx)>52){step(dx<0?1:-1);setTimeout(()=>focus=0,250)}};
 const key=e=>{if(dlg.open||!['ArrowLeft','ArrowRight'].includes(e.key)||stage.getBoundingClientRect().bottom<100)return;e.preventDefault();step(e.key==='ArrowRight'?1:-1)};
 const resize=()=>{if(!historyMode)return;
   const footerY=Math.max(0,scrollY-last*unit-tail);
   cancelTravel();measure();oldY=Math.round(footerY?last*unit+tail+footerY:pos*unit);
   window.scrollTo({top:oldY,behavior:'instant'});paint(pos,true)
 };
 addEventListener('resize',resize);addEventListener('keydown',key);cleanup.push(()=>{clearTimeout(timer);removeEventListener('keydown',key);removeEventListener('resize',resize)});
 if(historyMode)initWalk();else initCollection()
}
