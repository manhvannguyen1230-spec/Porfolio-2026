(() => {
 const layout=document.querySelector('.constellation-layout'),canvas=document.querySelector('#service-sculpture'),ctx=canvas.getContext('2d');
 const nodes=[...layout.querySelectorAll('.discipline-node')],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const colors=[[40,120,240],[255,116,21],[138,0,255]],TAU=Math.PI*2,count=81,strands=18;
 const normalize=v=>{const length=Math.hypot(...v)||1;return v.map(n=>n/length);};
 const project=([x,y,z])=>{const a=.94*x+.34*z,b=.94*y-.34*z;return [.97*a-.24*b,.24*a+.97*b];};
 const curves=[t=>[68*(Math.sin(t)+2*Math.sin(2*t)),68*(Math.cos(t)-2*Math.cos(2*t)),-55*Math.sin(3*t)],t=>[(t/TAU-.5)*370,84*Math.sin(2.5*t),84*Math.cos(2.5*t)],t=>[172*Math.sin(t),104*Math.sin(2*t),110*Math.cos(t)]];
 // Matching curve samples and circular cross-sections make all three shapes morph smoothly.
 const geometry=curves.map(curve=>Array.from({length:count},(_,i)=>{
  const t=i/(count-1)*TAU,position=curve(t),next=curve(t+.001);
  const tangent=normalize(next.map((n,k)=>n-position[k])),normal=normalize([-tangent[1],tangent[0],0]);
  const binormal=[-tangent[2]*normal[1],tangent[2]*normal[0],tangent[0]*normal[1]-tangent[1]*normal[0]];
  return {center:project(position),rim:Array.from({length:strands},(_,line)=>{const q=line/strands*TAU;return project(normal.map((n,k)=>34*(n*Math.cos(q)+binormal[k]*Math.sin(q))));})};
 }));
 let active=0,hovered=null,focused=null,pinned=null,visible=false,weights=[1,0,0],from=[1,0,0],blendStart=performance.now();
 let elapsed=0,last=0,w=0,h=0,pointer=null;
 let scrollIndex=0,scrollStart=0,scrollRange=1,scrollDirty=true;
 const track=document.createElement('div');track.className='service-scroll-track';
 layout.before(track);track.append(layout);
 function measureScroll(){
  const height=innerHeight,top=Math.max(100,(height-layout.offsetHeight)/2);
  track.style.setProperty('--service-sticky-top',`${top}px`);
  scrollStart=track.getBoundingClientRect().top+scrollY-top;
  scrollRange=Math.max(1,track.offsetHeight-layout.offsetHeight);
  scrollDirty=true;
 }
 new ResizeObserver(measureScroll).observe(layout);
 addEventListener('resize',measureScroll,{passive:true});
 addEventListener('scroll',()=>{scrollDirty=true;},{passive:true});
 function syncScroll(){
  if(!scrollDirty)return;scrollDirty=false;
  const progress=Math.max(0,Math.min(1,(scrollY-scrollStart)/scrollRange));
  const index=Math.min(nodes.length-1,Math.floor(progress*nodes.length));
  if(index!==scrollIndex){scrollIndex=index;hovered=pinned=null;select(focused??scrollIndex);}
 }
 const magnets=nodes.map(()=>({x:0,y:0}));
 function resize(){const box=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2);w=box.width;h=box.height;canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);}
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;},{threshold:.15}).observe(layout);
 function updateNodes(){
  const expanded=hovered??focused??pinned??scrollIndex;layout.dataset.active=nodes[active].dataset.discipline;
  nodes.forEach((node,i)=>{const open=expanded===i;node.classList.toggle('selected',i===active);node.classList.toggle('expanded',open);node.querySelector('button').setAttribute('aria-expanded',String(open));const list=node.querySelector('ul');list.hidden=false;list.setAttribute('aria-hidden',String(!open));});
 }
 function select(index){if(index!==active){from=[...weights];active=index;blendStart=performance.now();}updateNodes();}
 function restoreScroll(){select(hovered??focused??pinned??scrollIndex);}
 nodes.forEach((node,index)=>{
  const button=node.querySelector('button');
  node.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=index;select(index);}});
  node.addEventListener('pointerleave',()=>{hovered=null;restoreScroll();});
  button.addEventListener('focus',()=>{if(button.matches(':focus-visible')){focused=index;pinned=null;select(index);}});
  button.addEventListener('blur',()=>{focused=null;restoreScroll();});
  button.addEventListener('pointerup',event=>{if(event.pointerType!=='mouse'){pinned=pinned===index?null:index;select(index);}});
  button.addEventListener('click',event=>{if(event.detail===0){focused=index;select(index);}});
  button.addEventListener('keydown',event=>{
   if(event.key==='Escape'){hovered=focused=pinned=null;restoreScroll();return;}
   const directions={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};let target=index;
   if(event.key in directions)target=(index+directions[event.key]+3)%3;else if(event.key==='Home')target=0;else if(event.key==='End')target=2;else return;
   event.preventDefault();nodes[target].querySelector('button').focus();
  });
 });
 document.addEventListener('pointerdown',event=>{if(!event.target.closest('.discipline-node')){pinned=null;restoreScroll();}});
 layout.addEventListener('pointermove',event=>{if(event.pointerType==='mouse')pointer={x:event.clientX,y:event.clientY};});
 layout.addEventListener('pointerleave',()=>{pointer=null;hovered=null;restoreScroll();});
 function volumeAt(time){const t=time%7.5;if(t<1)return 0;if(t<3.5)return(1-Math.cos((t-1)/2.5*Math.PI))/2;if(t<4.3)return 1;return(1+Math.cos((t-4.3)/3.2*Math.PI))/2;}
 function render(now){
  const dt=Math.min((now-last)/1000||0,.05);last=now;
  syncScroll();
  if(visible&&!document.hidden&&w&&h){
   if(!reduced.matches)elapsed+=dt;
   const progress=reduced.matches?1:Math.min(1,(now-blendStart)/850),eased=1-Math.pow(1-progress,3);
   weights=from.map((n,i)=>n+((i===active?1:0)-n)*eased);
   const volume=reduced.matches?0:volumeAt(elapsed);ctx.clearRect(0,0,w,h);
   ctx.strokeStyle=`rgb(${[0,1,2].map(channel=>Math.round(weights.reduce((sum,n,i)=>sum+n*colors[i][channel],0))).join(',')})`;ctx.lineCap='round';ctx.lineJoin='round';
   const scale=Math.min(w/640,h/520),total=volume<.001?1:strands;
   for(let line=0;line<total;line++){
    ctx.beginPath();ctx.globalAlpha=line===0?1:.66*Math.min(1,5*volume);ctx.lineWidth=(line===0?2.1:1.15)*scale;
    let previous=null;
    for(let point=0;point<count;point++){
     let x=0,y=0;for(let shape=0;shape<3;shape++){const data=geometry[shape][point];x+=weights[shape]*(data.center[0]+volume*data.rim[line][0]);y+=weights[shape]*(data.center[1]+volume*data.rim[line][1]);}
     const current=[w/2+x*scale,h/2+y*scale];if(!previous)ctx.moveTo(...current);else ctx.quadraticCurveTo(previous[0],previous[1],(previous[0]+current[0])/2,(previous[1]+current[1])/2);previous=current;
    }
    ctx.lineTo(...previous);ctx.stroke();
   }
   ctx.globalAlpha=1;const ease=reduced.matches?1:1-Math.exp(-dt*8);
   nodes.forEach((node,i)=>{const rect=node.getBoundingClientRect(),dx=pointer?pointer.x-rect.left-rect.width/2:0,dy=pointer?pointer.y-rect.top-rect.height/2:0;const attraction=pointer&&!reduced.matches?Math.pow(Math.max(0,1-Math.hypot(dx,dy)/220),2)*.18:0;const state=magnets[i];state.x+=(dx*attraction-state.x)*ease;state.y+=(dy*attraction-state.y)*ease;node.querySelector('button').style.translate=`${state.x.toFixed(2)}px ${state.y.toFixed(2)}px`;});
  }
  requestAnimationFrame(render);
 }
 measureScroll();updateNodes();requestAnimationFrame(render);
})();
