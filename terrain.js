/* Nangang architectural study. Orthographic projection in model space,
   ground y=0, gate toward +z. Artistic layout, not geographic coordinates. */
function valleyModel(ctx,w,h,phase,yaw,elevation,zoom=1,pan=0){
 const C=ctx,pi=Math.PI,cs=Math.cos(yaw),sn=Math.sin(yaw),ce=Math.cos(elevation),se=Math.sin(elevation)
 const k=Math.min(w/231,h/(120+se*85))*zoom
 const u=(x,z)=>cs*x+sn*z,depth=(x,z)=>cs*z-sn*x
 const point=(x,z,y=0)=>[u(x,z),depth(x,z)*se-y*ce]
 const queue=[],ink='#294d48',brass='#e5bc7c',cream='#fff1ce'
 let seed=7123
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 C.save();C.clearRect(0,0,w,h);C.translate(w*.5,h*(.55+pan));C.scale(k,k)
 function shape(coords,fill,stroke,width=.15){
  C.beginPath();coords.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));if(fill){C.closePath();C.fillStyle=fill;C.fill()}
  if(stroke){C.strokeStyle=stroke;C.lineWidth=width;C.stroke()}
 }
 const poly=(p,...a)=>shape(p.map(r=>point(...r)),...a)
 function oval(x,z,y,a,b,fill,stroke,width=.2){
  C.beginPath();C.ellipse(...point(x,z,y),a,b,0,0,pi*2);if(fill){C.fillStyle=fill;C.fill()}if(stroke){C.lineWidth=width;C.strokeStyle=stroke;C.stroke()}
 }
 const ground=(x,z,a,b,col,y=0)=>poly([[x-a,z-b,y],[x+a,z-b,y],[x+a,z+b,y],[x-a,z+b,y]],col)
 function box(x,z,y,a,b,H,top,front,side){
  const l=x-a*.5,r=x+a*.5,t=z-(cs<0?-1:1)*b*.5,f=z+(cs<0?-1:1)*b*.5,s=sn>0?l:r
  poly([[l,f,y],[r,f,y],[r,f,y+H],[l,f,y+H]],front)
  poly([[s,t,y],[s,f,y],[s,f,y+H],[s,t,y+H]],side)
  ground(x,z,a*.5,b*.5,top,y+H)
 }
 function shadow(x,z,a,b,H){
  const d=H*.55,l=x-a/2,r=x+a/2,f=z+b/2,t=z-b/2
  poly([[l,t],[r,t],[r+d,t+d*.32],[r+d,f+d*.32],[l+d,f+d*.32],[l,f]],'#182e2950')
 }
 function item(x,z,fn){queue.push([depth(x,z),fn])}
 const lift=i=>{let p=Math.min(1,Math.max(0,phase-i+1));return p*p*(3-2*p)}
 const glow=C.createRadialGradient(0,0,55,0,0,114);glow.addColorStop(0,'#0008');glow.addColorStop(1,'#0000')
 C.save();C.scale(1,se);C.fillStyle=glow;C.fillRect(-120,-115,240,235);C.restore()
 for(let j=0;j<4;j++)oval(0,0,-14+j*3,98-j*.4,(98-j*.4)*se,['#091d25','#a1763e','#233c40','#b39664'][j],brass)
 for(let i=0;i<4;i++)oval(0,0,-6+2*i,96,96*se,['#3a493a','#746148','#b69c6b','#9fa77b'][i],'#d1bc8c')
 C.save();C.clip()
 const turf=C.createLinearGradient(-54,-40,38,60);turf.addColorStop(0,'#7ba58c');turf.addColorStop(.6,'#b7c193');turf.addColorStop(1,'#dec99b');C.fillStyle=turf;C.fillRect(-110,-105,220,210)
 for(let j=0;j<950;j++){let x=rand()*190-95,z=rand()*190-95;ground(x,z,rand()*1.6,.22,rand()>.5?'#ffefa629':'#14382d11')}
 for(let i=0;i<9;i++)for(let j=0;j<4;j++)ground(-79+18*i,49+j*11,8.5,5,['#a5b787','#dfcc83','#c7bd75','#8ca983'][Math.floor(rand()*4)])
 for(let i=0;i<40;i++)ground(i*4-80,66,.08,22,'#323e281a')
 function river(d){return Array.from({length:88},(_,j)=>{let z=j*2.5-106;return [46+14*Math.sin(z*.05+.7)-.12*z+d,z]})}
 for(const [d,color] of [[9,'#667d65'],[7.9,'#f2e6ba'],[6.6,'#4d9290'],[5,'#69abb0']])poly([...river(d),...river(-d).reverse()],color)
 for(let i=0;i<70;i++){const p=Math.floor(rand()*80);poly(river(rand()*10-5).slice(p,p+2),null,'#d5f5df88',.24)}
 function street(x,z,a,b){ground(x,z,a+.85,b+.85,'#f5e4bb');ground(x,z,a,b,'#a8a58b')}
 street(0,31,5+lift(3)*2,70);street(-2,4,83,3.8);street(0,71,83,3.4+lift(3)*3);street(-45,2,2.6,41);street(-26,-32,44,2.6)
 for(let i=-80;i<85;i+=5){ground(i,71,1.4,.22,'#fff5ce');ground(0,i+46,.12,1,'#fff2ca')}
 ground(55,4,15,4.8,'#dfd1ad');for(let j=-1;j<=1;j+=2)ground(55,4+4.2*j,15,.42,'#604836')
 for(let i=0;i<5;i++)ground(-30,53+i*2.5,12,.6,'#758c54')
 for(let j=0;j<4;j++){
  const x=[-48,-9,23,61][j],z=[-55,-67,-62,-49][j]
  for(let i=0;i<11;i++){const r=37-i*3;oval(x+i*.5,z,i*1.8,r,r*se*.73,['#557e67','#739475','#719477','#95aa79'][Math.floor(i/3)],'#e0cb9390',.25)}
 }
 C.restore()
 function tree(x,z,s,shade=0){
  if(Math.hypot(x,z)>93)return
  const tone=shade?['#517760','#7d975a','#6c8448','#577755']:['#174d46','#306d58','#245d4b','#638143']
  const c=tone[Math.floor(rand()*4)],h=s*(2.05+rand()),r=s*(.8+rand()*.26)
  oval(x+s*.85,z+.6,0,s*1.6,s*se*.84,'#102f2950')
  item(x,z,()=>{
   poly([[x,z],[x,z,h]],null,'#5a4430',s*.22)
   const [xx,yy]=point(x,z,h*.78)
   const g=C.createRadialGradient(xx-.42*r,yy-.6*r,.05,xx,yy,1.28*r)
   g.addColorStop(0,shade?'#c7bf78':'#7da368');g.addColorStop(.75,c);g.addColorStop(1,'#244e43')
   C.beginPath();C.ellipse(xx,yy,r,r*1.25,0,0,2*pi);C.fillStyle=g;C.fill()
   for(let i=0;i<14;i++){
    const a=i*2.4+s,dr=r*(.48+.36*Math.sin(i*8.7)),X=xx+dr*Math.cos(a),Y=yy+dr*Math.sin(a)*1.14
    C.fillStyle=(X+Y<xx+yy)?'#e2dc8b33':'#10382d38';C.beginPath();C.arc(X,Y,r*(.22+.11*Math.sin(i)),0,pi*2);C.fill()
   }
  })
 }
 for(let j=0;j<280;j++){const x=rand()*176-88,z=-38-rand()*46;tree(x,z,2+rand()*4,j%4===0)}
 for(let i=0;i<9;i++){tree(-10,12+6*i,2.2);tree(10,12+6*i,2.25);tree(-51,-24+i*8,2.4)}
 for(let j=0;j<95;j++){
  let x=rand()*165-82,z=rand()*118-42
  if(Math.abs(z-4)>7&&Math.abs(z-71)>7&&(x< -72||x>65||z>51&&Math.abs(x)>24&&x<40))tree(x,z,2+rand()*2.5,j%3===0)
 }
 function house(when,x,z,a,b,floors,style=0){
  const t=lift(when);if(t<.01)return
  const unit=5.2*t,H=unit*floors,red=style===2
  shadow(x,z,a,b,H+2)
  item(x,z,()=>{
   const dir=cs<0?-1:1,f=z+dir*b*.5,l=x-a*.5,side=x+(sn>0?-1:1)*a*.5
   box(x,z,0,a+1.6,b+1.6,1,'#ddcba6','#897456','#846b51')
   box(x,z,1,a,b,H,cream,red?'#bf6850':'#f3e1ba',red?'#87463b':'#bca886')
   const n=Math.round(a/3),m=Math.round(b/3)
   for(let q=0;q<floors;q++){
    const h=1+(q+.24)*unit
    for(let i=0;i<n;i++){
     const center=l+(i+.5)*a/n,dx=a/n*.33
     poly([[center-dx,f,h],[center+dx,f,h],[center+dx,f,h+unit*.56],[center-dx,f,h+unit*.56]],i%5===0?'#866d4a':'#29494c')
     poly([[center,f,h],[center,f,h+.52*unit]],null,'#f3e9cb',.16)
    }
    for(let j=0;j<m;j++){let p=z-b*.5+(j+.15)*b/m
     poly([[side,p,h],[side,p+1.7,h],[side,p+1.7,h+unit*.52],[side,p,h+unit*.52]],'#273a3d')}
    if(!style||style===2)poly([[l,f,h-.19*unit],[l+a,f,h-.19*unit]],null,cream,.46)
   }
   for(let i=0;i<=n;i+=style===1?1:3)box(l+i*a/n,f+dir*.2,1,.48,.68,H,cream,cream,'#947963')
   box(x,f+dir*.24,1,a*.12,.65,unit*.78,'#513825','#4a3122','#392415')
   box(x,f+dir*1.1,1+unit*.8,a*.21,2.6,.46,'#f1dbaf','#815b42','#734d39')
   if(style){
    box(x,z,H+1,a+1,b+1,.7,'#ece2c8','#ffefce','#a99676')
    ground(x,z,a*.46,b*.42,'#a79e89',H+1.72)
    box(x-2,z,H+1.7,a*.4,b*.53,1.6,'#ede4cd','#d5b99b','#96856a')
    box(x+a*.28,z,H+1.7,3,3,1.4,'#fff4da','#a58e68','#68543e')
   }else{
    const y=1+H,r=y+3.3*t,A=[l-1,f+dir,y],B=[l+a+1,f+dir,y],D=[l-1,z-dir*(b/2+1),y],E=[l+a+1,z-dir*(b/2+1),y],P=[l+3,z,r],Q=[l+a-3,z,r]
    poly([D,E,Q,P],'#a28863');poly([D,P,A],'#5b5951');poly([E,Q,B],'#63594b');poly([A,B,Q,P],'#756c5c',cream,.21)
    for(let i=0;i<=a;i++)poly([[l+i,f+dir,y],[l+3+i*(a-6)/a,z,r]],null,'#c4b28b',.17)
    poly([P,Q],null,'#fff0c9',.65)
   }
  })
 }
 house(0,-26,25,24,11,1);if(phase<4.3)house(0,21,-15,18,10,1)
 if(phase<3.3)house(1,-26,-16,23,10,1)
 if(phase<3.3)house(2,-63,-16,15,23,2);house(2,19,27,13,24,2);if(phase<4.3)house(2,-62,22,14,18,1)
 if(phase<4.3)house(3,-28,43,21,9,2)
 house(4,46,-18,15,15,5,1);house(4,-62,-16,15,23,5,2);house(4,-28,-18,23,10,5,2)
 house(5,-29,42,20,10,5,2);house(5,70,22,14,17,6,1);house(5,66,-17,15,18,4,2);house(5,22,-15,18,14,8,1);house(5,-61,30,16,20,7,1)
 for(let i=0;i<65;i++){
  let x=rand()*134-67,z=rand()*82-28
  if(phase>4&&(Math.abs(z-13)<3||Math.abs(z+5)<2||Math.abs(z-54)<4)&&Math.abs(x)>13)tree(x,z,(2.8+rand()*2)*lift(5)+.18)
 }
 const gz=54+9*lift(3),gx=7+3*lift(3)
 for(let d of [-1,1]){
  shadow(d*gx,gz,3,3,11)
  item(d*gx,gz,()=>{
   box(d*(gx+7),gz,0,13,1.1,4,'#ffebc7','#e3ceab','#978565')
   for(let j of [gx,gx+13]){
    const y=j===gx?11:6
    box(d*j,gz,0,3,3,y,cream,'#fff0cb','#b89f75')
    box(d*j,gz,y,3.7,3.7,.7,'#e9d5ac','#b29973','#877253')
    box(d*j,gz,y+.7,2.75,2.75,.5,cream,cream,'#ab8553')
   }
   if(d===1&&cs>0){const [a,b]=point(gx,gz+1.55,10.5);C.save();C.translate(a,b);C.transform(cs,-sn*se,0,ce,0,0);C.fillStyle='#241e17';C.textAlign='center';C.font='bold 1.42px serif';[...'中央研究院'].forEach((c,i)=>C.fillText(c,0,1.85+i*1.9));C.restore()}
  })
 }
 if(phase>.1&&phase<4){
  const x=2,z=40-20*Math.sin((phase-.2)*1.4)
  item(x,z,()=>{box(x,z,1,4,10,3.7,'#f9e8c6','#5d4739','#6d3f2f');box(x,z,2.5,4.1,10.1,1.7,cream,'#2c494c','#294547');box(x,z,4.25,4.1,10,.55,cream,cream,'#ab9b83')
   for(let i=0;i<5;i++)box(x,z-4+i*2,2.5,4.2,.19,1.8,cream,cream,cream)
   for(let j of [-3,3])oval(x+(sn>0?-2:2),z+j,1,.87,1,'#203432')})
 }
 queue.sort((a,b)=>a[0]-b[0]);queue.forEach(e=>e[1]())
 for(let j=0;j<120;j++){const a=j*pi/60,x=Math.cos(a),z=Math.sin(a),r=j%10===0?107:104
  poly([[x*102,z*102,-8],[x*r,z*r,-8]],null,j%10===0?'#ffdaa1':'#d6b16d88',j%10===0?.46:.18)}
 C.restore()
 const anchors=[[gx,gz,11],[2,40-20*Math.sin((phase-.2)*1.4),6],[-26,25,10],[gx,gz,11],[-28,-18,30],[22,-15,45]]
 const [px,py]=point(...anchors[Math.round(phase)])
 return [50+100*k*px/w,100*(.55+pan)+100*k*py/h]
}
