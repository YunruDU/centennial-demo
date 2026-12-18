const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),as='https://www.sinica.edu.tw/',photos='assets/img/photos/',pad=n=>String(n).padStart(2,'0');
let en=document.documentElement.lang==='en'||new URLSearchParams(location.search).get('lang')==='en',page,slide=0,raf,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,filter='',term='',found=[],originSearch=null;
const t=(a,b)=>en?b:a, v=x=>typeof x==='object'?x[en?'en':'zh']:x||'';
const names={about:['百年中研','About'],chronicle:['百年大事記','Milestones'],contributions:['百大貢獻','100 Contributions'],events:['系列活動','Events'],news:['最新消息','News'],campus:['百年院區','Campus'],gifts:['百年禮品','Gifts'],links:['相關連結','Resources']};
const label=k=>t(...names[k]),tags={life:['生命科學','Life Sciences'],math:['數理科學','Mathematics & Physical Sciences'],humanities:['人文社會科學','Humanities & Social Sciences'],seminar:['講座論壇','Talks'],exhibition:['展覽','Exhibitions'],celebration:['慶典','Celebrations']};
const icons={search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 6 6"/>',globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22"/>',menu:'<path d="M1 6H23M1 12H23M1 18H23"/>',play:'<path d="M6 3L21 12 6 21Z"/>',prev:'<path d="m15 4-8 8 8 8"/>',next:'<path d="m9 4 8 8-8 8"/>',close:'<path d="M5 5L19 19M19 5L5 19"/>',facebook:'<circle cx="12" cy="12" r="10"/><path d="M13 22V9Q13 6 17 7M9 12H16" stroke-width="2.4"/>',instagram:'<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="5"/><circle cx="18" cy="6" r=".6"/>',youtube:'<rect x="1" y="5" width="22" height="14" rx="4"/><path d="M10 9L15 12 10 15Z"/>'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>',btn=(key,title,cls='')=>'<button class="'+cls+'" data-do="'+key+'" aria-label="'+title+'">'+icon(key)+'</button>',nav=n=>Object.keys(names).slice(0,n).map(k=>'<a class="'+(k===page?'active':'')+'" href="#'+k+'">'+label(k)+'</a>').join('');
const brand=()=>'<a href="#home" class="brand"><img src="logo.png" alt="'+t('中央研究院首頁','Academia Sinica home')+'"><img src="logo.png" alt=""></a>';
const note=()=>t('概念展示版｜活動、消息、研究選題及禮品均為示意，請以本院正式公告為準。','Concept preview. Events, news, research selections and gifts are illustrative.');
const ext=(url,name)=>'<a href="'+url+'" target="_blank" rel="noopener" aria-label="'+name+t('（另開視窗）',' (new tab)')+'">'+name+'</a>';
function frame(){
document.documentElement.lang=t('zh-Hant','en');$('#skip').textContent=t('跳至主要內容','Skip to content');
document.title=t('【示意站】','[Demo] ')+(page==='home'?'':label(page)+' | ')+t('中央研究院百年院慶','Academia Sinica Centennial');
$('header').innerHTML=brand()+'<nav>'+nav()+'</nav><div class="actions">'+btn('search',t('全站搜尋','Search'))+'<button class="lang" data-do="lang">'+icon('globe')+t('EN','中文')+'</button>'+btn('menu',t('選單','Menu'))+'</div>';
$('header .brand').insertAdjacentHTML('beforeend','<span class="demoMark">'+t('示意站','DEMO')+'</span>');
$('footer').innerHTML='<div class="row">'+brand()+'<div class="social">'+[['facebook','https://www.facebook.com/sinicaedu/'],['instagram','https://www.instagram.com/academiasinica_official/'],['youtube','https://www.youtube.com/channel/UCPk594oZYMU4Eak7By5wHyQ']].map(([k,u])=>'<a href="'+u+'" aria-label="'+k+'">'+icon(k)+'</a>').join('')+'<button data-do="lang">'+t('EN','中文')+'</button><button data-do="motion">'+motionLabel()+'</button></div></div><nav>'+nav()+'</nav><small>'+note()+'<br>Academia Sinica · '+t('臺北市南港區研究院路二段128號','128 Academia Road, Section 2, Nangang, Taipei, Taiwan')+'</small>';
 const socials=document.createElement('div');socials.className='headSocial';document.querySelectorAll('footer .social a').forEach(a=>socials.append(a.cloneNode(true)));$('header .actions').append(socials);
 main.dataset.route=page;
 if(entryList&&page===initialPage){
  const box=document.createElement('details');box.className='allPages';
  box.innerHTML='<summary>'+t('逐篇閱讀','Read individual entries')+'</summary><ol>'+db[page].map(x=>'<li><a href="'+routeMap[page]+'-'+x.id+(en?'-en':'')+'.html"></a></li>').join('')+'</ol>';
  box.querySelectorAll('a').forEach((a,i)=>a.textContent=v(db[page][i].title));$('footer').prepend(box)
 }
 const switchLink=document.createElement('a');switchLink.href=routeFile(page,!en);switchLink.textContent=t('English','繁體中文');$('footer').append(switchLink)

}
function motionLabel(){return paused?t('開啟動態','Enable motion'):t('暫停動態','Pause motion')}
const eras=[
['c1928','1928','創院','Founding','一紙任命令','A letter of appointment','蔡元培出任首任院長。6 月 9 日，第一次院務會議在上海召開，宣布中央研究院成立。','Academia Sinica announced its founding at its first meeting in Shanghai on June 9, with Cai Yuanpei as president.'],
['c1949','1949','遷臺','Taiwan','楊梅的倉庫','A warehouse in Yangmei','遷臺之初，史語所租用楊梅車站附近的倉庫，安放兩千多箱圖書與文物。','After moving to Taiwan, the Institute of History and Philology stored over 2,000 crates of books and artifacts in Yangmei.'],
['c1954','1954','建院','Nangang','南港建院','Building in Nangang','這年夏天，南港院區的首批房舍在四分溪畔落成。','The first buildings on the Nangang campus were completed in the summer of 1954.'],
['c1961','1961','南港全景','Panorama','山腳下的院區','A campus in the valley','山坡、田野與低矮的館舍，構成早期南港院區的輪廓。','Fields and low buildings traced the outlines of the early campus in Nangang.'],
['c1984','1984','物理館','Physics','物理館落成','The Physics Building','繼數學館、化學館之後，南港院區又添一座研究館舍。','The Physics Building joined the mathematics and chemistry buildings on the Nangang campus.'],
['','2028','百年院慶','Centennial','今日南港院區','Nangang today','','']
];
const archive=i=>db.chronicle.find(x=>x.id===eras[i][0]);
const campus=photos+'campus-aerial.jpg';
function tick(){if(!$('.clock'))return;let s=Math.max(0,Math.floor((Date.parse('2028-06-09T00:00:00+08:00')-Date.now())/1000));$('.clock').innerHTML=s?'<small>'+t('院慶倒數','Countdown')+'</small>'+[86400,3600,60,1].map((d,i)=>'<span><b>'+pad(Math.floor(s/d)%[1e6,24,60,60][i])+'</b>'+t(['天','時','分','秒'][i],['Days','Hrs','Min','Sec'][i])+'</span>').join(''):t('百年院慶','Centennial')}
setInterval(tick,1000);
const meta=x=>[v(x.time),x.tag?t(...tags[x.tag]):''].filter(Boolean).join(' · '),pic=x=>'<span class="pic"><img loading="lazy" alt="" src="'+x.image+'"></span>';
function card(x,k){
let b='<button class="card" data-id="'+x.id+'">',tag='<span class="tag">'+meta(x)+'</span>',title='<span class="title">'+v(x.title)+'</span>';
if(k==='news')return '<button class="line" data-id="'+x.id+'">'+pic(x)+'<time>'+x.time+'</time>'+title+icon('next')+'</button>';
if(['chronicle','campus'].includes(k))return b+tag+pic(x)+'<span>'+title+'<span class="desc">'+v(x.body)+'</span></span></button>';
return b+pic(x)+tag+title+'<span class="desc">'+v(x.body)+'</span></button>'}
const heading=k=>'<div class="row"><div><div class="kicker">'+t(names[k][1].toUpperCase(),'ACADEMIA SINICA')+'</div><h2>'+label(k)+'</h2></div><a class="outline" href="#'+k+'">'+t('查看全部','View all')+'</a></div>';
const group=(k,list)=>'<div class="'+(['chronicle','campus'].includes(k)?'history':k==='news'?'':'grid')+' '+k+'">'+list.map(x=>card(x,k)).join('')+'</div>';
const block=(k,cl)=>'<section class="'+cl+'">'+(k==='events'?heading(k).replace('<h2>'+label(k),'<h2>'+t('近期活動','Upcoming events')):heading(k))+group(k,db[k].slice(0,3))+'<p style="margin-top:30px;font-size:.9rem">'+t('示意內容，請以正式公告為準。','Illustrative selection for this preview.')+'</p></section>';
const searchable=Object.entries(db).flatMap(([k,arr])=>arr.map(x=>({...x,k})));
function matches(x,q){return [x.title,x.body,x.time,x.year,x.extra,x.org,meta(x),label(x.k||page)].map(v).join(' ').toLowerCase().includes(q.trim().toLowerCase())}
function results(){let list=db[page].filter(x=>(!filter||x.tag===filter)&&matches(x,term));$('#results').innerHTML=list.length?group(page,list):empty();$('.tools')?.querySelectorAll('button').forEach(b=>{b.className=b.dataset.filter===filter?'on':'';b.setAttribute('aria-pressed',b.className==='on')})}
function empty(){return '<p>'+t('找不到符合的內容，請試試其他關鍵字。','No matches. Try another keyword.')+'</p>'}
function article(){

let arr=[['https://ash.ascdc.sinica.edu.tw/',archive(3).image,t('中央研究院院史網','Academia Sinica Archives')],['https://anniversary.sec.sinica.edu.tw/tpe70/',campus,t('院區 70 週年影像展','70 years in Nangang')],['https://openhouse.sinica.edu.tw/',photos+'campus-lawn.jpg',t('院區開放','Open House')],['https://research.sinica.edu.tw/',photos+'lab.jpg',t('研之有物','Research Stories')],['https://www.tang-prize.org/spirit.php?cat=71',photos+'lecture-hall.jpg',t('唐獎・提名及評選','Tang Prize · Selection')],[as,photos+'campus-aerial.jpg',t('中央研究院官網','Academia Sinica')]];
return '<div class="grid">'+arr.map(([u,img,title],i)=>'<a class="card" href="'+(typeof u==='number'?as+t('','en/')+'cl/'+u:u)+'">'+pic({image:img})+'<span class="title">'+(page==='about'?t(...tags[['math','life','humanities'][i]]):title)+'</span>'+(page==='about'?title:'')+'</a>').join('')+'</div>'}
function render(reset=true){
const inGroups=!reset&&page==='about'&&$('#chapter2')?.getBoundingClientRect().top<innerHeight*.45&&$('#chapter2')?.getBoundingClientRect().bottom>innerHeight*.5;unmount();dlg.close();page=location.hash.slice(1)||document.documentElement.dataset.screen;if(!Object.hasOwn(names,page))page='home';
if(reset){term=filter='';slide=0;window.scrollTo(0,0);if(page==='contributions'&&galleryFilter){filter=galleryFilter;galleryFilter=''}}frame();
if(page==='events'){centenaryEvents(reset);return}if(page==='campus'){campusWalk(reset);return}
if(page==='home'){home();homeGuide();return}if(page==='about'){exhibitAbout(inGroups||reset&&new URLSearchParams(location.search).has("divisions"));return}
if(page==='chronicle'||page==='contributions'){showRoom(page==='chronicle',reset);return}
let p=t('輸入關鍵字','Search by keyword');if(page==='chronicle')p=t('輸入年份或關鍵字','Year or keyword');
let filters=[...new Set(db[page]?.map(x=>x.tag).filter(Boolean))];
main.innerHTML='<section class="page"><div class="kicker">'+t(names[page][1].toUpperCase(),'1928 — 2028')+'</div><h1>'+label(page)+'</h1><p>'+(page==='about'?t('走進中央研究院三大學組，認識各研究所與中心。','Explore our institutes and research centers by division.'):page==='links'?'':page==='chronicle'||page==='campus'?t('院史影像選輯，年代與說明以正式院史為準。','Selected photographs from the campus archives.'):note())+'</p></section><section class="paper">'+(db[page]?'<div class="tools">'+(filters.length?['',...filters].map(k=>'<button data-filter="'+k+'">'+(k?t(...tags[k]):t('全部','All'))+'</button>').join(''):'')+'<input type="search" aria-label="'+p+'" placeholder="'+p+'"></div><div id="results" aria-live="polite"></div>':article())+'</section>'+(page==='about'?'<section class="feature"><h2>'+label('campus')+'</h2><div class="social"><a class="outline" href="#campus">'+t('院區今昔','Then and now')+'</a><button class="outline" data-do="film">'+t('觀看形象影片','Watch the film')+'</button></div></section>':'');
let bg={events:photos+'campus-lawn.jpg',news:photos+'lecture-hall.jpg',contributions:photos+'lab.jpg',chronicle:archive(3).image,about:campus,campus:campus,gifts:'assets/img/gifts/tote-navy-front.svg',links:'hall.webp'};$('.page').style.setProperty('--back','url('+bg[page]+')');featurePage();if(db[page]){$('.tools input').value=term;$('.tools input').oninput=e=>{term=e.target.value;results()};results()}}
function modal(title,body){dlg.innerHTML=btn('close',t('關閉','Close'),'circle close')+'<div class="inside"><h2 id="dt">'+title+'</h2>'+body+'</div>';if(!dlg.open)dlg.showModal();dlg.scrollTop=0;dlg.querySelector('input, .close').focus()}
dlg.onclose=()=>{if(!dlg.open)dlg.innerHTML=''};
function search(q=''){originSearch=q;modal(t('全站搜尋','Search'),'<input type="search" aria-label="'+t('關鍵字','Keywords')+'" placeholder="'+t('搜尋研究、活動、年份…','Research, events, years…')+'"><div id="hits"></div>');let input=dlg.querySelector('input');input.value=q;input.focus();input.oninput=()=>{originSearch=input.value;found=searchable.filter(x=>matches(x,input.value));$('#hits').innerHTML=found.map(x=>'<button class="hit" data-id="'+x.id+'"><small>'+label(x.k)+'</small>'+v(x.title)+'</button>').join('')||empty()};input.oninput()}
const questions=[['島嶼之間隔著海，語言裡卻留有親緣線索。比較不同族語裡相同意思的詞，哪些聲音會有規律地一起改變？','Across islands, related words preserve shared history. Which sounds change together in a predictable way?'],['兩個分子相遇時，碰撞角度和能量如何影響最後生成的物質？','When molecules collide, how do energy and angle affect what forms?'],['病毒表面的哪些構造會被抗體辨識？這些線索能幫助研究者挑選疫苗的目標。','Which structures on a virus do antibodies recognize? The answer helps researchers select vaccine targets.'],['同一座聚落，在不同年代的地圖和契約裡可能有不同名字。把分散的史料放在一起，才能追索地名與土地的變化。','A settlement may appear under different names in contracts and maps. Reading them together traces changes in land use.'],['同一次地震的波，為何在不同測站出現的時間不一樣？時間差能幫助描繪地底構造。','Differences in seismic arrival times help map structures underground.'],['細胞表面的醣鏈像一組辨識訊號。改變其中一個分支，蛋白質還能辨認它嗎？','If one branch of a cell-surface sugar chain changes, will the same protein still recognize it?'],['同一個詞在不同朝代有哪些意思？跨書檢索後，還能回到原文比較前後語境。','How did a word change over centuries? Searching across books lets readers compare each occurrence in context.'],['多座望遠鏡同時接收來自遠方的微弱電波。比對訊號抵達的時間差，就能看見單一望遠鏡難以分辨的細節。','Combining radio signals recorded at separated telescopes reveals finer details than a single dish can resolve.'],['同一片林地每年都回去看，才有機會分辨一次風災的影響與長期的生態變化。','Returning to the same plot each year helps separate storm damage from long-term ecological change.']];
function detail(id){let x=searchable.find(z=>z.id===id),back=$('#hits')!==null;
if(x.id==='k008')return modal(v(x.title),'<img style="max-height:35svh;object-fit:contain" src="'+pathOf(x.image)+'" alt="'+v(x.alt)+'"><small>'+ext('https://www.eso.org/public/images/eso1312a/','ALMA · Clem & Adri Bacri-Normier (wingsforscience.com)/ESO')+'</small><p>'+v(x.body)+'</p><p>'+v(x.extra)+'</p>'+filmCuts(33)+(back?'<button class="outline" data-do="back">'+t('返回搜尋結果','Back to results')+'</button>':''));
if(x.source&&!x.clip)return modal(v(x.title),'<div class="tag">'+meta(x)+'</div><img style="max-height:38svh;object-fit:contain" src="'+x.image+'" alt="'+v(x.alt)+'"><small>'+v(x.org)+'</small><p>'+v(x.body).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p><p>'+ext(en?x.source.replace('tw/news','tw/en/news'):x.source,t('閱讀中研院研究原文','Read the full research announcement')+' →')+'</p>'+(back?'<button class="outline" data-do="back">'+t('返回搜尋結果','Back to results')+'</button>':''));
if(x.clip)return modal(v(x.title),'<div class="tag">'+meta(x)+'</div><img style="max-height:39svh;object-fit:contain" src="'+x.image+'" alt="'+v(x.alt)+'"><small>'+v(x.credit)+'</small>'+(x.clip==='quantum'?'<img style="max-height:30svh;object-fit:contain" src="'+pathOf('chip.png')+'" alt="'+t('超導量子晶片電路','Superconducting chip circuit')+'"><small>'+t('晶片電路細節｜中央研究院','Chip detail | Academia Sinica')+'</small>':'')+'<p>'+v(x.body)+'</p><p>'+v(x.extra)+'</p><p>'+ext(x.source,t('中研院新聞稿 ↗','Official release ↗'))+'</p>'+(x.id==='k011'?filmCuts(134):'')+(back?'<button class="outline" data-do="back">'+t('返回搜尋結果','Back to results')+'</button>':''));
modal(v(x.title),'<div class="tag">'+label(x.k)+' · '+meta(x)+'</div><img src="'+x.image+'" alt="'+v(x.alt)+'"><p>'+v(x.body)+'</p>'+(v(x.extra)?'<p>'+(x.k==='gifts'?t('購買地點（示意） · ','Purchase locations (sample) · '):'')+v(x.extra)+'</p>':'')+extraDetail(x)+(x.tag&&x.k==='contributions'&&Number(id.slice(1))<=10?'<p>'+t(...(questions[Number(id.slice(1))-1]||['甲骨上哪些刻痕是文字，哪些是占卜留下的裂紋？','Which marks are writing and which are cracks from divination?']))+'</p>':'')+'<small>'+(['campus','chronicle'].includes(x.k)?t('院史照片與說明選輯','Selected campus history'):note())+'</small><p>'+(back?'<button class="outline" data-do="back">'+t('返回搜尋結果','Back to results')+'</button>':'')+'</p>')}
document.addEventListener('click',e=>{
let b=e.target.closest('button,a');if(b?.getAttribute("href")==="#home"&&page==="home"){window.scrollTo(0,0)}if(b?.id==='skip'){e.preventDefault();main.focus();return}if(e.target===dlg||b?.tagName==='A')dlg.close();if(!b)return;
if(b.dataset.id)return detail(b.dataset.id);
if('filter' in b.dataset){filter=b.dataset.filter;results();return}
let k=b.dataset.do;
switch(k){
case 'replay':playCentury();break;
case 'lang':en=!en;if(location.protocol!=='file:')history.replaceState(null,'',routeFile(page));render(false);$('.lang').focus({preventScroll:true});break;
case 'close':dlg.close();break;
case 'motion':paused=!paused;document.body.classList.toggle('paused',paused);document.querySelectorAll('[data-do="motion"]').forEach(a=>a.textContent=motionLabel());window.dispatchEvent(new Event("scroll"));window.dispatchEvent(new Event("motionChange"));break;
case 'search':search();break;
case 'back':search(originSearch);break;
case 'menu':modal(t('網站導覽','Explore'),'<div class="menu"><a href="#home">'+t('首頁','Home')+'</a>'+nav()+'</div><div class="social">'+$('footer .social').innerHTML+'</div>');break;
case 'film':if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v=obL2fu-pCsM','_blank','noopener');break}modal(t('中央研究院形象影片','Academia Sinica on film'),'<iframe title="Academia Sinica" src="https://www.youtube-nocookie.com/embed/obL2fu-pCsM?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><p>'+ext('https://www.youtube.com/watch?v=obL2fu-pCsM',t('在 YouTube 觀看','Watch on YouTube'))+'</p>');break;
case 'campus':case 'contributions':location.href=routeFile(k);break;
}});
const routeMap={"home": "index", "about": "About", "chronicle": "History", "contributions": "Collection", "events": "Events", "news": "News", "campus": "Campus", "gifts": "Gifts", "links": "Links"},initialPage=document.documentElement.dataset.screen,entryList=document.getElementById('entryIndex');
function routeFile(k,english=en){return routeMap[k]+(english?'-en':'')+'.html'}
function fixLinks(root){
 if(root.nodeType!==1)return;
 const links=root.matches('a[href^="#"]')?[root]:root.querySelectorAll('a[href^="#"]');
 for(const el of links){
  const k=el.getAttribute('href').slice(1);
  if(Object.hasOwn(routeMap,k))el.href=routeFile(k)+(el.hasAttribute('data-pick')?'?pick='+el.dataset.pick:'')
 }
}
new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)fixLinks(n)}).observe(document.body,{childList:true,subtree:true});
const argsMP=new URLSearchParams(location.search);
if(['life','math','humanities'].includes(argsMP.get('group')))galleryFilter=argsMP.get('group');
if(['0','1','2'].includes(argsMP.get('pick')))featuredEntry=Number(argsMP.get('pick'));
document.body.classList.remove('plain');
window.onhashchange=()=>{render();main.focus({preventScroll:true})};render();