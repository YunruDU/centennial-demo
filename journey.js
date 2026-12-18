/* A single continuous walkthrough. Photos retain their original frames in the viewer. */
let savedScene=0
function campusWalk(reset){
 const h='assets/img/history/',r=db.campus,z=(i)=>h+i+'.jpg'
 const scenes=[
 ['1928 — 2028','百年院區','A century of places','從車站倉庫到南港山谷','From the station to Nangang','研究的人，在哪裡安頓下來？跟著一批渡海的藏書，回看中研院走過的地方。','Follow a collection of books across the sea to the hills of Nangang.',campus,'今日南港院區空拍','Nangang today',7],
 ['1928','上海','Shanghai','最初的一場會議','A first meeting','六月九日，第一次院務會議在上海召開。那年春天，蔡元培接下了首任院長的任命。','The first council meeting took place in Shanghai on June 9. That spring, Cai Yuanpei had been named the first president.',imagePath(years[0]),'蔡元培特任狀','Letter of appointment',7],
 ['1935','南京','Nanjing','走進這扇門','Through these doors','總辦事處新樓落成。石階上方的「中央研究院」五個字，標出了這所年輕研究院的所在。','The new central office opened in Nanjing. Above the steps, five characters spelled out the name of the young academy.',imagePath(years[1]),'南京總辦事處','Central office in Nanjing',7],
 ['1949','楊梅','Yangmei','在書箱之間工作','A desk among the crates','圖書和文物渡海來臺，暫存楊梅車站旁的倉庫。看窗邊，兩張工作桌就擺在木箱旁。','Books and artefacts crossed the sea to a warehouse beside Yangmei station. By the window, scholars worked among the crates.',z('ch1_04_yangmei_working'),'楊梅庫房內的工作情景','At work in Yangmei',8],
 ['1954','南港・四分溪','Nangang · Sifen Creek','庫房也當圖書室','A library in a storehouse','七月，史語所的庫房在四分溪畔落成。書有了落腳處，研究人員也在這裡讀書、查資料。','In July a storehouse was completed beside Sifen Creek. The building also served as a reading room.',imagePath(years[4]),'史語所第一座庫房','IHP storehouse',8],
 ['1955','南港・通勤','Nangang · The commute','搭車到山腳下','The ride to work','從市區出發，交通車把研究人員送到院門口。同年落成的會議室，還兼作總辦事處。','A shuttle brought staff from the city. The new meeting hall also housed the central office.',r[1].image,'早期院區交通車','The campus shuttle',6],
 ['1961','南港・史語所','Nangang · IHP','書有了自己的家','A home for the books','七年前，讀者還在庫房裡翻書。這一年，傅斯年圖書館第一棟落成。從山坡望去，館舍之間仍是大片田地。','Seven years after the storehouse, the first wing of the Fu Ssu-nien Library was completed. Fields still stretched between buildings.',r[2].image,'從山坡望向南港院區','Nangang from the hillside',8],
 ['1968','南港・院門','Nangang · The gate','大門移了，樓沒動','A gate moves outward','通往院區的道路拓寬，大門也向外遷移。原先在院牆外的經濟所，就這樣進了院區。','As the road widened the gate moved outward. The Institute of Economics found itself inside the grounds without moving.',r[3].image,'拓寬後的院區道路','The widened approach',7],
 ['1984','南港・數理館舍','Nangang · Sciences','山谷長高了','A rising skyline','從 1972 年的數學館、1983 年的化學館，到這一年落成的物理館，山腳下一層層多了實驗室。','Mathematics in 1972, Chemistry in 1983, Physics in 1984. Laboratories rose floor by floor below the hills.',r[4].image,'物理研究所','Institute of Physics',8],
 ['1994','南港・史語所','Nangang · IHP','再回到庫房旁','Back to the archives','1986 年歷史文物陳列館落成，八年後，史語所研究大樓也完成了。當年一起渡海的圖書與文物，在這裡有了各自的空間。','The museum building was completed in 1986. Eight years later the research building joined it, close to the library and the early storehouse.',imagePath(years[4]),'回望 1954 年的庫房','Looking back to the 1954 storehouse',7],
 ['2028','創院百年','Centennial','一百年，回望南港','A century in view','從車站旁的木箱，到山谷裡的圖書館。再看一次今天的空拍，你還找得到故事開始的地方嗎？','From crates beside a station to a library in the valley. Can you find where the story began in this aerial view?',campus,'今日南港院區空拍・百年回望','Present-day aerial photograph',8]
 ]
 const last=scenes.length-1,records=r,image=x=>pathOf(x.image)
 const seg=[0,0,0,0,0,.88,1.93,2.62,3.8,4.38,5]
 const starts=[0];scenes.forEach(s=>starts.push(starts.at(-1)+s[10]))
 const total=starts.at(-1)
 main.innerHTML=`<div class="journeyTrack"><section class="journey" aria-label="${label('campus')}">
 <div class="landCinema"><video playsinline muted preload="auto" poster="frames/0.jpg" src="campus-build.mp4" aria-hidden="true"></video><div class="landFolio"></div></div>
 <div class="landHead"><h1>${label('campus')} <em> /　NANGANG</em></h1><button class="toMap">${t('探索 3D 院區','Explore in 3D')}　↗</button></div>
 <div class="landText"></div>
 <button class="landPrint"></button>
 <div class="landNav"><div class="landTransport"><button class="landPlay"></button><span class="landCount"></span><span class="landDisclaimer">${t('院區變遷示意・部分建物與年代為推估','Illustration · Some buildings and dates are approximate')}</span><button class="landCompare">${t('今昔對照','Then & now')} ↓</button></div>
 <div class="landChapters">${scenes.map((s,i)=>`<button data-scene="${i}" aria-label="${s[0]} ${t(s[3],s[4])}">${i?s[0]:t('序','Intro')}</button>`).join('')}</div></div></section></div>
 <section class="compareValley"><p class="geoCredit">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Mapzen Terrain Tiles　/　<a href="https://yunrudu.github.io/openhouse-demo/3D%E5%9C%B0%E5%9C%96/index.html">${t('院區地圖底本','Map reference')}</a>　/　<a href="https://95th.ihp.sinica.edu.tw/ihp95th/buildings">${t('史語所建築地景','IHP building history')}</a></p><div class="thenNow"><div class="ridgeIntro"><h2>${t('同一座山谷，兩個年代','One valley, two eras')}</h2><button id="goFirst">${t('回到起點','Start again')} ↑</button></div><p>${t('左右拖曳分界線，對照 1961 年和今日從不同角度拍攝的南港院區。','Drag the divider to compare two different perspectives on Nangang, in 1961 and today.')}</p><div class="views"><img src="${pathOf(campus)}" alt="${t('南港院區空拍','Nangang today')}"><img src="${image(records[2])}" alt="${t('1961 年院區','Nangang in 1961')}"><b>1961</b><b>${t('今日','Today')}</b><i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${t('調整兩張照片的顯示比例','Compare images')}"></div></div></section>`
 const track=$('.journeyTrack'),panel=$('.journey'),video=panel.querySelector('video'),folio=$('.landFolio'),print=$('.landPrint'),copy=$('.landText'),play=$('.landPlay'),count=$('.landCount'),keys=[...panel.querySelectorAll('[data-scene]')]
 let active=-1,time=0,spacing=0,run=0,origin=0,scrolling=false,alive=true,anim=0
 const tr=(s,k)=>t(s[k],s[k+1])
 function size(){
  spacing=Math.round(Math.max(450,innerHeight*.87))
  track.style.height=(panel.offsetHeight+spacing*(last+.35))+'px'
  panel.style.top='calc(var(--bar) - '+Math.max(0,panel.offsetHeight+track.getBoundingClientRect().top+scrollY-innerHeight)+'px)'
 }
 function toggle(val){
  cancelAnimationFrame(run);run=0;video.pause()
  panel.classList.toggle('landRunning',val)
  play.textContent=val?t('Ⅱ　暫停','Ⅱ　Pause'):time>=total?t('↻　重播','↻　Replay'):t('▶　播放','▶　Play')
  if(val){origin=performance.now()-time*1000;run=requestAnimationFrame(tick)}
 }
 function seek(to,manual=false){
  time=Math.max(0,Math.min(total,to))
  let i=last;while(i&&time<starts[i])i--
  const s=scenes[i],u=Math.min(1,(time-starts[i])/s[10])
  panel.style.setProperty('--pass',u)
  if(i!==active){
   active=savedScene=i
   panel.dataset.scene=i;panel.classList.toggle("isEnd",i===last)
   panel.classList.toggle('isPlan',i>=4&&i<last)
   panel.classList.toggle('isArchive',i>0&&i<4)
   count.textContent=pad(i+1)+'  /  '+scenes.length
   keys.forEach((k,n)=>k.setAttribute('aria-current',n===i?'step':'false'))
   copy.innerHTML=`<div class="landPlace">${tr(s,1)}</div><div class="landYear">${s[0]}</div><h2>${tr(s,3)}</h2><p>${tr(s,5)}</p>`
   folio.innerHTML=i<4||i===last?`<img src="${s[7]}" alt="">${!i?'<img class="oldRidge" src="'+r[2].image+'" alt="">':''}`:`<img class="memoryPlate" src="${s[7]}" alt="">`
   print.innerHTML=`<img src="${s[7]}" alt=""><span>${tr(s,8)}　＋</span>`
   print.setAttribute('aria-label',t('放大照片','View photograph')+' '+tr(s,8))
   if(!paused)copy.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:670})
  }
  if(i>=4&&i<last){
   panel.style.setProperty('--dissolve',Math.max(0,Math.min(1,(u-.45)*4))*.83)

   const phase=seg[i]+(seg[i+1]-seg[i])*u
   const target=phase*3.5
   if(video.readyState>=1){
    if(manual||Math.abs(video.currentTime-target)>.30)video.currentTime=target
    if(run&&!paused){video.playbackRate=Math.max(.25,(seg[i+1]-seg[i])*3.5/s[10]);if(video.paused)video.play().catch(()=>{})}
   }
   if(video.error)video.poster='frames/'+Math.round(phase)+'.jpg'
  }else video.pause()
 }
 function tick(now){
  if(!alive||!run)return
  if(document.hidden||dlg.open){toggle(false);return}
  seek((now-origin)/1000)
  let next=spacing*(active+parseFloat(panel.style.getPropertyValue('--pass'))*(active===last?.23:1))
  scrollTo({top:next,behavior:'instant'})
  if(time>=total)toggle(false);else run=requestAnimationFrame(tick)
 }
 function go(i){
  toggle(false);i=Math.max(0,Math.min(last,i));scrollTo({top:i*spacing,behavior:'instant'});seek(starts[i],true);toggle(false)
 }
 function fromScroll(){
  anim=0;if(!alive||run)return
  let f=Math.max(0,Math.round(scrollY)/spacing),idx=Math.min(last,Math.floor(f+.001))
  if(idx===last&&time>=total)return
  seek(starts[idx]+Math.max(0,f-idx)*scenes[idx][10],true)
 }
 function onScroll(){if(!anim&&!run)anim=requestAnimationFrame(fromScroll)}
 function pause(){if(run)toggle(false)}
 function resize(){size();if(!run)onScroll()}
 function onKey(e){if(dlg.open||e.target.matches('input,select')||scrollY>spacing*(last+.22))return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1))}
  if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key))pause()
 }
 function exit(){alive=false;toggle(false);cancelAnimationFrame(anim);video.removeAttribute('src');video.load();ro.disconnect()}
 video.onloadedmetadata=()=>{if(alive)seek(time,true)}
 play.onclick=()=>{if(run)pause();else{if(time>=total)go(0);toggle(true)}}
 keys.forEach((k,i)=>k.onclick=()=>go(i))
 $('.toMap').onclick=()=>{pause();campusIndex=active<4?5:Math.max(0,Math.round(seg[active]));unmount();scrollTo(0,0);campusMap(true);$('.backStory').focus({preventScroll:true})}
 print.onclick=()=>{
  pause();const s=scenes[active]
  modal(tr(s,8),`<figure class="archiveStill"><img src="${s[7]}" alt="${tr(s,8)}"><figcaption>${s[0]}　·　${tr(s,1)}</figcaption></figure><p>${tr(s,5)}</p><a href="${active<4?'https://ash.ascdc.sinica.edu.tw/':'https://anniversary.sec.sinica.edu.tw/tpe70/'}">${t('中央研究院影像史料','Academia Sinica archives')} ↗</a>`)
 }
 $('.landCompare').onclick=()=>{pause();$('.compareValley').scrollIntoView({behavior:paused?'instant':'smooth'})}
 $('#goFirst').onclick=()=>go(0)
 $('.views input').oninput=e=>$('.compareValley .thenNow').style.setProperty('--pos',e.target.value+'%')
 const ro=new ResizeObserver(size);ro.observe(panel)
 for(let [k,fn] of [['scroll',onScroll],['wheel',pause],['touchstart',e=>{if(!play.contains(e.target))pause()}],['resize',resize],['keydown',onKey],['motionChange',pause],['blur',pause]]){
  window.addEventListener(k,fn,{passive:k!=='keydown'});cleanup.push(()=>window.removeEventListener(k,fn))
 }
 cleanup.push(exit)
 size();go(reset?0:savedScene);if(reset&&!paused)toggle(true)
}
