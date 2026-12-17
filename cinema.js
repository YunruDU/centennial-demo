// The two edits share a clock, so rotating a phone keeps the same shot.
function playCentury(){
 if(document.getElementById('cinema')||page!=='home')return;
 const replay=true;
 if(slide){slide=0;hero()}
 window.scrollTo(0,0);
 const layer=document.createElement('div');
 layer.id='cinema';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');
 layer.setAttribute('aria-label',t('中央研究院百年短片','Academia Sinica centennial film'));
 layer.innerHTML='<video muted playsinline preload="auto"></video><div class="filmButtons"><button class="audio"></button><button class="pause"></button><button class="leave">'+t('跳過開場','Skip intro')+'</button></div><div class="filmTrack"><i></i></div>';
 document.body.append(layer);
 const q=s=>layer.querySelector(s),video=q('video'),sound=q('.audio'),toggle=q('.pause'),skip=q('.leave'),line=q('i');
 video.setAttribute('aria-label',t('南港院區今昔、創院特任狀、楊梅與南港的研究日常。','Nangang then and now. Archival photographs from the founding, Yangmei and the laboratories of Nangang.'));
 const inactive=[...document.querySelectorAll('body>header,body>main,body>footer,#skip')];
 inactive.forEach(e=>e.inert=true);
 let closed=false,timer;
 const vertical=matchMedia('(orientation:portrait)');
 function close(){
  if(closed)return;
  closed=true;clearTimeout(timer);vertical.removeEventListener('change',rotate);
  window.removeEventListener('keydown',key);window.removeEventListener('hashchange',close);
  video.pause();layer.remove();inactive.forEach(e=>e.inert=false);
  if(replay)document.querySelector('.watch')?.focus({preventScroll:true})
 }
 function key(e){if(e.key==='Escape'){e.preventDefault();close()}}
 function words(){
  sound.textContent=video.muted?t('開啟聲音','Sound on'):t('靜音','Mute');
  toggle.textContent=video.paused?t('播放','Play'):t('暫停','Pause')
 }
 function start(){video.play().catch(()=>{if(!closed)words()})}
 function load(at,run){
  clearTimeout(timer);timer=setTimeout(close,8500);
  video.onloadedmetadata=()=>{if(at>0)video.currentTime=at};
  video.onloadeddata=()=>{clearTimeout(timer);words()};
  video.src=vertical.matches?'portrait.mp4':'Sinica100.mp4';
  if(run)start()
 }
 function rotate(){load(video.currentTime,!video.paused)}
 video.onended=close;video.onerror=close;video.onplay=video.onpause=words;
 video.ontimeupdate=()=>line.style.transform='scaleX('+(video.currentTime/20)+')';
 skip.onclick=close;
 sound.onclick=()=>{video.muted=!video.muted;if(!video.muted&&video.paused)start();words()};
 toggle.onclick=()=>video.paused?start():video.pause();
 window.addEventListener('keydown',key);window.addEventListener('hashchange',close);
 vertical.addEventListener('change',rotate);
 video.muted=!replay;words();load(0,true);skip.focus({preventScroll:true})
}
