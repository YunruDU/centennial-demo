/* Relative metres, east +x, south +z. See NANGANG.txt for provenance and limits. */
function valleyEngine(cv,refresh){
 const T=SinicaScene,{ter,env,trees,b,leaf}=NangangLand
 const renderer=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,1,4100)
 scene.background=new T.Color(0x142633);scene.fog=new T.FogExp2(0x142633,.00076)
 let seed=72,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sat=n=>Math.min(1,Math.max(0,n)),ease=n=>sat(n)**2*(3-2*sat(n))
 function alt(x,z){
  const a=x/30+60,c=z/30+60,i=Math.floor(a),j=Math.floor(c),f=(k,l)=>ter.h[k+l*121]||0
  return (f(i,j)*(1-a+i)+f(i+1,j)*(a-i))*(1-c+j)+(f(i,j+1)*(1-a+i)+f(i+1,j+1)*(a-i))*(c-j)
 }
 const tex=[],groups=[]
 function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
 function texture(c){let t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;tex.push(t);return t}
 function mesh(parent,g,m){let a=new T.Mesh(g,m);parent.add(a);a.castShadow=a.receiveShadow=true;return a}
 const ctx=canvas(2048,2048)
 ctx.scale(2048/2400,2048/2400);ctx.translate(1200,1200)
 function path(p,col,w){ctx.beginPath();for(let [x,z] of p)ctx.lineTo(x,z)
 if(w){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}else{ctx.fillStyle=col;ctx.fill()}}
 ctx.lineCap=ctx.lineJoin='round'
 // Draw survey grid and the contours of the ridge on the same terrain as the roads.
 ctx.fillStyle='#0b2636';ctx.fillRect(-1200,-1200,2400,2400)
 for(let k=-1200;k<=1200;k+=20){path([[k,-1200],[k,1200]],'#699ea32e',.44);path([[-1200,k],[1200,k]],'#699ea32e',.44)}
 for(let z=-960;z<=960;z+=6)for(let x=-960;x<=960;x+=6){
  const q=alt(x,z),west=alt(x+6,z),south=alt(x,z+6)
  if(q<2)continue
  if(Math.floor(q/6)!==Math.floor(west/6))path([[x,z],[x,z+6]],'#7cabb16a',1)
  if(Math.floor(q/6)!==Math.floor(south/6))path([[x,z],[x+6,z]],'#7cabb16a',1)
 }
 for(let p of env.water)path(p,'#487f92')
 for(let {p,w} of env.streams){path(p,'#afe1e3',w*2.25);path(p,'#29677d',w*1.96)}
 for(let {p,w} of env.roads){path(p,w>3?'#9db5b7':'#486879',w+.85);path(p,'#243949',w)}
 for(let {p,w} of env.roads)if(w>=4){ctx.setLineDash([3.5,4]);path(p,'#efc581',.56);ctx.setLineDash([])}
 const terrain=new T.PlaneGeometry(2400,2400,160,160);terrain.rotateX(-Math.PI/2)
 let vert=terrain.attributes.position
 for(let i=0;i<vert.count;i++)vert.setY(i,alt(vert.getX(i),vert.getZ(i)))
 terrain.computeVertexNormals()
 mesh(scene,terrain,new T.MeshLambertMaterial({map:texture(ctx)})).castShadow=false
 scene.add(new T.AmbientLight(0xacccef,1.08))
 const light=new T.DirectionalLight(0xfbd599,2.28);scene.add(light,light.target)
 renderer.shadowMap.enabled=false;renderer.shadowMap.type=T.PCFSoftShadowMap
 light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.00024;light.shadow.normalBias=.28
 const mat=c=>new T.MeshLambertMaterial({color:c,side:T.DoubleSide})
 function box(o,x,z,y,w,d,h,c){let a=mesh(o,new T.BoxGeometry(w,h,d),mat(c));a.position.set(x,y+h/2,z);return a}
 function group(start,end,remove=99){let o=new T.Group();scene.add(o);groups.push({o,start,end,remove});return o}
 function facade(a){
  let c=canvas(384,128)
  c.fillStyle=a.wall||'#d3c7b2';c.fillRect(0,0,384,128)
  for(let i=0;i<3;i++){
   let x=i*128,ww=({band:128,glass:127,slit:40,none:0}[a.win]??87),u=x+(128-ww)/2
   if(ww){
    c.fillStyle='#4b4642';c.fillRect(u-3,19,ww+6,77)
    let grad=c.createLinearGradient(0,20,0,95);grad.addColorStop(0,'#212d30');grad.addColorStop(1,['#668088','#9eaaa4','#50606a'][i])
    c.fillStyle=i===1||rand()>.52?'#ffd990':grad;c.fillRect(u,26,ww,65);c.fillStyle='#c3c1b4';c.fillRect(x+62,22,3,71);c.fillRect(u,42,ww,2)
    c.fillStyle='#32302b55';c.fillRect(u-5,93,ww+10,8)
   }
   c.fillStyle=a.trim||'#e3daca';c.fillRect(x,0,7,128);c.fillRect(x,0,128,10)
   c.fillStyle='#26242255';c.fillRect(x+7,10,4,118);c.fillRect(x,10,128,5)
  }
  const face=texture(c);return new T.MeshLambertMaterial({map:face,side:T.DoubleSide,emissive:0x967244,emissiveMap:face})
 }
 function structure(a,i,start,end,remove){
  let o=group(start,end,remove),p=a.p,n=a.floors||a.lv||Math.max(1,Math.round(a.h/3.8)),height=a.height||n*3.8
  let x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length
  o.position.set(x,alt(x,z),z);o.userData={base:o.position.y,height:height+4}
  let pos=[],uv=[],shape=new T.Shape()
  p.forEach(([X,Z],k)=>{
   let [U,V]=p[(k+1)%p.length],w=Math.max(1,Math.round(Math.hypot(U-X,V-Z)/3.8))/3
   shape[k?'lineTo':'moveTo'](X-x,z-Z)
   for(let [r,h] of [[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){
    pos.push((r?U:X)-x,h?height:-.32,(r?V:Z)-z);uv.push(r*w,h*n)
   }
  })
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals()
  mesh(o,geo,facade(a))
  let lines=[],gilt=new T.MeshBasicMaterial({color:'#ffce78',side:T.DoubleSide})
  for(let k=0;k<p.length;k++){
   let [X,Z]=p[k],[U,V]=p[(k+1)%p.length],dist=Math.hypot(X-U,Z-V)
   function edge(h,thickness){let m=new T.BoxGeometry(dist,thickness,thickness);m.rotateY(-Math.atan2(V-Z,U-X));m.translate((X+U)/2-x,h,(Z+V)/2-z);let ar=m.toNonIndexed().attributes.position.array;lines.push(...ar);m.dispose()}
   edge(height+.63,.28)
   if(dist>6)for(let l=1;l<n;l++)edge(l*height/n,.12)
  }
  let trim=new T.BufferGeometry();trim.setAttribute('position',new T.Float32BufferAttribute(lines,3));mesh(o,trim,gilt).castShadow=false
  o.userData.light=gilt

  const roof=new T.ShapeGeometry(shape);roof.rotateX(-Math.PI/2)
  mesh(o,roof,mat('#486374')).position.y=height+.04
  p.forEach(([X,Z],k)=>{let [U,V]=p[(k+1)%p.length]
   box(o,(X+U)/2-x,(Z+V)/2-z,height-.25,Math.hypot(U-X,V-Z),.46,.8,a.trim||'#e0d7c7').rotation.y=-Math.atan2(V-Z,U-X)
  })
  if(a.rooftop||n>=5){
   const [u,v]=p[0];let xx=(u-x)*.38,zz=(v-z)*.38
   box(o,xx,zz,height,8,6,2.8,'#c9c8be')
   for(let k=-1;k<=1;k++)box(o,xx+k*2,zz,height+2.8,1.5,2,.32,'#696963')
  }
  if(a.old||a.roofType==='hip'){
   let dx=Math.max(...p.map(v=>Math.abs(v[0]-x)))+.8,dz=Math.max(...p.map(v=>Math.abs(v[1]-z)))+.8
   let g=new T.BufferGeometry(),points=[[-dx,0,-dz],[dx,0,-dz],[dx,0,dz],[-dx,0,dz],[-dx*.68,3,0],[dx*.68,3,0]]
   g.setAttribute('position',new T.Float32BufferAttribute([0,4,1,1,4,5,1,5,2,2,5,4,2,4,3,3,4,0].flatMap(k=>points[k]),3));g.computeVertexNormals()
   mesh(o,g,mat('#504f4b')).position.y=height+.2
  }
 }
 // Years describe the documented milestones, not an inventory of completion dates.
 const dates={69:[1.08,1.55],10:[1.54,2],4:[2.02,2.52],18:[3.32,3.76],49:[3.6,4],68:[4,4.26],35:[4.26,4.57]}
 b.forEach((a,i)=>{
  if(i>=58&&i<=63||i===65)return
  let k=4.27+rand()*.48
  if([2,33,23,24,17,42,48,32,29,37].includes(i))k=3.06+rand()*.64
  if([7,3,9,12,20].includes(i))k=2.63+rand()*.58
  if(i===69)a={...a,floors:2}
  structure(a,i,...(dates[i]||[k,k+.235]))
 })
 function early(x,z,w,d,s,e,r){structure({p:[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],old:true,wall:'#e7d9bd',floors:1},-1,s,e,r)}
 early(231,319,34,12,-1,0,1.1);early(223,383,41,15,.18,.94,3.82);early(186,319,28,11,.9,1.5,3.18);early(185,370,32,14,1.46,2,3.6)
 const gate=group(-1,0,2.76)
 for(let i of [-1,1]){
  box(gate,277,355+i*5,0,1.4,1.35,4.8,'#dfd1b8');box(gate,277,355+i*5,4.8,1.7,1.65,.25,'#685c4c')
  box(gate,277,355+i*10,0,.56,9,2.4,'#cbbfa6');box(gate,277,355+i*10,2.4,.8,9,.22,'#615c54')
  for(let j=0;j<12;j++)box(gate,277-j*.28,355+i*4,0,.085,.08,3,'#473e34')
 }
 const img=new Image(),forest=[]
 img.onload=()=>{
  for(let i=0;i<4;i++){
   const brush=canvas(256,256);brush.drawImage(img,(i%2)*384,Math.floor(i/2)*384,384,384,0,0,256,256)
   const positions=[]
   trees.forEach(([x,z,y,h],j)=>{if(j%4!==i||Math.hypot(x-270,z-355)<24)return
    positions.push(x,alt(x,z)+5,z)})
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
   let points=new T.Points(g,new T.PointsMaterial({map:texture(brush),size:15+i,alphaTest:.42,color:0x456976}))
   forest.push(points);scene.add(points)
  }
  refresh()
 };img.src=leaf
 const stops=[[270,349,79],[243,363,159],[253,305,205],[218,301,325],[226,213,412],[35,128,937]]
 const pins=[[277,355,5],[223,383,7],[271,285,14],[231,318,10],[295,216,29],[223,386,29]]
 function draw(w,h,p,a,e,zoom,shift=0){
  let j=Math.min(4,Math.floor(p)),f=ease(p-j)
  let [x,z,d]=stops[j].map((n,i)=>n+(stops[j+1][i]-n)*f)
  d*=Math.max(1,1.48*h/w)/zoom
  if(w!==cv.width||h!==cv.height)renderer.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,-shift*w,0,w,h);cam.updateProjectionMatrix()
  let theta=1.1+a+p*.298
  cam.position.set(x+Math.sin(theta)*d*Math.cos(e),5+d*Math.sin(e),z+Math.cos(theta)*d*Math.cos(e));cam.lookAt(x,5,z)
  light.position.set(x-430,590,z+470);light.target.position.set(x,0,z)
  let l=Math.min(580,d*.66);Object.assign(light.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:10,far:1700});light.shadow.camera.updateProjectionMatrix()
  scene.fog.density=.39/d
  for(let {o,start,end,remove} of groups){let k=ease((p-start)/(end-start))*(1-ease((p-remove)*7));o.visible=k>.002;if(o.userData.light)o.userData.light.color.setScalar(1).setRGB(.45+.55*(1-k),.29+.42*(1-k),.11+.28*(1-k));if(o.userData.height)o.position.y=o.userData.base-(1-k)*o.userData.height;else o.scale.y=Math.max(.001,k)}
  forest.forEach((q,i)=>q.material.size=(20+i+14*ease((p-2)/3))*Math.min(1,d/230+.34))
  renderer.render(scene,cam)
  let [X,Z,Y]=pins[Math.round(p)],v=new T.Vector3(X,Y,Z).project(cam)
  return [50+v.x*50,50-v.y*50]
 }
 return {draw,dispose(){img.onload=null;scene.traverse(a=>{a.geometry?.dispose();a.material?.dispose()});tex.forEach(t=>t.dispose());light.shadow.dispose();renderer.dispose()}}
}
