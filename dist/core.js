const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const stage3=document.querySelector('#scene')
function robot(){
 const T=THREE, renderer=new T.WebGLRenderer({alpha:true,antialias:true}), world=new T.Scene(), cam=new T.OrthographicCamera(-4,4,4,-4,.1,50)
 cam.position.z=12
 function resize(){
 let w=stage3.clientWidth,h=stage3.clientHeight,k=Math.max(3.55,3.45*h/w)
 cam.top=k;cam.bottom=-k;cam.right=k*w/h;cam.left=-cam.right;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h)
 }
 resize();addEventListener('resize',resize)
 const paint=(color,metalness=.24,roughness=.23)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const porcelain=paint(0xe0eaff),black=paint(0x090f25,.52,.24),joint=paint(0x30395d),blue=paint(0x4343ec),light=c=>new T.MeshBasicMaterial({color:c}),led=light(0x7bffff),ice=light(0xffffff)
 function attach(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...pos)=>attach(p,new T.Group(),...pos)
 function mesh(p,g,m,...pos){return attach(p,new T.Mesh(g,m),...pos)}
 const sphere=new T.SphereGeometry(1,64,40)
 function oval(p,m,x,y,z,a,b,c,power=1){
 let g=sphere
 if(power!==1){g=g.clone();let v=g.attributes.position;for(let i=0;i<v.array.length;i++){let q=v.array[i];v.array[i]=Math.sign(q)*Math.pow(Math.abs(q),power)}g.computeVertexNormals()}
 let obj=mesh(p,g,m,x,y,z);obj.scale.set(a,b,c);return obj
 }
 function ring(p,m,r,t,x,y,z){return mesh(p,new T.TorusGeometry(r,t,12,140),m,x,y,z)}
 world.add(new T.HemisphereLight(0xe0edff,0x5041af,1.65))
 for(let [c,i,x,y,z] of [[0xffffff,2.45,-4,6,5],[0x36deff,4,-5,1,-3],[0x7660ff,5,5,2,-3],[0x3955ff,1.8,0,-4,1]])attach(world,new T.DirectionalLight(c,i),x,y,z)
 const bot=group(world,.32,-.14),head=group(bot,0,1),eyes=[]
 oval(head,porcelain,0,0,0,1.49,1.11,1.05,.74)
 oval(head,joint,0,-.01,.46,1.41,1.007,.79,.71)
 oval(head,black,0,-.01,.54,1.395,.987,.787,.71)
 function arc(p,m,points,r){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),36,r,8),m)}
 arc(head,led,[[-.17,-.19,1.325],[0,-.27,1.34],[.17,-.19,1.325]],.027)
 arc(head,light(0x596888),[[-1.09,.5,1.015],[-.86,.73,1.016],[-.43,.82,1.044]],.015)
 for(let d of [-1,1]){
 eyes.push(oval(head,led,d*.56,.095,1.307,.113,.26,.062,.84))
 for(let j=0;j<3;j++)oval(head,light(0x627ffc),d*(.77+.065*j),-.23,1.26-.015*j,.017,.054,.022).rotation.z=-.34
 let ear=group(head,d*1.43,0,0);ear.rotation.y=d*Math.PI/2
 oval(ear,joint,0,0,0,.58,.61,.22,.65);oval(ear,porcelain,0,0,.14,.52,.55,.18,.65)
 ring(ear,blue,.355,.058,0,0,.306);ring(ear,led,.34,.023,0,0,.36)
 }
 oval(bot,black,0,-.22,0,.49,.35,.46)
 oval(bot,porcelain,0,-1,0,.98,.86,.72,.82)
 oval(bot,black,0,-1.65,0,.69,.37,.58)
 oval(bot,blue,0,-1.83,0,.56,.22,.5)
 ring(bot,led,.435,.049,0,-1.99,0).rotation.x=Math.PI/2
 oval(bot,black,0,-.95,.706,.36,.36,.075)
 ring(bot,led,.27,.025,0,-.95,.77)
 arc(bot,ice,[[-.10,-.82,.79],[-.10,-1.08,.79],[.035,-1.07,.79],[.13,-.95,.79],[.035,-.83,.79],[-.10,-.82,.79]],.026)
 let forearms=[]
 for(let d of [-1,1]){
 let shoulder=group(bot,d*.88,-.66,0);shoulder.rotation.z=d*1.03
 oval(shoulder,joint,0,0,0,.3,.32,.31);oval(shoulder,porcelain,0,-.42,0,.33,.55,.34)
 let elbow=group(shoulder,0,-.83,.03);forearms.push(elbow)
 oval(elbow,black,0,0,0,.255,.26,.25)
 oval(elbow,porcelain,0,-.45,0,.32,.49,.34)
 ring(elbow,blue,.26,.055,0,-.69,0).rotation.x=Math.PI/2
 oval(elbow,joint,0,-.85,0,.18,.22,.18)
 let hand=group(elbow,0,-1.13,0)
 oval(hand,porcelain,0,0,0,.35,.32,.225,.8)
 for(let j=-1;j<=1;j++)oval(hand,porcelain,j*.235,-.37,0,.105,.27-.055*Math.abs(j),.12,.8).rotation.z=j*.15
 oval(hand,porcelain,d*.335,-.045,.12,.128,.24,.13).rotation.z=d*.83
 }
 const cube=group(world,-2.23,.48,.85)
 for(let size of [.43,.77]){
 const g=new T.BoxGeometry(size,size,size)
 cube.add(new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:0x84faff})))
 if(size>.5){let v=new T.EdgesGeometry(g).attributes.position;for(let j=0;j<v.count;j+=2)mesh(cube,new T.TubeGeometry(new T.LineCurve3(new T.Vector3().fromBufferAttribute(v,j),new T.Vector3().fromBufferAttribute(v,j+1)),1,.009,6),led)}
 cube.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x226dff,emissive:0x125eee,transparent:true,opacity:size<.5?.9:.58})))
 }
 attach(cube,new T.PointLight(0x21dfff,4,3),0,0,0)
 const dust=group(world),mat=new T.PointsMaterial({color:0x89bcff,size:.025,transparent:true,opacity:.8})
 dust.add(new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:750},()=>new T.Vector3(Math.random()*10-5,Math.random()*7-3.5,-3))),mat))
 for(let i=0;i<3;i++){
 let orbit=ring(world,new T.MeshBasicMaterial({color:0x748aff,transparent:true,opacity:.28}),2.92+i*.32,.006,0,0,-3)
 orbit.rotation.set(.3+i*.28,.18,.2,'ZXY');orbit.rotation.z=.55
 let dot=group(orbit);oval(dot,i===1?ice:led,2.92+i*.32,0,0,.045,.045,.045);orbit.userData.dot=dot
 }
 let mx=0,my=0,wave=-10
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.6;my=e.clientY/innerHeight-.5})
 stage3.onclick=()=>wave=performance.now()/1000
 function frame(ms){
 let t=ms/1000
 if(stage3.getBoundingClientRect().bottom>0){
 bot.position.y=-.06+.12*Math.sin(t*1.65)
 head.rotation.set(.05+my*.36+.065*Math.sin(t*1.4),-.24+mx*.6+.12*Math.sin(t),.085*Math.sin(t*1.2))
 bot.rotation.y=-.12
 eyes.forEach(e=>e.scale.y=.26*Math.min(1,.09+Math.abs(t%4-3.1)*10))
 forearms[0].rotation.set(-.45,-.1,-1.56+.06*Math.sin(t*2))
 forearms[1].rotation.set(-.18,0,1.61+.29*Math.sin(t*6)*(t-wave<2||t%8<2?1:.14))
 cube.rotation.set(.52+t*.6,.65+t,.33);cube.position.y=1.13+.08*Math.sin(t*2)
 dust.rotation.z=t*.017
 world.children.forEach(o=>{if(o.userData.dot)o.userData.dot.rotation.z=t*.42+o.id})
 renderer.render(world,cam)
 }
 if(!reduced)requestAnimationFrame(frame)
 }
 frame(0);stage3.append(renderer.domElement)
}
try{robot()}catch(e){stage3.classList.add('fallback')}
