let radioStart=location.search.includes('radio=1');
function filmCuts(id,compact=false){
 const cuts=[[33,34,'天文電波觀測','Radio astronomy'],[62,62,'冷凍電子顯微鏡','Cryo-electron microscopy'],[110,110,'漢簡典藏','Han dynasty slips'],[134,134,'M87 黑洞影像','Black hole in M87']];
 return '<div class="filmCuts '+(compact?'shortCut':'')+'">'+cuts.filter(c=>!id||c[0]===id).map(([s,p,zh,eng])=>`<a href="https://youtu.be/obL2fu-pCsM?t=${s}" target="_blank" rel="noopener"><img src="${pathOf('film'+p+'.jpg')}" alt=""><span>▶　0${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}　${compact?t('院方影片','AS film'):t(zh,eng)} ↗</span></a>`).join('')+'</div>'
}
function radioArt(){
return `<span class="specimen radioScope"><svg viewBox="0 0 700 590" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
<defs><clipPath id="glass"><circle cx="350" cy="290" r="246"/></clipPath><linearGradient id="scan"><stop stop-color="#8efaff" stop-opacity="0"/><stop offset="1" stop-color="#84faff" stop-opacity=".58"/></linearGradient></defs>
<g clip-path="url(#glass)"><image href="${pathOf('alma.jpg')}" x="-18" y="44" width="738" height="492"/><path class="sweep" d="M350 290L219 62 A263 263 0 0 1 350 27Z" fill="url(#scan)"/>
${[[182,408],[255,382],[360,380],[472,373],[426,427]].map(([x,y],n)=>`<circle cx="${x}" cy="${y}" r="3" fill="white"/><circle class="echo" cx="${x}" cy="${y}" r="22" fill="none" stroke="white" stroke-width="2" style="animation-delay:-${n*.54}s"/>`).join('')}</g>
<g fill="none" stroke="#a9dce8"><circle cx="350" cy="290" r="255" opacity=".65"/><circle class="ticks" cx="350" cy="290" r="267" stroke-width="10" stroke-dasharray="1 6"/><circle cx="350" cy="290" r="283" opacity=".48" stroke-dasharray="110 70"/></g>
<text x="350" y="589" fill="#ddfaff" font-size="12" text-anchor="middle">Clem &amp; Adri Bacri-Normier (wingsforscience.com)/ESO</text></svg></span>`
}
