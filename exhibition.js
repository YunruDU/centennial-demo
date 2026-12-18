function exhibitAbout(direct=false){
 const captions=[t('院長的話','President'),t('院史電子書','History'),t('三大學組','Divisions'),t('影音典藏','Films')],book=URL.createObjectURL(new Blob([readingCopy],{type:'text/html;charset=utf-8'}));cleanup.push(()=>URL.revokeObjectURL(book))
 main.innerHTML=`<div class="exhibit">
 <section class="dispatch" id="chapter0">
 <div class="orator"><img src="${pathOf('assets/img/history/event10.jpg')}" alt="${t('陳建仁在中央研究院院長交接典禮致詞','Chen Chien-jen speaking at the presidential handover')}"></div>
 <div class="dispatchCopy">
 <div class="dispatchOver">1928 <i></i> 2028　 /　 ACADEMIA SINICA</div>
 <h1>${t('院長的話','From the <br>President')}</h1>
 <div class="byline">${t('陳建仁','Chen Chien-jen')}<span>${t('中央研究院第十三任院長','13th President of Academia Sinica')}</span></div>
 <p>${t('一項研究，可能要花上幾十年才看得見成果。當社會急需答案時，科學又能如何回應？在創院百年前夕，陳建仁談研究的時間，也談研究者的責任。','Research can take decades. What can science offer when society needs answers now? As the centennial approaches, Chen Chien-jen reflects on the time discovery takes and the responsibilities of researchers.')}</p>
 <button class="openDispatch" data-president><i>→</i>${t('閱讀交接專題','Read the feature')}</button>
 </div>
 <div class="dispatchDate"><span>2026.06.18</span>　 ${t('南港　院長交接典禮','Nangang · Presidential handover')}</div>
 </section>
 <nav class="chapters">${captions.map((c,j)=>`<button data-hop="${j}" aria-label="0${j+1} ${c}"><em>0${j+1}</em><span>${c}</span></button>`).join('')}</nav>
 <section class="reading" id="chapter1"><div class="leaflet"><div class="rubric">02　 /　 1928 — 2028</div><h2>${captions[1]}</h2>
 <p>${t('從蔡元培的特任狀，翻到四分溪畔的第一批館舍。十四個片段，讀一座研究院的百年。','From the appointment of our first president to the first buildings by Sifen Creek, explore fourteen moments in a century of research.')}</p>
 <div class="folioActions"><a class="goldAction" href="${book}" target="_blank" rel="noopener">${t('閱讀試閱本','Read preview')} <i>→</i></a><a href="${book}" download="Sinica-History.html">${t('下載電子書','Download')} ↓</a></div></div>
 <div class="bookStage"><div class="spread" role="group" aria-label="${t('百年影像選輯，點擊左右頁翻閱','Select the left or right page to turn')}"></div>
 <div class="leafNav"><button aria-label="${t('上一張','Previous')}" data-leaf="-1">←</button><output></output><button aria-label="${t('下一張','Next')}" data-leaf="1">→</button></div></div></section>
 <section id="chapter2" aria-label="${captions[2]}"></section>
 <section class="filmhouse" id="chapter3"><video muted playsinline loop preload="none" poster="${pathOf(campus)}" src="${pathOf('Sinica100.mp4')}"></video><div><div class="rubric">04　 /　 ${captions[3]}</div><h2>${t('鏡頭裡的中研院','Academia Sinica on film')}</h2><button class="goldAction" data-localfilm>▷　${t('播放百年短片','Centennial short')}</button><button class="goldAction" data-do="film">${t('形象影片','Institutional film')} · YouTube</button>${filmCuts()}</div></section></div>`
 const chapters=[...main.querySelectorAll('.exhibit>section')],tabs=[...main.querySelectorAll('[data-hop]')];
 const bar=$('header'),menu=$('.chapters'),trigger=document.createElement('button')
 menu.id='sectionNav';menu.setAttribute('aria-label',t('百年中研章節','About sections'))
 trigger.className='quickJump';trigger.setAttribute('aria-controls',menu.id);trigger.textContent=t('章節 ⌄','Explore ⌄')
 bar.querySelector('nav').setAttribute('aria-label',t('全站導覽','Main navigation'));bar.after(menu);bar.querySelector('.actions').prepend(trigger)
 function expand(open){menu.classList.toggle('expanded',open);trigger.setAttribute('aria-expanded',String(open))}
 expand(false)
 trigger.onclick=()=>{expand(!menu.classList.contains('expanded'));if(menu.classList.contains('expanded'))menu.querySelector('[aria-current="step"]')?.focus({preventScroll:true})}
 const dismiss=e=>{if(!trigger.contains(e.target)&&!menu.contains(e.target))expand(false)}
 const esc=e=>{if(e.key==='Escape'&&menu.classList.contains('expanded')){expand(false);trigger.focus()}}
 document.addEventListener('pointerdown',dismiss);document.addEventListener('focusin',dismiss);document.addEventListener('keydown',esc)
 cleanup.push(()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('focusin',dismiss);document.removeEventListener('keydown',esc);trigger.remove();menu.remove()})
 tabs.forEach((b,j)=>b.onclick=()=>{if(menu.classList.contains('expanded'))trigger.focus({preventScroll:true});expand(false);scrollTo({top:j?scrollY+chapters[j].getBoundingClientRect().top-bar.offsetHeight:0,behavior:paused?'instant':'smooth'})})
 const narrow=matchMedia('(max-width:1020px), (max-height:440px)')
 const adjust=()=>{expand(false);mark()}
 const toStart=e=>{
  if(e.target.closest('a[href="#about"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();expand(false);scrollTo({top:0,behavior:paused?'instant':'smooth'})
  }
 }
 document.addEventListener('click',toStart)
 cleanup.push(()=>document.removeEventListener('click',toStart))
 let previous=-1;
 narrow.addEventListener('change',adjust);addEventListener('resize',mark)
 cleanup.push(()=>{narrow.removeEventListener('change',adjust);removeEventListener('resize',mark)})
 function mark(){let n=0;chapters.forEach((c,j)=>{if(c.getBoundingClientRect().top<innerHeight*.5)n=j});if(scrollY+innerHeight>=document.body.scrollHeight-5)n=3;
 if(n!==previous){tabs.forEach((b,j)=>b.setAttribute('aria-current',n===j?'step':'false'));previous=n;menu.style.setProperty('--step',n);trigger.textContent=t('章節 ','§ ')+pad(n+1)+' ⌄'}}
 mark();addEventListener('scroll',mark,{passive:true});cleanup.push(()=>removeEventListener('scroll',mark))
 let at=0,startX=null;const panel=$('.spread'),output=$('.leafNav output')
 function turn(d){
  const was=panel.querySelector(d>0?'.recto':'.verso')?.cloneNode(true)
  at=(at+d+years.length)%years.length
  const r=years[at],src=pathOf(imagePath(r))
  panel.innerHTML=`<button class="verso" aria-label="${t('上一個年代','Previous date')}"><small>ACADEMIA SINICA</small><b>${r[0]}</b><strong>${t(r[4],r[5])}</strong><span>${t(r[6],r[7])}</span><em>${pad(2*at+1)}</em></button><button class="recto" aria-label="${t('下一個年代','Next date')}"><small>${t('百年影像選輯','A CENTURY IN PICTURES')}</small><img src="${src}" alt="${t(r[9],r[10])}"><span>${t(r[9],r[10])}</span><em>${pad(2*at+2)}</em></button>`
  output.textContent=pad(at+1)+'　/　'+years.length
  if(was&&!paused&&panel.animate){
   const leaf=document.createElement('div');leaf.className='turnLeaf '+(d>0?'forward':'backward');leaf.inert=true
   const other=panel.querySelector(d>0?'.verso':'.recto').cloneNode(true)
   leaf.append(was,other);panel.append(leaf)
   leaf.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+(-180*d)+'deg)'}],{duration:800,easing:'cubic-bezier(.29,.04,.22,1)',fill:'forwards'}).onfinish=()=>leaf.remove()
  }
 }
 turn(0);observatory(direct);mark()
 const moveLeaf=d=>{turn(d);panel.querySelector(d>0?'.recto':'.verso').focus({preventScroll:true})}
 panel.onclick=e=>{if(e.target.closest('button'))moveLeaf(e.target.closest('.verso')?-1:1)}
 panel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();moveLeaf(e.key==='ArrowLeft'?-1:1)}}
 panel.ontouchstart=e=>startX=e.touches[0].clientX
 panel.ontouchend=e=>{if(startX==null)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>50){if(e.cancelable)e.preventDefault();turn(dx<0?1:-1)}startX=null}
 main.querySelectorAll('[data-leaf]').forEach(b=>b.onclick=()=>turn(+b.dataset.leaf))
 const film=$('.filmhouse video');
 const resumeFilm=()=>{if(paused||dlg.open||film.getBoundingClientRect().top>=innerHeight)film.pause();else film.play().catch(()=>{})}
 dlg.addEventListener('close',resumeFilm);window.addEventListener('motionChange',resumeFilm);
 cleanup.push(()=>{dlg.removeEventListener('close',resumeFilm);window.removeEventListener('motionChange',resumeFilm)})
 const watch=new IntersectionObserver(es=>es.forEach(({target:x,isIntersecting:on})=>{if(x===film){if(on&&!paused)film.play().catch(()=>{});else film.pause();return}if(!on)return;watch.unobserve(x);if(x.matches('.model')){try{cleanup.push(sculpture(x,Number(x.className.match(/obj(\d+)/)[1])))}catch{}}
 else x.classList.add('inView')}))
 main.querySelectorAll('.leaflet,.bookStage,.model,.filmhouse video').forEach(x=>watch.observe(x))
 $('[data-localfilm]').onclick=()=>{film.pause();modal(t('百年短片','Centennial short'),'<video controls playsinline autoplay style="width:100%;max-height:65vh" src="'+pathOf('Sinica100.mp4')+'"></video>')}
 cleanup.push(()=>{watch.disconnect();film.pause()})
}
function homeGuide(){
 const links=[['.research',t('三大學組','Divisions')],['.discover',label('contributions')],['.feature',t('形象影片','Film')],['.events',t('近期活動','Upcoming events')],['.news',label('news')]]
 const panel=document.createElement('button');panel.className='quickJump';panel.textContent=t('章節 ☷','Explore ☷');$('header .actions').prepend(panel);cleanup.push(()=>panel.remove())
 panel.onclick=()=>{main.dispatchEvent(new Event('jumpHome'));modal(t('首頁章節','Explore the homepage'),'<div class="jumpMenu">'+links.map(([s,l],j)=>'<button data-jump="'+s+'"><small>0'+(j+1)+'</small>'+l+'　↓</button>').join('')+'</div><div class="menu">'+nav()+'</div>')
 dlg.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{dlg.close();let x=main.querySelector(b.dataset.jump).closest('section');window.scrollTo({top:scrollY+x.getBoundingClientRect().top-$('header').offsetHeight,behavior:'instant'});x.tabIndex=-1;x.focus({preventScroll:true})})}
}
function featurePage(){
 const items={
 events:['04','assets/img/photos/campus-lawn.jpg','與中研院共度百年','Celebrate with us'],
 news:['05','assets/img/photos/lecture-hall.jpg','院慶動態與公告','Centennial announcements'],
 campus:['06',campus,'沿著四分溪，走進南港','Nangang along Sifen Creek'],
 links:['07','hall.webp','走出院門，探索更多','Explore our partners'],
 gifts:['08','assets/img/gifts/tote-navy-front.svg','把百年記憶帶回家','A piece of the centennial']
 }
 const [num,pic,zh,us]=items[page],hero=$('.page')
 hero.insertAdjacentHTML('afterbegin','<img class="featureImage" alt="" src="'+pathOf(pic)+'"><span class="folioNum">'+num+'</span>')
 hero.querySelector('.kicker').textContent='1928 — 2028　 /　 '+(en?'ACADEMIA SINICA':names[page][1].toUpperCase())
 hero.querySelector('p').textContent=t(zh,us)
 if(page==='events')hero.querySelector('h1').textContent=t('百年院慶系列活動','Centennial events')
 if(['events','gifts','news'].includes(page))$('.tools').insertAdjacentHTML('afterend','<p class="disclaimer">'+t('規劃示例，請以本院正式公告為準。','Preview only. Refer to official announcements for confirmed details.')+'</p>')
 if(page==='links'){
 const captions=[['查閱院史文獻與典藏影像。','Browse archival records and photographs.'],['在老照片裡尋找南港的變化。','Trace seven decades in Nangang.'],['探索開放日的實驗室與導覽活動。','Plan a visit to the labs on Open House day.'],['聽研究者談發現的過程。','Meet our researchers and their discoveries.'],['了解唐獎的提名與評選方式。','Learn how Tang Prize laureates are selected.'],['查詢院務資訊與最新研究。','Explore the Academy and its research.']]
 main.querySelectorAll('.paper .card').forEach((a,j)=>{a.target='_blank';a.rel='noopener';a.insertAdjacentHTML('beforeend','<span class="desc">'+t(...captions[j])+'　→</span>');a.setAttribute('aria-label',a.textContent+t('（另開視窗）',' (new tab)'))})
 }
}
function readDispatch(){
 const pages=[
 ['現場','Handover','一方印信，兩代院長','A seal changes hands','event5','廖俊智與陳建仁交接，蕭美琴副總統監交。','Vice President Hsiao Bi-khim witnesses the handover from James Liao to Chen Chien-jen.',
 '2026 年 6 月 18 日，廖俊智與陳建仁在南港交接院務。臺上，兩位院長共同捧著繫上紅綵的印信。再過兩年，中研院就要迎來創院百年。','On June 18, 2026, James Liao and Chen Chien-jen held the red-ribboned seal together on stage in Nangang. The Academy’s centennial was just two years away.',
 '陳建仁在致詞時特別感謝歷任院長、院士與全院同仁。一項研究能夠持續多年，靠的是學者一代代接手，也靠行政與技術團隊長年的支持。','Chen thanked past presidents, academicians and colleagues. Research spanning decades depends on successive generations of scholars and the sustained work of administrative and technical teams.'],
 ['研究','Research','給問題足夠的時間','Time to follow a question','event13','陳建仁代表院內同仁致贈紀念品給廖俊智。','Chen presents Liao with a gift on behalf of colleagues at the Academy.',
 '廖俊智回顧任內十年，談到研究人員的考核與升等。如何衡量一項成果，會影響學者願不願意把時間投入艱難的問題。原創性與長期貢獻，因而成為他推動制度調整的重點。','Looking back on a decade in office, Liao described changes to promotion and evaluation. How work is assessed shapes which problems researchers choose to pursue. He placed particular weight on originality and lasting contributions.',
 '陳建仁接著談到自由探索。他希望人文社會科學與自然科學都能長期發展，讓研究者有餘裕追問那些前景可期、答案卻還不明朗的問題。','Chen called for sustained support for the humanities and social sciences alongside the natural sciences, giving scholars room to explore promising questions whose answers are still uncertain.'],
 ['展望','Outlook','當社會需要答案','When society needs answers','campus','臺北南港院區空拍。','The Nangang campus in Taipei, seen from above.',
 '陳建仁是流行病學家，長年研究烏腳病、慢性砷中毒，以及肝炎病毒與肝癌的關聯。從人群中找出疾病的線索，再把證據帶進公共衛生決策，是他熟悉的研究路徑。','An epidemiologist, Chen has studied blackfoot disease, chronic arsenic poisoning and the link between hepatitis viruses and liver cancer. Translating population-level evidence into public health decisions is familiar ground for him.',
 '在交接典禮上，他也提到高齡化、氣候變遷與能源轉型。面對這些問題，他期盼中研院能讓不同領域的學者一起工作，提供政策所需的科學證據，也培養下一代接續研究的人。','At the ceremony he singled out population ageing, climate change and the energy transition. He wants researchers across disciplines to build an evidence base for policy while training the next generation.']
 ]
 let at=0
 dlg.innerHTML=`<article class="dispatchStory"><div class="storyTop"><span>ACADEMIA SINICA　 /　 ${t('院長的話','President')}</span><button class="storyExit" aria-label="${t('關閉','Close')}" data-do="close">×</button></div><div class="storyGrid"></div><div class="storySteps">${pages.map((p,j)=>`<button data-page="${j}"><i>0${j+1}</i> ${t(p[0],p[1])}</button>`).join('')}<button class="storyNext"></button></div></article>`
 const grid=dlg.querySelector('.storyGrid'),next=dlg.querySelector('.storyNext'),tabs=dlg.querySelectorAll('[data-page]')
 function set(j){
  at=j;const r=pages[j]
  grid.innerHTML=`<figure><img src="${pathOf(r[4]==='campus'?'assets/img/photos/campus-aerial.jpg':'assets/img/history/'+r[4]+'.jpg')}" alt="${t(r[5],r[6])}"><figcaption>${t(r[5],r[6])}　© ${t('中央研究院','Academia Sinica')}</figcaption></figure><div class="storyCopy" aria-live="polite"><small>2026.06.18　 /　 ${t('交接專題','Handover feature')}</small><h2 id="dt">${t(r[2],r[3])}</h2><p>${t(r[7],r[8])}</p><p>${t(r[9],r[10])}</p>${ext('https://www.sinica.edu.tw/news_content/55/3832',t('取材自院方交接報導 ↗','Based on the Academy report ↗'))}</div>`
  tabs.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)))
  next.textContent=j===2?t('返回 ×','Close ×'):t('下一篇 →','Next →')
  dlg.scrollTop=0
 }
 tabs.forEach((b,k)=>b.onclick=()=>set(k))
 next.onclick=()=>at===2?dlg.close():set(at+1)
 const key=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();set((at+(e.key==='ArrowRight'?1:2))%3)}}
 dlg.addEventListener('keydown',key);dlg.addEventListener('close',()=>dlg.removeEventListener('keydown',key),{once:true})
 set(0);dlg.showModal();dlg.querySelector('.storyExit').focus({preventScroll:true})
}
