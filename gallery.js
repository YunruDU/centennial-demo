function reelFallback(host,id){
 if(!id)return ()=>{};
 const a=new Image(),c=document.createElement('canvas'),ctx=c.getContext('2d');
 c.width=c.height=288;
 let token=0,frame=0,prev=0,active=false;
 function paint(){ctx.clearRect(0,0,288,288);ctx.drawImage(a,frame%14*288,Math.floor(frame/14)*288,288,288,0,0,288,288)}
 function run(ms){if(!active)return;token=requestAnimationFrame(run);if(!paused&&ms-prev>=1000/18){frame=(frame+1)%126;prev=ms-(ms-prev)%(1000/18);paint()}}
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;cancelAnimationFrame(token);if(active)token=requestAnimationFrame(run)});
 a.onload=()=>{host.append(c);paint();host.classList.add('ready');io.observe(host)};
 a.src='motion'+id+'.webp';
 return ()=>{a.onload=null;io.disconnect();active=false;cancelAnimationFrame(token)}
}
/* Exhibition lighting. Analytic reflection bands avoid external environment maps. */
function sculpture(host,id){
 if(!window.SinicaScene)return reelFallback(host,id);
 const T=window.SinicaScene; let renderer
 try{
  let c=document.createElement('canvas'),gl=c.getContext('webgl2',{alpha:true,antialias:true})||c.getContext('webgl',{alpha:true,antialias:true})
  if(!gl)return reelFallback(host,id)
  renderer=new T.WebGLRenderer({canvas:c,context:gl,alpha:true,antialias:true})
 }catch(e){return reelFallback(host,id)}
 const scene=new T.Scene(),aspect=id?1:1.8,width=id?2.58:4.85;
 const camera=new T.OrthographicCamera(-width/2,width/2,width/aspect/2,-width/aspect/2,.1,50)
 camera.position.z=8;
 const mats=[0,1].map(f=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{blue:{value:f}},vertexShader:`
 varying vec3 n;varying vec3 p;
 void main(){n=normalize(normalMatrix*normal);p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 n;varying vec3 p;uniform float blue;
 void main(){
 vec3 N=normalize(n);float q=N.y*N.z*2.+.24*N.x*N.z+.24*p.y+.13*p.x;
 float g=clamp(.51+.22*sin(6.*q+.8)+.21*cos(2.6*q-.9)+.19*sin(12.*q)+.08*cos(q*27.)+.11*p.y-.06*N.x,0.,1.);
 vec3 gold=vec3(99.+171.*g,51.+190.*g,15.+192.*g*g);
 vec3 enamel=vec3(13.+110.*g,35.+99.*g,58.+86.*g);
 gl_FragColor=vec4(mix(gold,enamel,blue)/255.,1.);
 }`}))
 const root=exhibit(T,id);root.children.forEach(o=>{o.material.dispose();o.material=mats[o.userData.finish]});scene.add(root)
 const base=root.rotation.x,canvas=renderer.domElement;
 host.appendChild(canvas);canvas.setAttribute('aria-hidden',true)
 let active=false,loop=0,rotation=0,target=0,hover=0,x=0,drag=false,last=0,clock=0
 function resize(){const w=Math.min(1800,Math.round(host.clientWidth*Math.min(devicePixelRatio,2)));renderer.setSize(w,Math.round(w/aspect),false);draw()}
 function draw(){
  const a=id?-.30:-.196;root.rotation.y=a+rotation+hover+(paused||drag?0:Math.sin(clock*.65)*(id?.26:.046));root.rotation.x=base+.088;
  if(id){
   let phase=clock*2*Math.PI/7;
   root.children.forEach(c=>c.userData.move?.(clock));
   root.position.y=.083*Math.sin(phase*2)-(id===3?.14:0);
   if(id===1)root.rotation.set(.34*Math.sin(phase),.43*Math.cos(phase)+hover,phase);
   if(id===2)root.rotation.set(.15*Math.cos(phase),phase+hover,-.48+.17*Math.sin(phase),'ZXY');
   if(id===3)root.rotation.set(.68+.12*Math.sin(phase),-.16+.47*Math.cos(phase)+hover,-.12+.08*Math.sin(phase));
  }
  renderer.render(scene,camera)
 }
 function spin(ms){if(!active)return;loop=requestAnimationFrame(spin);if(ms-last<31)return;
  if(!drag&&!paused)clock+=Math.min(50,ms-last)/1000;last=ms;
  if(!drag&&Math.abs(target-rotation)<.0005&&paused)return;
  rotation+=(target-rotation)*.18;draw()
 }
 const resizeObs=new ResizeObserver(resize);resizeObs.observe(host);
 const io=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;cancelAnimationFrame(loop);if(active){draw();loop=requestAnimationFrame(spin)}});io.observe(host)
 canvas.onwebglcontextlost=()=>host.classList.remove('ready');
 canvas.onwebglcontextrestored=()=>{draw();host.classList.add('ready')};
 host.onpointerdown=e=>{if(!id){drag=true;x=e.clientX;host.setPointerCapture(e.pointerId)}};
 host.onpointermove=e=>{if(drag){target+=(e.clientX-x)*.009;x=e.clientX}else if(e.pointerType==='mouse'&&!paused)hover=(e.clientX-host.getBoundingClientRect().left)/host.clientWidth*(id?.55:.16)-(id?.275:.08)}
 host.onpointerup=host.onpointercancel=()=>{drag=false;if(!id)target=Math.round(target/(Math.PI*2))*Math.PI*2};
 host.onpointerleave=()=>hover=0;
 host.onkeydown=e=>{if(!id&&['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();target=e.key==='Home'?0:target+(e.key==='ArrowLeft'?-.35:.35)}}
 resize();host.classList.add('ready');
 return()=>{cancelAnimationFrame(loop);io.disconnect();resizeObs.disconnect();mats.forEach(m=>m.dispose());root.children.forEach(m=>m.geometry.dispose());renderer.dispose();renderer.forceContextLoss()}
}
let cleanup=[],galleryFilter='';
function unmount(){cleanup.forEach(fn=>fn());cleanup=[]}
function sculptureBox(i){
 return '<div class="model obj'+i+'" '+(!i?'tabindex="0" role="img" aria-label="'+t('百年雕塑，用左右方向鍵旋轉，Home 鍵重設','Centenary sculpture. Rotate with arrow keys, reset with Home.')+'"':'')+'><img loading="lazy" alt="" src="m'+i+'.webp"></div>'
}
function home(){
 const research='<section class="research"><div class="kicker">'+t('RESEARCH AT ACADEMIA SINICA','ACADEMIA SINICA')+'</div><h2>'+t('三大學組','Research divisions')+'</h2><div class="museum">'+['math','life','humanities'].map((k,i)=>'<button class="division" data-division="'+k+'">'+sculptureBox(i+1)+'<span>'+t(...tags[k])+'</span><small>'+t(['數理與宇宙','分子與生態','語言與歷史'][i],['Matter and the universe','Molecules and ecosystems','Languages and history'][i])+'</small></button>').join('')+'</div><a href="#contributions" class="outline">'+t('探索百大貢獻','View 100 Contributions')+'</a></section>'
 main.innerHTML=`<h1 class="readingTitle">${t('中央研究院百年院慶','Academia Sinica Centennial')}</h1><section class="river" aria-label="${t('百年長卷','Centennial scroll')}">
 <div class="folio">
 <div class="vista" aria-hidden="true"></div>
 <div class="opening">
 <div class="wash" aria-hidden="true"></div>
 <div class="bookTitle"><div class="coverName" aria-hidden="true">${t('<span>中央研究院</span><span>百年院慶</span>','Academia Sinica<br>Centennial')}</div>
 <div class="yearsMark">1928 — 2028</div>
 <button id="begin"><i>↓</i>${t('走進百年','Enter the scroll')}</button></div>
 <button id="goModels">${t("三大學組","Research")} ↓</button><button id="coverPlay"></button><div class="imprint">ACADEMIA SINICA CENTENNIAL</div>
 </div>
 <div class="record" inert>
 <div class="scenes" aria-hidden="true">${years.map((r,i)=>'<div class="scene s'+i+(i>=9?' recent':'')+'"><img alt=""></div>').join('')}</div>
 <div class="inkText"><div class="person"></div><div class="dated"></div><article class="event"></article></div>
 <div class="caption"></div>
 <div class="memoryBand" hidden><div class="bandTitle"><span>${t('交接留影','Presidential handovers')}　1994 — 2026</span><small>${t('點照片放大','Select a photograph')}</small></div>
 <div class="filmRail"></div></div>
 <div class="reel"><button id="prevYear" aria-label="${t('上一幕','Previous')}">←</button><button id="auto"></button>
 <div class="scrub"><input type="range" min="0" max="${years.length-1}" step=".01" value="0" aria-label="${t('拖曳選擇年代','Choose a year')}"><div class="stops">${years.map((r,i)=>'<button data-stop="'+i+'">'+r[0]+'</button>').join('')}</div></div>
 <button id="nextYear" aria-label="${t('下一幕','Next')}">→</button>
 <button id="skipYears">${t('看研究','Research')} ↓</button></div></div>
 </div></section>`+research+picks()+'<aside class="counter"><div><div class="kicker">'+t('百年院慶','Centennial')+'</div><strong>2028.06.09</strong></div><div class="clock"></div></aside>'+block('events','paper')+block('news','paper');
 tick();
 const stage=$('.river'),sheet=$('.folio'),intro=$('.opening'),record=$('.record'),rail=$('.scrub input'),auto=$('#auto'),frames=[...document.querySelectorAll('.scene')],stops=[...document.querySelectorAll('[data-stop]')],last=years.length-1;
 const limit=x=>Math.max(0,Math.min(1,x)),smooth=x=>limit(x)**2*(3-2*limit(x));
 function printSrc(file){return 'assets/img/history/'+file}
 
 const band=$('.memoryBand'),strip=$('.filmRail');
 // Reflow to the real content height (zoom, text size and language can change independently).
 const storyText=record.querySelector('.inkText'),barRow=record.querySelector('.reel')
 function fitText(){
  if(!stage.isConnected)return
  const bottom=band.hidden?barRow:band
  const room=Math.max(60,bottom.offsetTop-storyText.offsetTop-8)
  storyText.style.setProperty('--text-room',room+'px')
  const overflow=storyText.scrollHeight>room+1
  if(overflow){storyText.tabIndex=0;storyText.setAttribute('aria-label',t('院史說明，可捲動','Scrollable history'))}
  else{storyText.removeAttribute('tabindex');storyText.removeAttribute('aria-label')}
 }
 storyText.addEventListener("scroll",()=>storyText.classList.toggle("atEnd",storyText.scrollTop+storyText.clientHeight>=storyText.scrollHeight-2),{passive:true})
 const layoutWatch=new ResizeObserver(fitText)
 ;[sheet,barRow,band,storyText,storyText.querySelector('.event')].forEach(el=>layoutWatch.observe(el))
 cleanup.push(()=>layoutWatch.disconnect())
 const singlePhoto=matchMedia('(max-aspect-ratio:6/5)');
 const photoIndex=()=>Math.min(strip.children.length-1,Math.round(strip.scrollLeft/(strip.clientWidth||1)));
 let photoTarget=-1;
 function photoCount(){
  const n=strip.children.length;
  if(n)band.querySelector('.photoCount').textContent=(photoIndex()+1)+' / '+n
 }
 band.querySelector('.bandTitle').insertAdjacentHTML('beforeend',`<div class="albumControl"><button aria-label="${t('前一張','Previous photograph')}" data-step="-1">‹</button><output class="photoCount"></output><button aria-label="${t('下一張','Next photograph')}" data-step="1">›</button></div>`);
 strip.addEventListener('scroll',photoCount,{passive:true});
 function goPhoto(j){strip.scrollTo({left:j*strip.clientWidth,behavior:paused?'instant':'smooth'})}
 band.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{stop();const n=strip.children.length;goPhoto((photoIndex()+n+Number(b.dataset.step))%n)});
 function album(i,person){
 band.hidden=i===last;sheet.classList.toggle('handover',i!==last);
 if(i===last)return;
 band.querySelector('span').textContent=t(person[0]+'　任內留影',person[1]+' · Archive');
 strip.innerHTML=albums[i].map(([file,date,zh,us],j)=>`<button class="print" data-photo="${j}"><span class="mount"><img alt="" src="${printSrc(file)}"><i aria-hidden="true">＋</i></span><span class="slip"><b>${date}</b> ${t(zh,us)}</span></button>`).join('');
 strip.style.transform='';strip.scrollLeft=0;photoTarget=-1;photoCount();band.querySelector('.albumControl').hidden=albums[i].length<2;
 strip.querySelectorAll('img').forEach(img=>{
  const fit=()=>{if(img.naturalHeight)img.closest('.print').style.setProperty('--ratio',img.naturalWidth/img.naturalHeight)};
  if(img.complete)fit();else img.addEventListener('load',fit,{once:true});
 });
 if(!paused&&strip.animate)strip.animate([{opacity:0,transform:'translateX(5vw)'},{opacity:1,transform:'none'}],{duration:950,easing:'ease-out'});
 strip.querySelectorAll('.print').forEach((b,j)=>b.onclick=()=>{
   stop(true);openAlbum(i,j,person)
 });
 }
 const coverPlay=$('#coverPlay');
 let manual=false,current=-1,playing=false,request=0,elapsed=0,previous=null,saved=false;
 const openingDelay=5000,fade=3000,period=16000,hold=period-fade,end=openingDelay+fade+last*period;

 // Preserve every original. Keep the current exposure and the next transition ready.
 const cache=new Map();
 function warm(url){
  if(cache.has(url))return;
  const pic=new Image();pic.fetchPriority='low';pic.src=url;cache.set(url,pic)
 }
 function prepare(i){
  if(i<0||i>last)return;
  const j=Math.min(i,11), img=frames[j].firstChild
  if(!img.hasAttribute('src'))img.src=imagePath(years[j])
  if(i===last)return;
  warm(portraitSrc(years[i][1]))
  albums[i].forEach(a=>warm(printSrc(a[0])))
 }
 let nextTimer=0;
 function queue(i){
  clearTimeout(nextTimer)
  if(i<last&&!paused)nextTimer=setTimeout(()=>prepare(i+1),3500)
 }
 const feature=main.querySelector('.feature')
 feature.style.backgroundImage='none'
 const near=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){near.unobserve(e.target);e.target.style.removeProperty('background-image')}
 }),{rootMargin:'1400px'})
 near.observe(feature)
 cleanup.push(()=>{near.disconnect();clearTimeout(nextTimer);cache.clear()})

 function portraitSrc(n){return 'ink/p'+n+(n===9?'.jpg':'.png')}
 function metrics(){return [stage.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(sheet).top)||0),Math.max(1,(stage.offsetHeight-sheet.offsetHeight)/(last+1.65))]}
 function position(){let [o,u]=metrics();return (scrollY-o)/u-1}
 function put(p){let [o,u]=metrics();scrollTo({top:o+(p+1)*u,behavior:'instant'})}
 function button(){
 auto.textContent=playing?t('Ⅱ 暫停','Ⅱ Pause'):current===last&&!saved?t('↻ 重播','↻ Replay'):t('▶ 播放','▶ Play');
 coverPlay.textContent=playing?t('Ⅱ 暫停自動播放','Ⅱ Pause'):t('▶ 自動播放','▶ Play')
 }
 function stop(keep=false){
 cancelAnimationFrame(request);saved=keep&&(playing||saved);playing=false;previous=null;button()
 }
 function play(immediate=false){
 if(immediate)prepare(0);
 const v=position();
 if(immediate)elapsed=openingDelay;
 else if(!saved){
   if(v<-.5)elapsed=0;
   else if(current===last)elapsed=openingDelay;
   else elapsed=openingDelay+fade+current*period;
 }
 stop();playing=true;button();
 function step(now){
   if(dlg.open){stop(true);return}
   if(!document.hidden){
    if(previous!==null)elapsed+=Math.min(150,now-previous);
    const a=elapsed-openingDelay-fade;
    if(!paused&&a>=0&&current===Math.floor(a/period)&&current!==last)
    {
      const t=limit((a%period-300)/(hold-700)),cards=strip.children;
      const overflow=strip.scrollWidth-strip.clientWidth;
      if(singlePhoto.matches){
       const next=Math.min(cards.length-1,Math.floor(t*cards.length));
       if(next!==photoTarget){photoTarget=next;goPhoto(next)}
      }else if(overflow>1){
       const k=t*cards.length,j=Math.min(cards.length-1,Math.floor(k));
       const center=n=>Math.min(overflow,Math.max(0,cards[n].offsetLeft+(cards[n].offsetWidth-strip.clientWidth)/2));
       const x=center(j),y=center(Math.min(j+1,cards.length-1));
       strip.scrollLeft=x+(y-x)*smooth((k-j-.58)/.42);
      }else{
       const room=Math.max(0,cards[0].offsetLeft-0.05*strip.clientWidth);
       strip.style.transform='translateX('+Math.min(room,strip.clientWidth*.035)*Math.sin(t*2*Math.PI)+'px)';
      }
    }
    let point;
    if(a<0)point=smooth((elapsed-openingDelay)/fade)-1;
    else point=Math.floor(a/period)+smooth((a%period-hold)/fade);
    if(Math.abs(position()-point)>.0005)put(Math.min(point,last));
    if(elapsed>=end){put(last);stop();return}
   }
   previous=now;request=requestAnimationFrame(step)
 }
 request=requestAnimationFrame(step)
 }
 function travel(target){
 prepare(target);stop();let from=position(),start=performance.now(),duration=Math.min(1600,850+150*Math.abs(target-from));
 if(paused){put(target);return}
 function step(now){
 let f=limit((now-start)/duration);put(from+(target-from)*smooth(f));
 if(f<1)request=requestAnimationFrame(step);else if(target>=0&&target<last&&!manual){move();play()}}
 request=requestAnimationFrame(step)
 }
 function show(i){
 current=i;storyText.classList.remove("atEnd");storyText.removeAttribute("tabindex");storyText.scrollTop=0;let r=years[i],person=presidents[r[1]],n=r[1],who=n===1?t('代理院長','Acting President'):t('院長','President');
 prepare(i);queue(i);album(i,person);
 $('.person').innerHTML=person?`<button class="viewPortrait" aria-label="${t("放大照片","View portrait")} · ${t(person[0],person[1])}"><img src="ink/p${n}.${n===9?'jpg':'png'}" alt="${t(person[0],person[1])}"></button><div><small>${who}</small><b>${t(person[0],person[1])}</b><em>${person[2]}</em></div>`:'<div class="finalMark">1928<br>│<br>2028</div>';
 if(person)$('.viewPortrait').onclick=()=>{stop(true);openAlbum(i,0,person,true);}
 $('.dated').innerHTML='<strong>'+r[0]+'</strong><span>'+t(r[2],r[3])+'</span>';
 let text=$('.event');text.innerHTML='<h2>'+t(r[4],r[5])+'</h2><p>'+t(r[6],r[7])+'</p>'+(i===last?'<a href="#campus">'+t('對照院區今昔','Compare views')+' ↗</a>':'<button id="original">'+t('看原圖與出處','Image & sources')+' ↗</button>');
 if(!paused&&text.animate)text.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:900});
 if(i!==last){if(i===12)$('#original').textContent=t('交接典禮與出處','Ceremony & source')+' ↗';$('#original').onclick=()=>{stop(true);openAlbum(i,i===12?0:albums[i].findIndex(x=>x[0]===r[8]),person)}}
 $('.caption').textContent=t(r[9],r[10]);stops.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));button()
 }
 function move(){
 let p=position(),enter=paused?Number(p>-.5):smooth((p+1)*1.28),v=Math.max(0,Math.min(last,p)),i=Math.round(v);
 intro.inert=p>-.5;record.inert=!intro.inert;intro.style.opacity=1-enter;record.style.opacity=enter;
 intro.style.visibility=enter===1?'hidden':'visible';record.style.visibility=enter===0?'hidden':'visible';
 if(i!==current&&p>-.999)show(i);
 let v2=paused?i:v;rail.value=v;rail.setAttribute('aria-valuetext',years[i][0]);rail.style.setProperty('--percent',100*v/last+'%');
 frames.forEach((f,j)=>{
 let d=v2-j,opacity=1-smooth((Math.abs(d)-.10)/.80);if(j>=11&&v2>=11)opacity=j===11?1:0;
 f.style.visibility=opacity?'visible':'hidden';if(!opacity)return;
 if(p>-.999&&!f.firstChild.hasAttribute('src'))f.firstChild.src=imagePath(years[j]);
 f.style.opacity=opacity;f.style.transform='translate3d('+(-(j===11&&v2>11?(v2-11)*.2:d)*3)+'%,0,0)';
 });sheet.style.setProperty('--color',smooth((v2-8)/5));sheet.style.setProperty('--drift',(-v2*.61)+'%');
 }
 $('#begin').onclick=()=>paused?travel(0):play(true);
 coverPlay.onclick=auto.onclick=()=>{manual=playing;playing?stop(true):play()};
 $('#prevYear').onclick=()=>travel(current-1);$('#nextYear').onclick=()=>current===last?skip():travel(current+1);
 function skip(){stop();scrollTo({top:stage.offsetTop+stage.offsetHeight-(parseFloat(getComputedStyle(sheet).top)||0),behavior:'instant'})}
 const jumpStop=()=>{manual=true;stop()};main.addEventListener('jumpHome',jumpStop);cleanup.push(()=>main.removeEventListener('jumpHome',jumpStop));$('#skipYears').onclick=skip;$('#goModels').onclick=skip;

 stops.forEach((b,i)=>b.onclick=()=>travel(i));rail.oninput=()=>{stop();put(+rail.value)};
 rail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();travel(Math.min(last,Math.max(0,current+(e.key==='ArrowLeft'?-1:1))))}};
 const cancel=e=>{
 if(!coverReady)manual=true;
 if(e.type==='keydown'&&e.key===' '&&e.target===document.body){e.preventDefault();if(playing)stop(true);else play();return}
 if((e.target===auto||e.target===coverPlay)&&e.type!=='wheel')return;
 if(e.type==='keydown'&&['Shift','Alt','Control','Meta'].includes(e.key))return;
 stop()};
 for(let k of ['wheel','touchstart','pointerdown','keydown'])addEventListener(k,cancel,{passive:k!=='keydown'});
 addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move();
 const cover=new Image(),wash=intro.querySelector('.wash')
 wash.style.animationPlayState='paused'
 let warmTimer,coverReady=false;button()
 function enterCover(){
  if(!stage.isConnected||coverReady)return
  coverReady=true;wash.style.animationPlayState=''
  if(!paused&&position()<-.95&&!manual&&!playing){
   warmTimer=setTimeout(()=>{if(current<0&&playing)prepare(0)},650)
   play()
  }
 }
 cover.onload=enterCover
 cover.onerror=()=>{cover.onerror=enterCover;sheet.style.setProperty('--cover-file','url("ink/cover.png")');cover.src='ink/cover.png'}
 cover.fetchPriority='high';cover.src='ink/cover.webp'
 cleanup.push(()=>{clearTimeout(warmTimer);cover.onload=cover.onerror=null})

 cleanup.push(()=>{stop();for(let k of ['wheel','touchstart','pointerdown','keydown'])removeEventListener(k,cancel);removeEventListener('scroll',move);removeEventListener('resize',move)});
 main.querySelectorAll('[data-division]').forEach(el=>el.onclick=()=>{galleryFilter=el.dataset.division;location.hash='contributions'});
 const lazy=new IntersectionObserver(entries=>{for(let e of entries)if(e.isIntersecting){lazy.unobserve(e.target);mountSculpture(e.target,Number(e.target.dataset.model))}},{rootMargin:'1200px'});
 document.querySelectorAll('.model').forEach((el,i)=>{el.dataset.model=i+1;lazy.observe(el)});cleanup.push(()=>lazy.disconnect())
}

// Classic scripts also work when index.html is opened directly from disk.
const siteLoads=new Map()
function loadSiteScript(src){
 if(!siteLoads.has(src))siteLoads.set(src,new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src=src;s.onload=resolve
  s.onerror=()=>{siteLoads.delete(src);s.remove();reject(new Error(src))}
  document.head.append(s)
 }))
 return siteLoads.get(src)
}
async function mountSculpture(host,id){
 try{await Promise.all(['scene-bundle.js','objects.js'].map(loadSiteScript))}catch{}
 if(!host.isConnected)return
 try{cleanup.push(sculpture(host,id))}catch{cleanup.push(reelFallback(host,id))}
}
