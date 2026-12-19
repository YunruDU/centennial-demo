/* A single continuous walkthrough. Photos retain their original frames in the viewer. */
let savedScene=0
function campusWalk(reset){
 const h='assets/img/history/',r=db.campus,z=(i)=>h+i+'.jpg'
 const scenes=[
 ['1928 — 2028','百年院區','A century of places','百年院區','A Century of Places','四分溪畔，山與書之間。','Follow a collection of books across the sea to the hills of Nangang.',r[2].image,'1961 年南港院區全景','Nangang in 1961',7],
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
 main.innerHTML=`<section class="folioWalk" aria-label="${label('campus')}">
 <div class="folioStage">
 <button class="folioImage"></button>
 <div class="folioCopy" aria-live="polite"></div>
 </div>
 <nav class="folioRail" aria-label="${t('年代','Years')}"><button class="folioPrev" aria-label="${t('上一幕','Previous')}">←</button>
 <div class="folioDates">${scenes.map((s,i)=>`<button data-scene="${i}" aria-label="${s[0]} ${tr(s,3)}">${i?s[0]:t('序','Intro')}</button>`).join('')}</div>
 <button class="folioNext" aria-label="${t('下一幕','Next')}">→</button></nav></section>
 <section class="blueStudy">
 <div><small>1954　—　${t('今日','Today')}</small><h2>${t('山谷裡的研究院','Building Nangang')}</h2>
 <p>${t('從四分溪旁的第一座庫房開始，看圖書館、實驗室與研究大樓在山谷裡逐一落成。','Watch the campus rise from a storehouse beside Sifen Creek to a valley of libraries and laboratories.')}</p>
 <button class="toMap">${t('探索 3D 院區','Explore in 3D')}　↗</button></div>
 <figure><video controls playsinline muted preload="none" poster="frames/5.jpg" src="campus-build.mp4" aria-label="${t('南港院區建築變遷動畫，無聲','Nangang campus growth, silent')}"></video><figcaption>${t('建築變遷示意　·　部分位置及年代為推估','Illustration · Some positions and dates are approximate')}</figcaption></figure></section>
 <section class="compareValley"><p class="geoCredit">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Mapzen Terrain Tiles　/　<a href="https://yunrudu.github.io/openhouse-demo/3D%E5%9C%B0%E5%9C%96/index.html">${t('院區地圖底本','Map reference')}</a>　/　<a href="https://95th.ihp.sinica.edu.tw/ihp95th/buildings">${t('史語所建築地景','IHP building history')}</a></p><div class="thenNow"><div class="ridgeIntro"><h2>${t('同一座山谷，兩個年代','One valley, two eras')}</h2><button id="goFirst">${t('回到起點','Start again')} ↑</button></div><p>${t('左右拖曳分界線，對照 1961 年和今日從不同角度拍攝的南港院區。','Drag the divider to compare two different perspectives on Nangang, in 1961 and today.')}</p><div class="views"><img loading="lazy" src="${pathOf(campus)}" alt="${t('南港院區空拍','Nangang today')}"><img src="${image(records[2])}" alt="${t('1961 年院區','Nangang in 1961')}"><b>1961</b><b>${t('今日','Today')}</b><i aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${t('調整兩張照片的顯示比例','Compare images')}"></div></div></section>`
 const stage=$('.folioStage'),copy=$('.folioCopy'),print=$('.folioImage'),dates=$('.folioDates'),keys=[...dates.children],movie=$('.blueStudy video')
 let active=-1,run=0
 function tr(s,k){return t(s[k],s[k+1])}
 function pause(){clearTimeout(run);run=0;const b=$('.folioAuto');if(b)b.textContent=t('自動播放','Play')}
 function go(n,auto=false){
  if(!auto)pause()
  active=savedScene=(n+scenes.length)%scenes.length
  const i=active,s=scenes[i]
  stage.classList.toggle('cover',!i)
  keys.forEach((k,j)=>k.setAttribute('aria-current',i===j?'step':'false'))
  dates.scrollLeft=keys[i].offsetLeft-(dates.clientWidth-keys[i].offsetWidth)/2
  print.innerHTML=`<img src="${s[7]}" alt=""><span>${tr(s,8)}　＋</span>`
  print.setAttribute('aria-label',t('放大照片','View photograph')+' '+tr(s,8))
  copy.innerHTML=i?`<div class="folioKicker">${label('campus')}　 /　${tr(s,1)}</div><div class="folioYear">${s[0]}</div><h2>${tr(s,3)}</h2><p>${tr(s,5)}</p><button class="folioAuto">${auto&&i<last?t('暫停','Pause'):t('自動播放','Play')}</button>`:`<div class="folioKicker">1928　—　2028</div><h1>${tr(s,3)}</h1><p>${tr(s,5)}</p><button class="folioBegin">${t('走進院史','Begin the story')}　→</button>`
  if(!i)$('.folioBegin').onclick=()=>{go(1,!paused);$('.folioAuto').focus({preventScroll:true})}
  else $('.folioAuto').onclick=()=>{if(run)pause();else{go(i===last?1:i,true);$('.folioAuto').focus({preventScroll:true})}}
  if(auto&&i<last)run=setTimeout(()=>{let focused=document.activeElement===$('.folioAuto');run=0;go(i+1,true);if(focused)$('.folioAuto').focus({preventScroll:true})},10000)
 }
 keys.forEach((k,i)=>k.onclick=()=>go(i))
 $('.folioNext').onclick=()=>go(active+1)
 $('.folioPrev').onclick=()=>go(active-1)
 $('.toMap').onclick=()=>{campusIndex=5;unmount();scrollTo(0,0);campusMap(true);$('.backStory').focus({preventScroll:true})}
 function key(e){if(dlg.open||e.target.matches('input,video')||stage.getBoundingClientRect().bottom<100)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1))}}
 function scroll(){if(stage.getBoundingClientRect().bottom<innerHeight*.4)pause()}
 window.addEventListener('keydown',key);window.addEventListener('scroll',scroll);window.addEventListener('blur',pause)
 cleanup.push(()=>{pause();movie.pause();window.removeEventListener('keydown',key);window.removeEventListener('scroll',scroll);window.removeEventListener('blur',pause)})
 print.onclick=()=>{
  pause();const s=scenes[active]
  modal(tr(s,8),`<figure class="archiveStill"><img src="${s[7]}" alt="${tr(s,8)}"><figcaption>${active?s[0]:'1961'}　·　${tr(s,1)}</figcaption></figure><p>${tr(active?s:scenes[6],5)}</p><a href="${active&&active<4?'https://ash.ascdc.sinica.edu.tw/':'https://anniversary.sec.sinica.edu.tw/tpe70/'}">${t('中央研究院影像史料','Academia Sinica archives')} ↗</a>`)
 }
 $('#goFirst').onclick=()=>{go(0);scrollTo(0,0);$('.folioBegin').focus({preventScroll:true})}
 $('.views input').oninput=e=>$('.compareValley .thenNow').style.setProperty('--pos',e.target.value+'%')
 go(reset?0:savedScene)
 if(!reset) $('.blueStudy').scrollIntoView({block:'center',behavior:'instant'})
}
