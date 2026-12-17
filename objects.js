/* Solid geometry in exhibition coordinates. All meshes are built locally. */
function exhibit(T,id){
 const group=new T.Group(),tau=2*Math.PI;
 function add(geo,x=0,y=0,z=0,color=0){
  const m=new T.Mesh(geo);m.userData.finish=color;m.position.set(x,y,z);group.add(m);return m
 }
 const v=(...p)=>new T.Vector3(...p);
 function tube(points,r,color=0,closed=false){return add(new T.TubeGeometry(new T.CatmullRomCurve3(points,closed),Math.max(16,points.length*2),r,9,closed),0,0,0,color)}
 function ball(x,y,z,r,c=0){return add(new T.SphereGeometry(r,26,16),x,y,z,c)}
 function seq(n,f){return Array.from({length:n},(_,i)=>f(i*tau/n,i))}
 if(id===0){
  const one=new T.Shape();one.moveTo(-2.19,.55);one.bezierCurveTo(-1.98,.63,-1.8,.78,-1.57,1);one.lineTo(-1.4,1);one.lineTo(-1.4,-.79);one.quadraticCurveTo(-1.4,-.91,-1.13,-.92);one.lineTo(-1.13,-1);one.lineTo(-2.08,-1);one.lineTo(-2.08,-.92);one.quadraticCurveTo(-1.8,-.91,-1.8,-.79);one.lineTo(-1.8,.57);one.lineTo(-2.19,.45);one.closePath();
  add(new T.ExtrudeGeometry(one,{depth:.24,bevelThickness:.035,bevelSize:.025,bevelSegments:6}),.06,0,-.12);
  for(let j=0;j<2;j++){
   // Curved hollow brass bands with a changing section and incised edges
   let pts=[],idx=[],uv=[],N=180;
   let cross=[[1,-.72],[1,-.4],[1,.45],[1,.8],[.985,.91],[.93,.99],[.79,1],[.7,.98],[.66,.91],[.62,.98],[.51,1],[.05,1.09],[-.45,1.04],[-.77,1],[-.94,.96],[-1,.76],[-1,.4],[-1,-.75],[-.92,-.96],[-.76,-1],[.81,-1],[.96,-.94]];
   let L=cross.length;
   for(let i=0;i<N;i++){
    let a=tau*i/N,co=Math.cos(a),si=Math.sin(a),b=.42*Math.sin(a*2+.45)+.3*co;
    cross.forEach(([r,d],k)=>{
     let h=r*(.105+.058*co*co)+.095*d*Math.sin(b);
     let x=(.754+h)*co+(j?1.252:-.088)+.076*si,y=(.90+h)*si;
     let z=.185*d*Math.cos(b)-.094*r*Math.sin(b)+.27*Math.sin(2*a+.7)*(j?-1:1)+.085*co;
     pts.push(x,y,z);
     let A=i*L+k,B=i*L+(k+1)%L,C=(A+L)%(N*L),D=(B+L)%(N*L);idx.push(A,C,B,B,C,D)
    })
   }
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();add(geo);
  }
 }else if(id===1){
  for(let j=0;j<3;j++){
   const a=j*Math.PI/3,s=j===1?-.24:.24,
    f=b=>{const x=1.05*Math.cos(b),y=.39*Math.sin(b);return v(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),s*Math.sin(b))};
   tube(seq(80,f),.022,0,true);const e=ball(0,0,0,.102,1);
   e.userData.move=t=>e.position.copy(f(j*1.79+.51+t*tau*(j===1?-3:2)/7));e.userData.move(0)
  }
  ball(0,0,0,.225,0)
 }else if(id===2){
  const f=(a,i)=>v(.44*Math.cos(a+i*Math.PI),a/4.8,.44*Math.sin(a+i*Math.PI));
  for(let j=0;j<2;j++)tube(Array.from({length:90},(_,i)=>f(i/89*9.6-4.8,j)),.063,j);
  for(let i=-7;i<=7;i++){let a=i*.63;let p=f(a,0),q=f(a,1);
   tube([p,v(0,a/4.8,0),q],.026,0);ball(...p.toArray(),.068);ball(...q.toArray(),.068,1)}
  group.rotation.z=-.52
 }else{
  // Splayed pages and stitched covers
  for(let sign of [-1,1])for(let k=0;k<9;k++){
   let a=new T.Shape(),b=k/8;
   a.moveTo(0,0);a.quadraticCurveTo(.34,.04+.39*b,.89,.08+.3*b);a.lineTo(.89,.054+.30*b);a.quadraticCurveTo(.34,.014+.39*b,0,-.025);a.closePath();
   const page=add(new T.ExtrudeGeometry(a,{depth:1.25,bevelEnabled:false}),0,b*.12-.19,-.625,k===0?1:0);page.scale.x=sign
  }
  for(let i=0;i<5;i++)for(let side of [-1,1]){
   tube(Array.from({length:10},(_,j)=>{let a=(j+2)/13;return v(side*(.68*a+.21*a*a),.88*a-.54*a*a-.06,-.37+.17*i)}),.005,1)
  }
  const leaf=add(new T.PlaneGeometry(1,1,32,8)),g=leaf.geometry,{position:p,uv}=g.attributes;
  leaf.frustumCulled=false;
  leaf.userData.move=t=>{
   const f=Math.min(1,(t%3.5)/2.92),a=Math.PI*f*f*(3-2*f);
   for(let i=0;i<p.count;i++){
    let u=uv.getX(i),z=uv.getY(i)-.5,h=a-(.58*u+.24*z)*Math.sin(a);
    p.setXYZ(i,(.68*u+.21*u*u)*Math.cos(h),-.056+.86*u-.48*u*u+.72*u*Math.sin(h),1.25*z)
   }
   p.needsUpdate=true;g.computeVertexNormals()
  };
  group.rotation.x=.68;group.rotation.z=-.14
 }
 return group
}
if(typeof module!='undefined')module.exports=exhibit;
