// Viento de papel · un juego de Banegas Dev · https://www.youtube.com/@BanegasDev
// Imágenes: Nano Banana 3. Código: primera versión de Gemini Neon, rehecha por GPT Astra 6 y preparada para la web por Claude Opus 5.5.
//
// Cómo está hecho:
//   1. REGLAS    la física y los obstáculos, sin dibujar nada
//   2. DIBUJO    las cinco capas, el avión, las torres y los globos
//   3. CONTROLES teclado, botones y el bucle del juego

// ───────── 1. REGLAS ─────────
// vel: velocidad de cada capa en píxeles por segundo. Lejos, lento; cerca, rápido. Cambia los números y prueba.
// ruta: obstáculos como [segundo en que llegan, altura, tipo]. Tipo 0 = torre, 1 = globo.
const vel=[4,16,31,53,84],ruta=[[2.1,505,0],[4.23,392,1],[6.7,444,0],[8.98,391,1],[11.29,422,0]]
function inicio(){return {n:0,x:185,y:490,vx:0,vy:0,p:0,spin:0,trail:[],puntos:0,fin:'',dir:0,aire:false}}
function obstaculos(s){return ruta.map(([t,y,tipo])=>({x:185+185*(t-s.n/60),y:y+tipo*24*Math.sin((s.n/60-t)*2.6),tipo}))}
function paso(s,dir,aire){
 if(s.fin)return
 const dt=1/60
 s.dir=dir;s.aire=aire;s.n++
 if(s.n%2===0){s.trail.unshift([s.x,s.y]);s.trail.length=Math.min(20,s.trail.length)}
 s.p+=(Number(aire)-s.p)*(aire?.19:.23)
 s.spin+=(3+23*s.p)*dt
 s.vx=(s.vx+dir*980*dt)*.90
 s.vy=(s.vy+(540-1180*s.p)*dt)*.97
 s.x=Math.max(65,Math.min(460,s.x+s.vx*dt))
 s.y+=s.vy*dt
 if(s.y>665)s.fin='Caída'
 if(s.y<95)s.fin='Techo'
 let aprobados=0
 for(const b of obstaculos(s)){
   let dx=s.x-b.x,dy=s.y-b.y
   if(!b.tipo&&Math.hypot(Math.max(0,Math.abs(dx)-54),Math.min(0,dy))<14)s.fin='Edificio'
   if(b.tipo&&(Math.hypot(dx,dy*.88)<54||Math.hypot(dx,dy-42)<24))s.fin='Globo'
   if(dx>70)aprobados++
 }
 s.puntos=aprobados
 if(!s.fin&&s.n===780)s.fin='Meta'
}

// ───────── 2. DIBUJO ─────────
function piezas(c){
 const PI=Math.PI
 function poly(coords,color){
  c.fillStyle=color;c.beginPath();for(let [x,y] of coords)c.lineTo(x,y);c.closePath();c.fill()
 }
 function avion(x,y,a=0,k=1){
  c.save();c.translate(x,y);c.rotate(a);c.scale(k,k)
  c.shadowBlur=19;c.shadowColor='#28194699';c.shadowOffsetY=14
  poly([[-88,-53],[99,-8],[-42,51],[-38,8]],'#E6E3FF');c.shadowBlur=c.shadowOffsetY=0
  poly([[-88,-53],[99,-8],[-38,8]],'#fffffa')
  poly([[-38,8],[99,-8],[-42,51]],'#6C60C2')
  poly([[-42,51],[-23,13],[99,-8]],'#30254f')
  poly([[-23,13],[99,-8],[0,44]],'#e6dcff')
  poly([[0,44],[99,-8],[13,29]],'#ff8a1f')
  c.restore()
 }
 function star(x,y,size,angle){
  c.save();c.translate(x,y);c.rotate(angle)
  let points=Array.from({length:10},(_,j)=>[Math.sin(j*PI/5)*(j%2?.5:1)*size,-Math.cos(j*PI/5)*(j%2?.5:1)*size])
  c.shadowBlur=32;c.shadowColor='#ff9900';poly(points,'#ffffcc');c.shadowBlur=0;c.scale(.77,.77);poly(points,'#ff9b16');c.restore()
 }
 return {avion,star}
}

