/* Continuous, depth-aware orbital scene and scroll-driven project stack. */
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.hero');
const orbit=document.querySelector('#orbit');
const work=document.querySelector('#work');
const pin=document.createElement('div');
pin.className='work-pin';
while(work.firstChild)pin.append(work.firstChild);
work.append(pin);
let cards=[],phase=-.65,lastTime=0,scrollYLast=scrollY,scrollVelocity=0;
let pointer={x:0,y:0},smoothed={x:0,y:0},dragging=false,dragX=0,dragDistance=0;
let hovered=null,orbitSpeed=.075,metrics={w:innerWidth,h:hero.offsetHeight},workProgress=-1;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const heroCenter=document.querySelector('.hero-center');
const decorationLayers=[['.blue-ink',-30,-20],['.orange-ink',38,25],['.fine-yellow',22,-16],['.yellow-ink',-20,16],['.short-ink',28,-12],['.star-top',46,-35],['.star-bottom',-38,26]].map(([selector,x,y])=>({element:document.querySelector(selector),x,y}));
let orbitGeometry={};
function measure(){
 const box=hero.getBoundingClientRect();
 metrics={w:hero.clientWidth,h:hero.offsetHeight,left:box.left,top:box.top+scrollY};
 const mobile=metrics.w<600,rx=metrics.w*(mobile?.60:.405),ry=metrics.h*(mobile?.32:.345),steps=180,arc=[0];
 let total=0,previousX=rx,previousY=0;
 for(let step=1;step<=steps;step++){
  const angle=step/steps*Math.PI*2,x=rx*Math.cos(angle),y=ry*Math.sin(angle);
  total+=Math.hypot(x-previousX,y-previousY);arc.push(total);previousX=x;previousY=y;
 }
 orbitGeometry={rx,ry,steps,arc,total,mobile};
}
measure();
addEventListener('resize',measure,{passive:true});
const orbitObserver=new MutationObserver(()=>{cards=[...orbit.querySelectorAll('.orbit-card')];measure();});
orbitObserver.observe(orbit,{childList:true});
cards=[...orbit.querySelectorAll('.orbit-card')];
document.addEventListener('pointermove',e=>{
 pointer.x=clamp(((e.clientX-metrics.left)/metrics.w-.5)*2,-1,1);
 pointer.y=clamp(((e.clientY-(metrics.top-scrollY))/metrics.h-.5)*2,-1,1);
 if(dragging){const dx=e.clientX-dragX;phase+=dx*.003;dragDistance+=Math.abs(dx);dragX=e.clientX;}
});
document.documentElement.addEventListener('pointerleave',()=>{pointer={x:0,y:0};hovered=null;dragging=false;});
orbit.addEventListener('pointerover',e=>{hovered=e.target.closest('.orbit-card');});
orbit.addEventListener('pointerout',e=>{if(!e.relatedTarget?.closest('.orbit-card'))hovered=null;});
hero.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){dragging=true;dragX=e.clientX;dragDistance=0;}});
addEventListener('pointerup',()=>{dragging=false;});
orbit.addEventListener('click',e=>{if(dragDistance>8){e.preventDefault();dragDistance=0;}},true);
function revealEntries(entries){for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('entered');revealObserver.unobserve(entry.target);}}
const revealObserver=new IntersectionObserver(revealEntries,{threshold:.12,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.service-layout,.about-photo,.about-copy,.experience-row,.contact h2,.contact-link').forEach((el,i)=>{el.classList.add('motion-reveal');el.style.setProperty('--reveal-delay',`${i%3*.08}s`);revealObserver.observe(el);});
const services=document.querySelector('.services');
const servicesTitle=services.querySelector('h2');
services.classList.add('services-motion-ready');
services.querySelectorAll('.underline path').forEach(path=>path.setAttribute('pathLength','1'));
const servicesEntrance=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting){services.classList.add('services-playing');servicesEntrance.unobserve(entry.target);}
 }
},{threshold:.35,rootMargin:'0px 0px -7% 0px'});
servicesEntrance.observe(servicesTitle);
let reelCards=[],reelPosition=null,reelTime=0,reelSize={width:0,height:0,perspective:1000};
let reelLayoutDirty=true,reelLastScroll=NaN,reelSettled=false;
addEventListener('resize',()=>{reelLayoutDirty=true;},{passive:true});
const smoothstep=(low,high,value)=>{const t=clamp((value-low)/(high-low),0,1);return t*t*(3-2*t);};
function buildReel(){
 const stage=document.querySelector('.feature-stage');
 stage.innerHTML='<div class="reel-world"></div>';
 const world=stage.firstElementChild;
 projects.slice(0,6).forEach((project,index)=>{
  const card=document.createElement('article');card.className='reel-card';card.dataset.index=index;
  card.innerHTML='<a class="reel-link" href="#project/'+project.slug+'"><div class="reel-image"><img src="'+imgUrl(project.thumbnail)+'" alt="'+escapeHTML(project.title)+'" decoding="async"></div><div class="reel-caption"><h3>'+escapeHTML(project.title)+'</h3><span class="reel-open">View case study</span><p>'+escapeHTML(project.badges[1]||project.badges[0])+'<span>/</span>'+escapeHTML(project.category)+'</p></div></a>';
  world.append(card);reelCards.push(card);
 });
 document.querySelector('.feature-controls>p').textContent='Scroll to explore projects';
}
function updateStack(){
 if(!projects.length)return;
 if(!reelCards.length){buildReel();reelLayoutDirty=true;}
 if(!reelLayoutDirty&&reelSettled&&reelLastScroll===scrollY)return;
 reelLastScroll=scrollY;
 const now=performance.now(),dt=Math.min((now-reelTime)/1000||0,.05);reelTime=now;
 if(dialog.open)return;
 const viewportHeight=pin.offsetHeight,viewportWidth=pin.clientWidth;
 // A full screen of travel per project gives the reel the same pace as the reference.
 if(reelLayoutDirty)work.style.height=(viewportHeight*(1+(reelCards.length-1)*(viewportWidth<780?.95:1.1)))+'px';
 const rect=work.getBoundingClientRect(),travel=work.offsetHeight-viewportHeight;
 const raw=clamp(-rect.top/Math.max(1,travel),0,1)*(reelCards.length-1);
 if(reelPosition===null||reduceMotion.matches)reelPosition=raw;
 else reelPosition+=(raw-reelPosition)*(1-Math.exp(-dt*7));
 reelSettled=Math.abs(raw-reelPosition)<.0001;
 if(reelSettled)reelPosition=raw;
 const mobile=viewportWidth<780;
 const frameWidth=Math.min(viewportWidth*(mobile?.86:.72),viewportHeight*(mobile?.62:.54)*16/9);
 const frameHeight=frameWidth*9/16,perspective=viewportHeight*1.375;
 reelSize={width:frameWidth,height:frameHeight,perspective};
 if(reelLayoutDirty){pin.style.setProperty('--reel-width',frameWidth+'px');pin.style.setProperty('--reel-height',frameHeight+'px');pin.style.setProperty('--reel-perspective',perspective+'px');reelLayoutDirty=false;}
 const index=clamp(Math.round(reelPosition),0,reelCards.length-1);
 if(featureIndex!==index||workProgress!==index){featureIndex=index;renderFeature();workProgress=index;}
 reelCards.forEach((card,i)=>{
  const distance=i-reelPosition,abs=Math.abs(distance),behind=distance>=0;
  const x=frameWidth*1.37*Math.sin(distance*1.1)*(behind?1:1+abs*.14);
  const y=-frameHeight*.37*Math.sin(distance*.95);
  const z=behind?-perspective*.5*distance:perspective*.48*Math.min(-distance,1.45);
  const yaw=-.55*Math.sin(clamp(distance,-1.5,1.5));
  const roll=.16*Math.sin(distance*1.2);
  const opacity=1-smoothstep(behind?1.9:1.1,behind?2.9:1.65,abs);
  card.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+yaw+'rad) rotateZ('+roll+'rad)';
  card.style.opacity=opacity;card.style.visibility=opacity<.002?'hidden':'visible';
  card.style.zIndex=String(100-i);card.dataset.active=String(i===index);
  card.querySelector('.reel-caption').style.opacity=1-smoothstep(.08,.35,abs);
  card.querySelector('a').tabIndex=i===index?0:-1;
  card.setAttribute('aria-hidden',String(i!==index));
 });
 document.querySelector('.counter-line').style.setProperty('--reel-progress',(reelPosition/(reelCards.length-1)*100)+'%');
 document.body.classList.toggle('viewing-work',rect.top<=1&&rect.bottom>=viewportHeight-1);
 work.dataset.reelPosition=reelPosition.toFixed(3);
}
function goToFeature(direction){
 if(!reelCards.length)return;
 const target=clamp(Math.round(reelPosition)+direction,0,reelCards.length-1);
 const top=scrollY+work.getBoundingClientRect().top+(work.offsetHeight-pin.offsetHeight)*(target/(reelCards.length-1));
 window.scrollTo({top,behavior:reduceMotion.matches?'instant':'smooth'});
}
document.querySelector('#next').addEventListener('click',()=>goToFeature(1));
document.querySelector('#previous').addEventListener('click',()=>goToFeature(-1));
function frame(time){
 const dt=Math.min((time-lastTime)/1000||0,.05);lastTime=time;
 const delta=scrollY-scrollYLast;scrollYLast=scrollY;scrollVelocity+=(delta-scrollVelocity)*.12;
 const ease=1-Math.exp(-dt*12);
 smoothed.x+=(pointer.x-smoothed.x)*ease;smoothed.y+=(pointer.y-smoothed.y)*ease;
 const heroTop=metrics.top-scrollY;
 const active=heroTop+metrics.h>0&&heroTop<innerHeight&&!document.hidden;
 if(active&&cards.length){
  orbitSpeed+=((hovered?.012:.075)-orbitSpeed)*(1-Math.exp(-dt*5));
  if(!reduceMotion.matches&&!dragging)phase+=dt*orbitSpeed+scrollVelocity*.00018;
  const {rx,ry,steps,arc,total,mobile}=orbitGeometry;
  const cx=metrics.w*.5,cy=metrics.h*(mobile?.445:.48);
  for(let i=0;i<cards.length;i++){
   const turn=(i/cards.length+phase/(Math.PI*2)+(reduceMotion.matches?0:(smoothed.x*.32+smoothed.y*.12)/(Math.PI*2)))%1;
   const target=((turn+1)%1)*total;
   let step=1;while(step<steps&&arc[step]<target)step++;
   const fraction=(target-arc[step-1])/(arc[step]-arc[step-1]||1);
   const a=(step-1+fraction)/steps*Math.PI*2;
   // The near plane sits diagonally at lower right, matching the reference ring.
   const depth=(Math.sin(a+.65)+1)/2;
   const scale=.46+Math.pow(depth,1.3)*.88;
   const px=reduceMotion.matches?0:smoothed.x*65*(.3+depth);
   const py=reduceMotion.matches?0:smoothed.y*42*(.3+depth);
   const x=cx+Math.cos(a)*rx+px;
   const y=cy+Math.sin(a)*ry+py;
   const tilt=(i%2?1:-1)*(3+i%4)+Math.sin(a)*2;
   const el=cards[i];
   const tiltX=-Math.sin(a)*3+(reduceMotion.matches?0:-smoothed.y*10);
   const tiltY=Math.cos(a)*6+(reduceMotion.matches?0:smoothed.x*13);
   el.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%) scale(${scale.toFixed(4)}) rotate(${tilt.toFixed(2)}deg) perspective(1100px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
   const layer=String(2+Math.round(depth*6));
   if(el.style.zIndex!==layer)el.style.zIndex=layer;
  }
  if(!reduceMotion.matches){
   heroCenter.style.translate=`${(-smoothed.x*13).toFixed(2)}px ${(-smoothed.y*9).toFixed(2)}px`;
   for(const layer of decorationLayers){
    if(layer.element)layer.element.style.translate=(smoothed.x*layer.x).toFixed(2)+'px '+(smoothed.y*layer.y).toFixed(2)+'px';
   }
  }
 }
 updateStack();
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
document.querySelectorAll('.service-list details').forEach(el=>el.addEventListener('toggle',()=>{
 if(el.open)document.querySelectorAll('.service-list details').forEach(other=>{if(other!==el)other.open=false;});
}));

// A short-lived pencil ribbon follows the actual cursor path.
const pencilCanvas=document.createElement('canvas');
pencilCanvas.className='cursor-pencil';
pencilCanvas.setAttribute('aria-hidden','true');
document.body.append(pencilCanvas);
const pencil=pencilCanvas.getContext('2d');
const pencilColors=['#2d77f0','#8A00FF','#ff7928','#f5d93f'];
let pencilPoints=[],pencilStroke=0,pencilLast=null,pencilFrame=0;
const pencilLifetime=300,pencilMaxLength=200;
function sizePencil(){
 const ratio=Math.min(devicePixelRatio||1,2);
 pencilCanvas.width=Math.round(innerWidth*ratio);
 pencilCanvas.height=Math.round(innerHeight*ratio);
 pencilCanvas.style.width=`${innerWidth}px`;
 pencilCanvas.style.height=`${innerHeight}px`;
 pencil.setTransform(ratio,0,0,ratio,0,0);
 pencilPoints=[];pencilLast=null;
}
sizePencil();
addEventListener('resize',sizePencil,{passive:true});
function drawPencil(time){
 pencilFrame=0;
 pencil.clearRect(0,0,innerWidth,innerHeight);
 pencilPoints=pencilPoints.filter(p=>time-p.time<pencilLifetime);
 let trailLength=0;
 for(let i=pencilPoints.length-1;i>0;i--){
  const a=pencilPoints[i-1],b=pencilPoints[i];
  if(a.stroke===b.stroke)trailLength+=Math.hypot(b.x-a.x,b.y-a.y);
  if(trailLength>pencilMaxLength){pencilPoints.splice(0,i);break;}
 }
 pencil.lineCap='round';pencil.lineJoin='round';
 for(let i=1;i<pencilPoints.length;i++){
  const a=pencilPoints[i-1],b=pencilPoints[i];
  if(a.stroke!==b.stroke)continue;
  const alpha=Math.pow(Math.max(0,1-(time-b.time)/pencilLifetime),1.5);
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
  const nx=-dy/len,ny=dx/len;
  // Several fine, uneven strands give the mark a dry-pencil edge.
  for(let strand=0;strand<3;strand++){
   const offset=(strand-1)*.5;
   const grain=Math.sin(i*2.4+strand*1.7)*.38;
   pencil.globalAlpha=alpha*(strand===1?.5:.22);
   pencil.strokeStyle=pencilColors[b.color];
   pencil.lineWidth=strand===1?1.2:.5;
   pencil.beginPath();
   pencil.moveTo(a.x+nx*(offset+grain),a.y+ny*(offset+grain));
   pencil.lineTo(b.x+nx*(offset-grain),b.y+ny*(offset-grain));
   pencil.stroke();
  }
 }
 pencil.globalAlpha=1;
 if(pencilPoints.length)pencilFrame=requestAnimationFrame(drawPencil);
}
document.addEventListener('pointermove',event=>{
 if(event.pointerType==='touch'||reduceMotion.matches||dialog.open)return;
 const now=performance.now();
 const batch=event.getCoalescedEvents?.()||[];
 for(const sample of batch.length?batch:[event]){
  if(!pencilLast||now-pencilLast.time>170||Math.hypot(sample.clientX-pencilLast.x,sample.clientY-pencilLast.y)>220)pencilStroke++;
  const point={x:sample.clientX,y:sample.clientY,time:now,stroke:pencilStroke,color:Math.floor(pencilStroke/2)%pencilColors.length};
  if(pencilLast&&point.stroke===pencilLast.stroke&&Math.hypot(point.x-pencilLast.x,point.y-pencilLast.y)<1.3)continue;
  pencilPoints.push(point);pencilLast=point;
 }
 if(pencilPoints.length>450)pencilPoints.splice(0,pencilPoints.length-450);
 if(!pencilFrame)pencilFrame=requestAnimationFrame(drawPencil);
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{pencilLast=null;});
addEventListener('blur',()=>{pencilLast=null;});
reduceMotion.addEventListener('change',()=>{pencilPoints=[];pencilLast=null;pencil.clearRect(0,0,innerWidth,innerHeight);});
