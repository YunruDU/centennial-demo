/* A century in photographs. The same reader runs inside the exhibition
   and in the self-contained download. */
function volumeRecords(){
 const extras={
  1999:['logo.png','中央研究院院徽與院名','Academia Sinica emblem and wordmark'],
  2010:['alma.jpg','ALMA 望遠鏡陣列（研究背景示意）','ALMA array · related image','Clem & Adri Bacri-Normier (wingsforscience.com) / ESO','https://www.eso.org/public/images/eso1312a/'],
  2019:['eht.jpg','M87 星系中心的黑洞','Black hole at the centre of M87','EHT Collaboration'],
  2026:['assets/img/history/event10.jpg','陳建仁於院長交接典禮致詞','Chen Chien-jen at the handover ceremony']
 }
 return years.map(r=>{
  const [year,id,zh,en,title,head,body,text]=r
  const [src,caption,cap,credit,source]=extras[year]||[imagePath(r),r[9],r[10]]
  return {year,place:[zh,en],title:[title,head],body:[body,text],src,caption:[caption,cap],credit,source:source||eventSource(year),portrait:id<0?'':'ink/p'+id+(id===9?'.jpg':'.png'),name:id<0?null:presidents[id].slice(0,2),role:id===1?['代理院長','Acting president']:['院長','President']}
 })
}
function bindVolume(root,rows,english=false,start=0,standalone=false){
 const tr=(a,b)=>english?b:a,txt=a=>a[+english],num=n=>String(n).padStart(2,'0')
 const pick=s=>root.querySelector(s),size=rows.length
 let at=start,origin=null
 const bookTitle=tr('百年影像選輯','A Century in Photographs')
 const options=rows.map((r,i)=>`<option value="${i}">${r.year}　${txt(r.title)}</option>`).join('')
 root.innerHTML=`<div class="vIntro"><div class="vEdition"><i></i>1928 — 2028</div>
 <h2>${tr('院史電子書','History in Pictures')}</h2>
 <p>${tr('從蔡元培的特任狀，到四分溪畔的第一座庫房。翻開十四段院史，看研究者如何在南港落腳。','From the appointment of the first president to a storehouse beside Sifen Creek, fourteen stories trace a century of research.')}</p>
 <div class="vActions"><a class="vOpen" target="_blank" rel="noopener">${tr('展開閱讀','Open book')} <span aria-hidden="true">↗</span></a>
 <a class="vSave" href="Sinica-History.html" download="Sinica-History.html">${tr('下載電子書','Download')} <span aria-hidden="true">↓</span></a></div></div>
 <div class="vStand"><div class="vTop"><span>${bookTitle}</span>
 <label class="vSelect"><span>${tr('年代目錄','Contents')}　⌄</span><select aria-label="${tr('選擇年代','Select a year')}">${options}</select></label></div>
 <div class="vBinding"><div class="vSpread" role="group" aria-label="${bookTitle}"></div></div>
 <div class="vKeys"><button data-go="-1" aria-label="${tr('上一個年代','Previous entry')}">←</button><output aria-live="polite"></output>
 <div class="vLine" aria-hidden="true"><i></i></div><span>${num(size)}</span>
 <button data-go="1" aria-label="${tr('下一個年代','Next entry')}">→</button></div></div>
 <dialog class="vLight" aria-label="${tr('影像細讀','Inspect photograph')}"><div><button class="vClose">${tr('關閉','Close')}　×</button><button class="vMagnify"></button></div><div class="vWindow"><img></div><p></p></dialog>`
 const tools=pick(".vTop");tools.className="vToolbar";tools.firstElementChild.className="vName";tools.append(pick(".vKeys"))
 const spread=pick('.vSpread'),select=pick('select'),light=pick('.vLight'),win=pick('.vWindow')
 if(standalone)pick('.vIntro').remove()
 function draw(n,d=0){
  const old=spread.querySelector(d>0?'.vB':'.vA')?.cloneNode(true)
  at=(n+size)%size
  const r=rows[at],title=txt(r.title),cap=txt(r.caption),credit=r.credit||tr('中央研究院','Academia Sinica')
  if(!standalone){
   const link=pick('.vOpen')
   link.href='Sinica-History.html#'+(english?'en':'zh')+'-'+r.year
   link.setAttribute('aria-label',tr('展開閱讀（另開分頁）','Open book in a new tab'))
   link.title=link.getAttribute('aria-label')
  }else{
   document.title=title+' · '+bookTitle
   if(location.hash!=='#'+(english?'en':'zh')+'-'+r.year)location.replace('#'+(english?'en':'zh')+'-'+r.year)
  }
  spread.innerHTML=`<div class="vA">
  <div class="vHead"><span>ACADEMIA SINICA</span><span>${num(at+1)} / ${num(size)}</span></div>
  <div class="vStory"><div class="vStamp"><strong>${r.year}</strong><span>${txt(r.place)}</span></div>
  <h3>${title}</h3><p>${txt(r.body)}</p></div>
  <div class="vWho">${r.name?`<button class="vPortrait" aria-label="${tr('放大肖像','Enlarge portrait')} · ${txt(r.name)}"><img src="${r.portrait}" alt="${txt(r.name)}"></button><div><small>${txt(r.role)}</small><b>${txt(r.name)}</b></div>`:`<b>1928　—　2028</b>`}</div>
  <div class="vFoot"><span>${num(at*2+1)}</span><a href="${r.source}" target="_blank" rel="noopener" title="${tr('另開分頁','Opens in a new tab')}">${tr('延伸閱讀','Read more')} ↗</a></div></div>
  <div class="vB"><div class="vHead"><span>FIG.　${num(at+1)}</span><span>${tr('院史影像','Photo archive')}</span></div>
  <button class="vPlate" ${r.year===1928?"data-doc":""} aria-label="${tr('放大','Enlarge')} · ${cap}"><img src="${r.src}" alt="${cap}"><span aria-hidden="true">＋</span></button>
  <div class="vLegend"><b>${cap}</b><small>${credit}</small></div>
  <div class="vFoot"><span>AS　 /　 ${r.year}</span><span>${num(at*2+2)}</span></div></div>`
  function inspect(src,caption){
   win.firstChild.src=src;win.firstChild.alt=caption
   light.querySelector('p').textContent=caption+'　·　'+credit
   light.showModal();magnify(false)
  }
  const photo=pick('.vPlate img')
  pick('.vPlate').onclick=e=>{
   if(e.detail && e.target===photo && photo.naturalWidth){
    const b=photo.getBoundingClientRect()
    const scale=Math.min(b.width/photo.naturalWidth,b.height/photo.naturalHeight)
    if(Math.abs(e.clientX-b.left-b.width/2)>photo.naturalWidth*scale/2 ||
       Math.abs(e.clientY-b.top-b.height/2)>photo.naturalHeight*scale/2){
      e.stopPropagation();step(1);return
    }
   }
   inspect(r.src,cap)
  }
  if(r.name)pick('.vPortrait').onclick=()=>inspect(r.portrait,txt(r.name))
  select.value=at
  pick('output').textContent=num(at+1)
  pick('output').setAttribute('aria-label',r.year+' '+title)
  root.style.setProperty('--through',(at+1)/size)
  if(old&&d&&spread.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&(standalone||!document.body.classList.contains('paused'))){
   if(spread.clientWidth<650){spread.animate([{opacity:.6},{opacity:1}],{duration:330});return}
   const flip=document.createElement('div');flip.className='vTurn '+(d>0?'vNext':'vPrev');flip.inert=true;flip.setAttribute('aria-hidden','true')
   flip.append(old,spread.querySelector(d>0?'.vA':'.vB').cloneNode(true));spread.append(flip)
   flip.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+(-180*d)+'deg)'}],{duration:780,easing:'cubic-bezier(.33,.05,.21,1)',fill:'forwards'}).onfinish=()=>flip.remove()
  }
 }
 function magnify(on){
  win.classList.toggle('vZoom',on);pick('.vMagnify').textContent=on?tr('還原','Reset'):tr('放大細看','Zoom in')
  win.scrollLeft=(win.scrollWidth-win.clientWidth)/2;win.scrollTop=(win.scrollHeight-win.clientHeight)/2
 }
 pick('.vMagnify').onclick=win.onclick=()=>magnify(!win.classList.contains('vZoom'))
 pick('.vClose').onclick=()=>light.close()
 light.onclick=e=>{if(e.target===light)light.close()}
 select.onchange=()=>draw(+select.value,+select.value>at?1:-1)
 const step=d=>draw(at+d,d)
 root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>step(+b.dataset.go))
 root.onkeydown=e=>{if(!light.open&&e.target!==select&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();let d=e.key==='ArrowLeft'?-1:1;step(d);pick('[data-go="'+d+'"]').focus({preventScroll:true})}}
 spread.onclick=e=>{
  if(e.target.closest('button,a,.vTurn')||window.getSelection()?.toString().trim())return
  const page=e.target.closest('.vA,.vB')
  if(page)step(page.classList.contains('vA')?-1:1)
 }
 spread.ontouchcancel=()=>origin=null
 spread.ontouchstart=e=>origin=e.touches.length===1?e.touches[0]:null
 spread.ontouchend=e=>{if(!origin)return;const touch=e.changedTouches[0],dx=touch.clientX-origin.clientX,dy=touch.clientY-origin.clientY;origin=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();step(dx>0?-1:1)}}
 draw(at)
 return ()=>at
}
