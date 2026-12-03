let projects=[];
let featureIndex=0;
let activeProject=-1;
let lastFocused=null;
const featureImages=new Map();
const dialog=document.querySelector('#case-dialog');
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const imgUrl=s=>s.split('/').map(encodeURIComponent).join('/');
function projectImage(p,extra=''){
  return p.thumbnail.startsWith('assets/')?`<img src="${imgUrl(p.thumbnail)}" alt="${escapeHTML(p.title)}" ${extra}>`:`<div class="abstract-title" style="background:${p.thumbnail}">${escapeHTML(p.title)}</div>`;
}
function renderArchive(filter='All'){
  if(!document.querySelector('#archive-grid'))return;
  document.querySelector('#archive-grid').innerHTML=projects.filter(p=>filter==='All'||p.category===filter).map(p=>`<a class="archive-card reveal" href="#project/${p.slug}"><div class="archive-image">${projectImage(p,'loading="lazy"')}</div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.category)} · ${escapeHTML(p.badges[0])}</p></a>`).join('');
}
function renderFeature(){
 if(!projects.length)return;
 document.querySelector('#feature-count').textContent=String(featureIndex+1).padStart(2,'0');
 document.querySelector('#previous').disabled=featureIndex===0;
 document.querySelector('#next').disabled=featureIndex===Math.min(6,projects.length)-1;
}
function renderOrbit(){
  const positions=Array.from({length:8},(_,i)=>[0,0,12,i%2?4:-4]);
  document.querySelector('#orbit').innerHTML=positions.map(([x,y,w,r],i)=>{
    const p=projects[i%6];
    const alternate=['assets/images/Resource Image Game/UI Game.gif','assets/images/bang-gia/industry-heatmap.gif','assets/images/Yody/Scan Go Feature .png','assets/images/Joystop app/Homepage.avif','assets/images/Joystop management/Menu.jpg','assets/images/Autoval/Valuation Flow.png'];
    const src=p.thumbnail;
    return `<a class="orbit-card" href="#project/${p.slug}" aria-label="${escapeHTML(p.title)}" style="--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--delay:${-i*.7}s"><img src="${imgUrl(src)}" alt="" fetchpriority="${i<4?'high':'auto'}"></a>`;
  }).join('');
}
function openCase(index){
  activeProject=index;
  const p=projects[index];
  if(!dialog.open){lastFocused=document.activeElement;dialog.showModal();document.body.style.overflow='hidden';}
  const content=window.siteLanguage==='en'?(p.contentEn||p.content):p.content;
  document.querySelector('#case-content').innerHTML=content||`<article class="project-page"><div class="project-hero"><p class="eyebrow">${escapeHTML(p.category)}</p><h1 class="project-hero-title">${escapeHTML(p.title)}</h1></div><div class="archive-image">${projectImage(p)}</div><section class="project-section"><h2>About the project</h2><p>${escapeHTML(p.description)}</p></section></article>`;
  window.translateSite?.();
  const heading=document.querySelector('#case-content h1');
  if(heading)heading.id='case-title';
  dialog.scrollTop=0;
  document.querySelector('#case-close').focus({preventScroll:true});
}
function closeCase(){
  if(dialog.open)dialog.close();
  document.body.style.overflow='';
  if(location.hash.startsWith('#project/'))history.replaceState(null,'','#work');
  if(lastFocused instanceof HTMLElement)lastFocused.focus({preventScroll:true});
}
function route(){
  const slug=location.hash.replace('#project/','');
  const index=projects.findIndex(p=>p.slug===slug);
  if(index>=0)openCase(index);else if(dialog.open)closeCase();
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
  renderArchive(btn.dataset.filter);
}));
document.querySelector('#case-close').addEventListener('click',closeCase);
document.querySelector('#case-back').addEventListener('click',e=>{e.preventDefault();closeCase();});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeCase();});
document.querySelector('#next-case').addEventListener('click',()=>{location.hash=`project/${projects[(activeProject+1)%projects.length].slug}`;});
addEventListener('hashchange',route);
document.querySelector('#year').textContent=new Date().getFullYear();
fetch('projects.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(data=>{projects=data;renderOrbit();renderFeature();renderArchive();route();}).catch(err=>{document.querySelector('#load-error').hidden=false;console.error(err);});
addEventListener('languagechange',()=>{
  if(dialog.open&&activeProject>=0){
    const position=dialog.scrollTop;
    const focused=document.activeElement;
    openCase(activeProject);
    dialog.scrollTop=position;
    if(focused?.isConnected)focused.focus({preventScroll:true});
  }
});
