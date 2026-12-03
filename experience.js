(() => {
  const section=document.querySelector('.experience');
  const companies=[
  {
    "name": "DNSE Securities",
    "logo": "dnse.svg",
    "role": "Senior UX/UI Designer",
    "date": "October 2023 — August 2026",
    "items": [
      "Designed end-to-end UX/UI for core fintech products: stock trading, margin loans, and an integrated e-wallet.",
      "Led Vietnam’s first online IPO platform and the first e-wallet embedded in a stock trading app.",
      "Redesigned the Gen Z price board, driving a significant multiplier increase in new account openings.",
      "Built a market intelligence product: +108% active users and +124% new users.",
      "Delivered broker-facing CRM dashboards for client management and performance tracking.",
      "Ran continuous user research and usability testing aligned with business KPIs."
    ]
  },
  {
    "name": "YODY Fashion Tech",
    "logo": "yody.svg",
    "role": "Middle UX/UI Designer",
    "date": "September 2022 — September 2023",
    "items": [
      "Led design of an internal enterprise app serving 5,000+ employees across sales, service, and HR workflows.",
      "Worked closely with engineering for pixel-accurate design-to-development handoff in an Agile environment.",
      "Improved usability scores and satisfaction ratings, contributing to measurable revenue growth."
    ]
  },
  {
    "name": "Silicon Stack",
    "logo": "silicon-stack.png",
    "role": "UX/UI Designer",
    "date": "February 2021 — September 2022",
    "items": [
      "Designed an Online Service Booking (OSB) system for an Australian automotive company.",
      "Built a comprehensive design system for a CRM/SaaS suite, standardising components across teams.",
      "Redesigned 10+ internal applications for Kraft Heinz, migrating legacy systems to modern web.",
      "Designed a mobile ordering app for an Australian fast-food chain.",
      "Mentored two design interns to junior-level proficiency. Awarded Rising Star 2021."
    ]
  }
];
  const preview=document.createElement('div');
  preview.className='experience-preview';preview.id='experience-preview';preview.setAttribute('role','tooltip');preview.hidden=true;
  document.body.append(preview);
  let active=null,pinned=null,focused=null,pointer=null,frame=0,hideTimer=0;
  const rows=[...section.querySelectorAll('.experience-row')].slice(0,3).map((row,index)=>{
    const company=companies[index],button=document.createElement('button');
    button.type='button';button.className='experience-row experience-company';button.dataset.company=company.name;
    button.innerHTML=`<span class="experience-company-name"><img src="assets/logos/${company.logo}" alt="" loading="lazy"><strong>${company.name}</strong></span><span class="experience-role">${company.role}</span><span class="experience-date">${company.date}</span>`;
    row.replaceWith(button);return button;
  });
  function position(){
    frame=0;if(active===null)return;
    const rect=rows[active].getBoundingClientRect(),width=preview.offsetWidth,height=preview.offsetHeight;
    const x=rect.right-width-20;
    let y=rect.top-height-14;
    if(y<90)y=rect.bottom+14;
    preview.style.left=Math.max(12,Math.min(x,innerWidth-width-12))+'px';
    preview.style.top=Math.max(12,Math.min(y,innerHeight-height-12))+'px';
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(position);}
  function show(index){
    clearTimeout(hideTimer);
    if(active!==index){
      active=index;const company=companies[index];
      preview.innerHTML=`<div class="experience-preview-logo"><img src="assets/logos/${company.logo}" alt="${company.name}"></div><p class="experience-preview-role">${company.role}</p><ul>${company.items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
      rows.forEach((row,i)=>{row.classList.toggle('experience-active',i===index);if(i===index)row.setAttribute('aria-describedby',preview.id);else row.removeAttribute('aria-describedby');});
      preview.hidden=false;window.translateSite?.();position();
      requestAnimationFrame(()=>preview.classList.add('is-visible'));
    }else schedule();
  }
  function hide(){
    active=null;preview.classList.remove('is-visible');
    clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(active===null)preview.hidden=true;},160);
    rows.forEach(row=>{row.classList.remove('experience-active');row.removeAttribute('aria-describedby');});
  }
  rows.forEach((row,index)=>{
    row.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){pointer={x:event.clientX,y:event.clientY};show(index);}});
    row.addEventListener('pointerleave',event=>{if(event.relatedTarget?.closest?.('.experience-preview'))return;if(pinned===null&&focused===null)hide();});
    row.addEventListener('focus',()=>{if(row.matches(':focus-visible')){focused=index;pointer=null;show(index);}});
    row.addEventListener('blur',()=>{focused=null;if(pinned===null)hide();});
    row.addEventListener('click',event=>{pinned=pinned===index?null:index;if(pinned===null){hide();return;}if(event.detail===0||matchMedia('(hover: none)').matches)pointer=null;show(index);});
    row.addEventListener('keydown',event=>{if(event.key==='Escape'){pinned=focused=null;hide();}});
  });
  document.addEventListener('pointerdown',event=>{if(!event.target.closest('.experience-company,.experience-preview')){pinned=focused=null;hide();}});
  addEventListener('scroll',()=>{pinned=focused=null;hide();},{passive:true});
  addEventListener('resize',schedule,{passive:true});
})();

