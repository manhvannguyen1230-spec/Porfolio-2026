(() => {
  const dictionary={
    'UX & Product Designer':'Nhà thiết kế UX & Sản phẩm','About':'Giới thiệu','Expertise':'Chuyên môn','Work':'Dự án',"Let's talk":'Liên hệ',
    'UX, product & interaction design.':'Thiết kế UX, sản phẩm & tương tác.','Human-centered':'Lấy con người làm trung tâm','Digital experiences':'Trải nghiệm số','Discover':'Khám phá','Selected work':'Dự án tiêu biểu','Finance · Technology · Fashion':'Tài chính · Công nghệ · Thời trang',
    "Products I've designed for":'Các thương hiệu tôi đã thiết kế cho','Thoughtful design.':'Thiết kế có chiều sâu.','Meaningful impact.':'Tạo giá trị thiết thực.',
    'I turn complex problems into intuitive digital experiences.':'Tôi biến bài toán phức tạp thành trải nghiệm số dễ sử dụng.','From the first insight to the smallest interaction.':'Từ phát hiện đầu tiên đến từng tương tác nhỏ.',
    'Visual':'Thị giác','Animation':'Chuyển động','UX/UI design':'Thiết kế UX/UI','Design systems':'Hệ thống thiết kế','Art direction':'Định hướng hình ảnh','Micro-interactions':'Tương tác vi mô','Prototyping':'Thiết kế prototype','Motion design':'Thiết kế chuyển động','Responsive design':'Thiết kế đa thiết bị','Web experiences':'Trải nghiệm web',
    'Thoughtful about the problem. Hands-on with every detail.':'Hiểu sâu bài toán. Chăm chút từng chi tiết.','Beyond the projects':'Phía sau các dự án','View case study':'Xem dự án','Select a project to explore':'Chọn một dự án để khám phá','Scroll to explore projects':'Cuộn để khám phá dự án',
    'A little about me':'Một chút về tôi','The person behind the pixels':'Người đứng sau những thiết kế','Curious mind.':'Luôn tò mò.','Considered design.':'Thiết kế có chủ đích.',
    "Hey, I'm Ray! I'm a UX Designer with over four years of experience designing digital products across finance, technology, and fashion-tech industries.":'Xin chào, tôi là Ray! Tôi là UX Designer với hơn bốn năm kinh nghiệm thiết kế sản phẩm số trong lĩnh vực tài chính, công nghệ và công nghệ thời trang.',
    'I specialize in user-centric solutions that elevate everyday experiences and help teams work more efficiently.':'Tôi tập trung vào giải pháp lấy người dùng làm trung tâm, cải thiện trải nghiệm hằng ngày và giúp các đội ngũ làm việc hiệu quả hơn.',
    'More about my journey':'Tìm hiểu hành trình của tôi','Design in practice':'Kinh nghiệm thực tế','Background & tools':'Kinh nghiệm & Công cụ','Senior UX Designer':'Chuyên viên thiết kế UX cao cấp','October 2023 — August 2026':'Tháng 10/2023 — Tháng 8/2026','Graphic Design, UX/UI Design':'Thiết kế đồ họa, Thiết kế UX/UI','University of Economics HCMC':'Đại học Kinh tế TP. Hồ Chí Minh','Business Administration':'Quản trị kinh doanh',
    'Have something in mind?':'Bạn đang có ý tưởng?','Let\'s make':'Cùng tạo nên','it meaningful':'điều ý nghĩa','or drop me a line at':'hoặc gửi email cho tôi tại','Explore':'Khám phá','Home':'Trang chủ','Connect':'Kết nối','Good design starts':'Thiết kế tốt bắt đầu','with a conversation.':'từ một cuộc trò chuyện.','Thoughtfully designed. Made for people.':'Thiết kế có chủ đích. Dành cho con người.','Back to top ↑':'Về đầu trang ↑','Back to work':'Về danh sách dự án','Ray / Selected work':'Ray / Dự án tiêu biểu','Close':'Đóng','Next project':'Dự án tiếp theo',"Projects couldn't load. Please refresh the page.":'Không tải được dự án. Vui lòng tải lại trang.',
    'Product Design':'Thiết kế sản phẩm','Finance':'Tài chính','Enterprise':'Doanh nghiệp','Automotive':'Ô tô','Management System':'Hệ thống quản trị','App Design':'Thiết kế ứng dụng',
    'Onboarding Game: Gamifying Financial Onboarding':'Onboarding Game: Hành trình làm quen sản phẩm','Stock Price Board for Gen Z':'Bảng giá chứng khoán cho Gen Z','Yody Internal Mobile App':'Ứng dụng nội bộ Yody','JoyStop: Food Ordering App':'JoyStop: Ứng dụng đặt món','AutoVal: Car Valuation Platform':'AutoVal: Nền tảng định giá xe',
    'Main navigation':'Điều hướng chính','Open menu':'Mở menu','Close case study':'Đóng dự án','Previous project':'Dự án trước','Next project':'Dự án tiếp theo','Explore design disciplines':'Khám phá các chuyên môn','Explore selected projects':'Khám phá dự án tiêu biểu','Selected brands and products':'Thương hiệu và sản phẩm tiêu biểu','Portrait of Ray':'Chân dung Ray','Ray home':'Trang chủ Ray'
  };
  Object.assign(dictionary,{
    'UX/UI Designer':'Nhà thiết kế UX/UI',
    'September 2022 — September 2023':'Tháng 9/2022 — Tháng 9/2023',
    'February 2021 — September 2022':'Tháng 2/2021 — Tháng 9/2022'
  });
  let language='en';try{language=localStorage.getItem('ray-language-v2')==='vi'?'vi':'en';}catch{}
  window.siteLanguage=language;
  const originals=new WeakMap(),attributeOriginals=new WeakMap();
  const switcher=document.createElement('div');switcher.className='language-switch';switcher.setAttribute('role','group');
  switcher.innerHTML='<button type="button" data-lang="vi" lang="vi" aria-label="Tiếng Việt" title="Tiếng Việt"><svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#da251d" d="M0 0h30v20H0z"/><path fill="#ffdf00" d="m15 3 1.65 5.08H22l-4.33 3.14L19.32 16 15 12.86 10.68 16l1.65-4.78L8 8.08h5.35z"/></svg></button><button type="button" data-lang="en" lang="en" aria-label="English" title="English"><svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="m0 0 30 20M30 0 0 20"/><path stroke="#c8102e" stroke-width="1.5" d="m0 0 30 20M30 0 0 20"/><path stroke="#fff" stroke-width="6" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="3.5" d="M15 0v20M0 10h30"/></svg></button>';
  const navActions=document.createElement('div');navActions.className='nav-actions';
  document.querySelector('.nav').insertBefore(navActions,document.querySelector('.menu-toggle'));
  navActions.append(switcher,document.querySelector('.nav-contact'));
  const caseSwitcher=switcher.cloneNode(true);document.querySelector('.case-toolbar').insertBefore(caseSwitcher,document.querySelector('#case-close'));
  function translate(root=document.body){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode;if(node.parentElement.closest('script,style,svg,.language-switch,#case-content'))continue;
      if(!originals.has(node))originals.set(node,node.nodeValue);
      const original=originals.get(node),key=original.trim();
      if(dictionary[key])node.nodeValue=language==='vi'?original.replace(key,dictionary[key]):original;
    }
    document.querySelectorAll('[aria-label],img[alt]').forEach(element=>{
      if(element.closest('#case-content,.language-switch'))return;
      if(!attributeOriginals.has(element))attributeOriginals.set(element,{label:element.getAttribute('aria-label'),alt:element.getAttribute('alt')});
      const values=attributeOriginals.get(element);
      for(const [key,name] of [['label','aria-label'],['alt','alt']])if(values[key])element.setAttribute(name,language==='vi'?(dictionary[values[key]]||values[key]):values[key]);
    });
    document.documentElement.lang=language;
    document.querySelectorAll('.language-switch').forEach(group=>{
      group.setAttribute('aria-label',language==='vi'?'Chọn ngôn ngữ':'Choose language');
      group.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===language)));
    });
  }
  function setLanguage(value){
    if(value===language)return;
    language=value;window.siteLanguage=language;
    try{localStorage.setItem('ray-language-v2',language);}catch{}
    translate();window.dispatchEvent(new Event('languagechange'));window.dispatchEvent(new Event('resize'));
  }
  [switcher,caseSwitcher].forEach(group=>group.addEventListener('click',event=>{const button=event.target.closest('[data-lang]');if(button)setLanguage(button.dataset.lang);}));
  window.translateSite=translate;
  new MutationObserver(records=>{if(records.some(record=>record.type==='childList'))translate();}).observe(document.querySelector('main'),{childList:true,subtree:true});
  translate();
})();