function teatro(c,png){
 const a=piezas(c),pi=Math.PI,oro='#ffdb73',mar='#17112e',hielo='#adfff8'
 function rect(x,y,w,h,co,r=0){c.fillStyle=co;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fill()}
 function tr(x,y,X,Y,k,col){c.lineCap='round';c.strokeStyle=col;c.lineWidth=k;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function grad(y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function fondo(j,t,corregir=1){
  let h=960+(j===3?60*corregir:0),w=h*16/9
  c.drawImage(png[j],270-w/2-(t-6.5)*vel[j],j===3?38*corregir:0,w,h)
 }
 function fan(x,y,p,t){
  c.save();c.translate(x,y)
  rect(-38,23,76,14,mar,7);rect(-20,12,40,14,'#504298',4)
  rect(-59,-3,118,23,mar,12);rect(-57,-2,114,18,grad(0,17,'#988ad2','#38316a'),9)
  for(let i=-4;i<=4;i++)rect(i*11-3,6,6,6,i<=8*p-4&&p>.08?hielo:'#271c54',2)
  c.scale(1,.42);oval(0,-9,60,50,oro);oval(0,-9,55,45,'#131638');c.translate(0,-9);c.rotate(t)
  for(let i=0;i<5;i++){c.rotate(2*pi/5);c.fillStyle=p>.06?hielo:'#9286dd';c.beginPath();c.moveTo(1,1);c.bezierCurveTo(11,-24,34,-23,43,-7);c.bezierCurveTo(45,8,28,13,1,1);c.fill()}
  oval(0,0,11,11,mar);oval(0,0,8,8,oro);c.restore()
 }
 function flujo(s){
  if(s.p<.02)return
  c.save();let h=Math.max(25,703-s.y);c.globalAlpha=s.p
  let g=grad(711,-h,'#adfff85c','#adfff800')
  c.fillStyle=g;c.beginPath();c.moveTo(s.x-53,712);c.lineTo(s.x+53,712);c.lineTo(s.x+22,712-h);c.lineTo(s.x-22,712-h);c.fill()
  for(let i=0;i<19;i++){
   let u=(s.n/41+i*.381)%1,x=s.x+((i*23%81)-40)*(1-u*.4)+6*Math.sin(u*9+i),y=694-h*u
   c.globalAlpha=Math.sin(pi*u)*s.p;tr(x,y,x+Math.cos(i+u*8)*3,y+4+16*((i%4)/4),2,hielo)
  }c.restore()
 }
 function torre(x,y){
  c.save();c.translate(x,y)
  rect(-37,0,74,900,grad(0,165,'#584881','#191936'),4);rect(18,5,18,900,'#100e2b7c')
  for(let i=0;i<7;i++){
   for(let j=-1;j<=1;j++){
    let u=j*21-6,v=i*45+21;rect(u-2,v-2,16,28,mar,7);rect(u,v,12,24,(i+j)%3?grad(v,24,'#fa964c','#ffe595'):'#433b65',6);tr(u+6,v+2,u+6,v+23,1.6,mar);tr(u,v+11,u+11,v+11,2,mar)
   }
   rect(-37,i*45+50,74,5,'#16132e')
  }
  rect(-42,0,84,12,mar,4);rect(-42,0,84,5,oro,3)
  for(let j=-1;j<=1;j++){tr(j*19-5,9,j*19,5,2.5,'#ff9561');tr(j*19,5,j*19+5,9,2.5,'#ff9561')}
  c.restore()
 }
 function globo(x,y,t){
  c.save();c.translate(x,y);c.rotate(.09*Math.sin(2*t))
  for(let j of [-1,1])tr(j*7,42,j*23,7,2,'#351639')
  rect(-10,38,20,15,mar,4);rect(-10,38,20,5,oro,2)
  for(let [r,col] of [[38,'#601939'],[36,'#ff5751'],[26,'#ffe6a4'],[13,'#f44257']]){
   c.beginPath();c.moveTo(-r*.32,29);c.bezierCurveTo(-r*.6,19,-r,-1,-r,-14);c.bezierCurveTo(-r,-58,r,-58,r,-14);c.bezierCurveTo(r,-1,r*.6,19,r*.32,29);c.fillStyle=col;c.fill()
  }rect(-13,24,26,6,'#96234d',3);oval(-15,-32,7,4,'#ffffff88');c.restore()
 }
 function frame(s){
  let t=s.n/60
  for(let i=0;i<4;i++)fondo(i,t)
  for(let b of obstaculos(s)){if(b.tipo===0)torre(b.x,b.y);else globo(b.x,b.y,t)}
  for(let [j,h] of s.trail.entries())oval(h[0]-36-3*j,h[1],3-j*.125,3-j*.125,'#fff7dfc0')
  let rot=Math.atan(s.vy/380)*.8
  a.avion(s.x,s.y,rot,.44)
  fondo(4,t);flujo(s);fan(s.x,715,s.p,s.spin)
  if(s.fin==='Meta')for(let k=0;k<9;k++)a.star(57+52*k,360-48*Math.sin(k*pi/8),10+k%3*3,t+k)
 }
 return {frame,fondo,fan,globo,torre}
}

// ───────── 3. CONTROLES ─────────
(async()=>{
 const $=s=>document.querySelector(s),c=$('canvas').getContext('2d')
 c.scale(2,2)
 const capas=await Promise.all([1,2,3,4,5].map(async n=>{const im=new Image();im.src='capa'+n+'.webp';await im.decode();return im}))
 const escena=teatro(c,capas),teclas=['ArrowLeft','Space','ArrowRight'],pulsadas=new Map()
 let s=inicio(),jugando=false,resto=0,antes=0
 const ayuda={Edificio:'Sube antes de llegar al borde.',Globo:'Suelta el viento para pasar por debajo.',Caída:'Dale un poco más de aire.',Techo:'Suelta antes de subir tanto.'}
 const nombre={Edificio:'¡Chocaste!',Globo:'¡El globo!',Caída:'Se cayó',Techo:'¡Muy alto!',Meta:'¡Lo lograste!'}
 function dibujar(){escena.frame(s);$('#fill').style.width=100*s.n/780+'%';$('#count').textContent=s.puntos+' / 5'}
 function empezar(){if(jugando)return;jugando=true;s=inicio();antes=performance.now();resto=0;$('section').hidden=true;requestAnimationFrame(bucle)}
 // La física avanza siempre a 60 pasos por segundo, aunque la pantalla vaya más rápido o más lento
 function bucle(t){
  resto+=Math.min(100,Math.max(0,t-antes));antes=t
  const k=new Set(pulsadas.values())
  while(resto>=1000/60&&!s.fin){paso(s,Number(k.has('ArrowRight'))-Number(k.has('ArrowLeft')),k.has('Space'));resto-=1000/60}
  dibujar()
  if(!s.fin)return requestAnimationFrame(bucle)
  jugando=false;$('section').hidden=false;$('h1').textContent=nombre[s.fin]
  $('p').textContent=s.fin==='Meta'?'Cinco obstáculos. Un avión de papel.':s.puntos+' de 5 · '+ayuda[s.fin]
  $('#start').textContent='Volver a jugar'
 }
 function tecla(id,k,activa){
  if(activa){pulsadas.set(id,k);if(!jugando&&k==='Space')empezar()}else pulsadas.delete(id)
  for(const n of teclas)$('#'+n).classList.toggle('on',[...pulsadas.values()].includes(n))
 }
 for(const k of teclas){const el=$('#'+k);el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);tecla(e.pointerId,k,true)};el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>tecla(e.pointerId,k,false)}
 window.onkeydown=e=>{if(teclas.includes(e.code)){e.preventDefault();if(!e.repeat)tecla(e.code,e.code,true)}if(e.code==='Enter'&&!jugando)empezar()}
 window.onkeyup=e=>tecla(e.code,e.code,false)
 window.onblur=()=>{pulsadas.clear();tecla('',null,false)}
 window.oncontextmenu=e=>e.preventDefault()
 $('#start').onclick=empezar;dibujar()
})()
