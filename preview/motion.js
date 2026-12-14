(()=>{
  'use strict';
  const root=document.documentElement;
  const body=document.body;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse=window.matchMedia('(pointer: coarse)').matches;
  // Keyboard and assistive-technology users can jump directly to the page content.
  const mainContent=document.querySelector('main');
  if(mainContent&&!mainContent.id)mainContent.id='main-content';
  const skipLink=document.createElement('a');
  skipLink.className='skip-link';
  skipLink.href='#'+(mainContent?mainContent.id:'main-content');
  skipLink.textContent='本文へスキップ';
  body.prepend(skipLink);
  const header=document.querySelector('.head,.masthead');
  let ticking=false;
  let lastY=window.scrollY;

  // Reading progress + compact sticky header state, updated once per frame.
  const progress=document.createElement('div');
  progress.className='page-progress';
  progress.setAttribute('aria-hidden','true');
  progress.innerHTML='<span></span>';
  body.prepend(progress);
  const bar=progress.firstElementChild;

  const top=document.createElement('button');
  top.className='back-top';
  top.type='button';
  top.setAttribute('aria-label','ページの先頭へ戻る');
  top.setAttribute('title','ページの先頭へ戻る');
  top.innerHTML='<span aria-hidden="true">↑</span>';
  body.append(top);

  const updateScroll=()=>{
    const max=root.scrollHeight-window.innerHeight;
    const ratio=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
    bar.style.transform='scaleX('+ratio+')';
    if(header) header.classList.toggle('is-scrolled',window.scrollY>18);
    top.classList.toggle('visible',window.scrollY>Math.max(420,window.innerHeight*.65));
    lastY=window.scrollY;
    ticking=false;
  };
  const onScroll=()=>{
    if(!ticking){ticking=true;window.requestAnimationFrame(updateScroll);}
  };
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  updateScroll();

  top.addEventListener('click',()=>{
    window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  });

  // Reveal only meaningful blocks; avoid hiding nested children inside hidden parents.
  if(!reduce && 'IntersectionObserver' in window){
    const selector='main > .hero, main > .section, main > section, main .statement, main .rows, main .updates, main .pickup-grid, main .discover-grid, main .faq';
    const blocks=[...document.querySelectorAll(selector)].filter((el,i,all)=>!all.some(other=>other!==el&&other.contains(el)));
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:0.04,rootMargin:'0px 0px -7% 0px'});
    blocks.forEach((el,i)=>{
      el.classList.add('motion-reveal');
      el.style.setProperty('--motion-delay',Math.min((i%3)*55,110)+'ms');
      observer.observe(el);
    });
  }

  // One consistent anchor handler, including fixed-header offset and browser history.
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click',event=>{
      const href=link.getAttribute('href');
      if(!href||href==='#') return;
      const target=document.getElementById(decodeURIComponent(href.slice(1)));
      if(!target) return;
      event.preventDefault();
      const headerHeight=header?header.getBoundingClientRect().height:0;
      const y=target.getBoundingClientRect().top+window.scrollY-headerHeight-16;
      window.history.pushState(null,'',href);
      window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'});
      if(!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
      window.setTimeout(()=>target.focus({preventScroll:true}),reduce?0:350);
    });
  });

  // Close the mobile navigation after choosing an in-page or local destination.
  const nav=document.querySelector('#nav, #global-nav');
  const menu=document.querySelector('#menu');
  if(nav&&menu){
    menu.addEventListener('click',()=>{
      const opening=!nav.classList.contains('open');
      nav.classList.toggle('open',opening);
      menu.setAttribute('aria-expanded',String(opening));
      menu.setAttribute('aria-label',opening?'メニューを閉じる':'メニューを開く');
      menu.textContent=opening?'CLOSE ×':'MENU +';
    });
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded','false');
      menu.textContent='MENU +';
      menu.setAttribute('aria-label','メニューを開く');
    }));
  }

  // Mark current-page navigation without changing external product links.
  const current=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav a[href],.footer-nav a[href],.footnav a[href]').forEach(link=>{
    const href=link.getAttribute('href');
    if(!href||/^https?:/i.test(href)) return;
    const isHome=current==='index.html'&&href==='#top';
    if(href.startsWith('#')&&!isHome)return;
    const file=href.split('#')[0].split('/').pop();
    if(file===current||isHome){
      link.setAttribute('aria-current','page');
      link.classList.add('is-current');
    }
  });

  if(reduce){
    document.querySelectorAll('.reveal,.reveal-up,.reveal-left,.reveal-scale,.motion-reveal').forEach(el=>el.classList.add('visible','motion-visible'));
  }

  // Site-wide command search: open with the header button, /, or Cmd/Ctrl + K.
  const searchItems=[
    {title:'トップページ',detail:'folio.の紹介・概要',url:'index.html',keys:'top ホーム'},
    {title:'プロダクト一覧',detail:'公開中・開発中・構想中のプロジェクト',url:'projects.html',keys:'project service product'},
    {title:'folio.について',detail:'スタジオの考え方・活動方針',url:'about.html',keys:'about studio philosophy'},
    {title:'お知らせ',detail:'ニュース・更新情報',url:'news.html',keys:'news update'},
    {title:'お問い合わせ',detail:'ご質問・ご意見・ご提案',url:'contact.html',keys:'contact mail'},
    {title:'よくある質問',detail:'FAQ・サービスについて',url:'faq.html',keys:'faq help support'},
    {title:'利用案内',detail:'利用上の案内・免責事項',url:'policies.html',keys:'policy terms'},
    {title:'プライバシー',detail:'情報の取り扱いについて',url:'privacy.html',keys:'privacy'}
  ];
  const layer=document.createElement('div');
  layer.className='site-search-layer';
  layer.innerHTML='<section class="site-search-panel" role="dialog" aria-modal="true" aria-label="サイト内検索"><div class="site-search-head"><strong>SEARCH FOLIO.</strong><button class="site-search-close" type="button" aria-label="検索を閉じる">×</button></div><input class="site-search-input" type="search" placeholder="ページ・コンテンツを検索..." aria-label="サイト内検索"><p class="site-search-hint">キーワードを入力してページを探せます。Escで閉じる。</p><ul class="site-search-results"></ul></section>';
  body.append(layer);
  const searchInput=layer.querySelector('.site-search-input');
  const results=layer.querySelector('.site-search-results');
  const closeSearch=()=>{layer.classList.remove('is-open');if(searchTrigger)searchTrigger.focus();};
  const renderSearch=()=>{
    const q=searchInput.value.trim().toLocaleLowerCase();
    const found=searchItems.filter(item=>(item.title+' '+item.detail+' '+item.keys).toLocaleLowerCase().includes(q)).slice(0,8);
    results.replaceChildren();
    if(!found.length){const li=document.createElement('li');li.className='site-search-empty';li.textContent='一致するページがありません。別のキーワードをお試しください。';results.append(li);return;}
    found.forEach(item=>{const li=document.createElement('li');const a=document.createElement('a');a.href=item.url;const span=document.createElement('span');span.textContent=item.title;const small=document.createElement('small');small.textContent=item.detail;span.append(small);const arrow=document.createElement('b');arrow.textContent='↗';a.append(span,arrow);li.append(a);results.append(li);});
  };
  const searchTrigger=document.createElement('button');
  searchTrigger.type='button';searchTrigger.className='site-search-trigger';
  searchTrigger.setAttribute('aria-label','サイト内検索を開く');
  searchTrigger.innerHTML='<span aria-hidden="true">⌕</span><span>SEARCH</span><kbd>⌘ K</kbd>';
  const headerMenu=document.querySelector('#menu');
  if(headerMenu)headerMenu.parentNode.insertBefore(searchTrigger,headerMenu);
  const openSearch=()=>{layer.classList.add('is-open');renderSearch();window.setTimeout(()=>searchInput.focus(),30);};
  searchTrigger.addEventListener('click',openSearch);
  layer.querySelector('.site-search-close').addEventListener('click',closeSearch);
  layer.addEventListener('click',e=>{if(e.target===layer)closeSearch();});
  searchInput.addEventListener('input',renderSearch);
  document.addEventListener('keydown',e=>{
    const key=e.key.toLowerCase();
    if((e.metaKey||e.ctrlKey)&&key==='k'){e.preventDefault();openSearch();return;}
    if(key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();openSearch();}
    if(key==='escape'&&layer.classList.contains('is-open'))closeSearch();
  });
  // Accessible project finder with status filters and live result count.
  const projectInput=document.querySelector('#project-search');
  const projectRows=[...document.querySelectorAll('[data-project]')];
  const projectFilters=[...document.querySelectorAll('.project-filter')];
  const projectCount=document.querySelector('#project-count');
  let activeProjectFilter='all';
  const filterProjects=()=>{
    if(!projectRows.length)return;
    const query=(projectInput?.value||'').trim().toLocaleLowerCase();
    let visible=0;
    projectRows.forEach(row=>{
      const matchesText=row.textContent.toLocaleLowerCase().includes(query);
      const status=row.dataset.status;
      const matchesStatus=activeProjectFilter==='all'||status===activeProjectFilter||(activeProjectFilter==='concept'&&status==='project');
      row.hidden=!(matchesText&&matchesStatus);
      if(!row.hidden)visible++;
    });
    if(projectCount)projectCount.textContent=visible+'件を表示中 / 全'+projectRows.length+'件';
  };
  projectInput?.addEventListener('input',filterProjects);
  projectFilters.forEach(button=>button.addEventListener('click',()=>{
    activeProjectFilter=button.dataset.filter||'all';
    projectFilters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    filterProjects();
  }));
  filterProjects();

})();