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
    {title:'プロジェクト紹介',detail:'各プロジェクトの背景・概要・ステータス',url:'projects.html',keys:'project detail work'},
    {title:'よくある質問',detail:'FAQ・サービスについて',url:'faq.html',keys:'faq help support'},
    {title:'利用・プライバシー方針',detail:'利用条件・情報の取り扱い・免責事項',url:'policies.html',keys:'policy terms privacy'},
    {title:'利用・プライバシー方針',detail:'利用条件・情報の取り扱い・免責事項',url:'policies.html',keys:'privacy policy terms'}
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
  if(headerMenu){
    headerMenu.parentNode.insertBefore(searchTrigger,headerMenu);
    const headerActions=document.createElement('div');
    headerActions.className='header-actions';
    headerMenu.parentNode.insertBefore(headerActions,searchTrigger);
    headerActions.append(searchTrigger,headerMenu);
  }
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
      const matchesStatus=activeProjectFilter==='all'||status===activeProjectFilter||false;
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

  // folio. GUIDE — local, FAQ-grounded helper. No AI or remote service is implied.
  const guide=document.createElement('aside');
  guide.className='folio-guide';
  guide.innerHTML=`
    <button class="guide-launcher" type="button" aria-expanded="false" aria-controls="guide-panel" aria-label="folio. GUIDEを開く">
      <span class="guide-launcher-mark" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="guide-launcher-label">GUIDE</span><span class="guide-launcher-dot" aria-hidden="true"></span>
    </button>
    <section class="guide-panel" id="guide-panel" aria-label="folio. GUIDE" hidden>
      <header class="guide-header">
        <span class="guide-avatar" aria-hidden="true"><i></i><b></b></span>
        <span class="guide-heading"><strong>folio. GUIDE</strong><small>サイト案内アシスタント <em>● ONLINE</em></small></span>
        <button class="guide-close" type="button" aria-label="閉じる">×</button>
      </header>
      <div class="guide-welcome"><span class="guide-time">WELCOME / 01</span><strong>こんにちは！</strong><p>folio.について知りたいことはありますか？気軽に聞いてください。</p></div>
      <div class="guide-messages" role="log" aria-live="polite" aria-label="チャットメッセージ">
        <div class="guide-message guide-bot">たとえば、プロジェクトやサービスのこと、お問い合わせ方法などをご案内できます。</div>
      </div>
      <div class="guide-suggestions" aria-label="よくある質問">
        <button type="button" data-guide-prompt="folio.って何？">folio.について</button>
        <button type="button" data-guide-prompt="プロジェクトを見たい">プロジェクト</button>
        <button type="button" data-guide-prompt="FORMA.について">FORMA.</button>
        <button type="button" data-guide-prompt="問い合わせしたい">お問い合わせ</button>
      </div>
      <form class="guide-form">
        <label class="guide-sr" for="guide-input">メッセージ</label>
        <input id="guide-input" type="text" maxlength="240" autocomplete="off" placeholder="メッセージを入力...">
        <button type="submit" aria-label="送信">↑</button>
      </form>
      <p class="guide-disclaimer">自動案内です。回答は掲載情報に基づきます。</p>
    </section>`;
  body.append(guide);
  const guidePanel=guide.querySelector('.guide-panel');
  const guideLauncher=guide.querySelector('.guide-launcher');
  const guideInput=guide.querySelector('#guide-input');
  const guideMessages=guide.querySelector('.guide-messages');
  const guideOpen=()=>{guidePanel.hidden=false;guideLauncher.setAttribute('aria-expanded','true');guideInput.focus();};
  const guideClose=()=>{guidePanel.hidden=true;guideLauncher.setAttribute('aria-expanded','false');guideLauncher.focus();};
  guideLauncher.addEventListener('click',()=>guidePanel.hidden?guideOpen():guideClose());
  guide.querySelector('.guide-close').addEventListener('click',guideClose);
  const guideData=[
    {keys:['folio','スタジオ','何','なに','会社','運営'],answer:'folio.は、アイデアを企画・設計し、デジタルプロダクトとして形にしていくプロダクトスタジオです。「アイデアを、使われる価値へ。」を大切にしています。',link:'about.html',label:'folio.について'},
    {keys:['プロジェクト','サービス','一覧','プロダクト','何がある'],answer:'公開中のサービス、開発中の取り組み、構想段階のプロジェクトを一覧で紹介しています。ステータスも確認できます。',link:'projects.html',label:'プロジェクトを見る'},
    {keys:['forma','教材','学習','問題'],answer:'FORMA.はfolio.が展開する学習・教材制作サービスです。教材の検索・制作・問題生成を目指しています。',link:'https://u5kq.github.io/forma/',label:'FORMA.を開く'},
    {keys:['exam','受験','高校','入試'],answer:'folio.examは、受験に向けた情報整理・学習支援プロジェクトです。',link:'https://u5kq.github.io/exam/',label:'folio.examを開く'},
    {keys:['calendar','カレンダー','予定'],answer:'folio.calendarは、日々の予定を整理するカレンダーです。',link:'https://u5kq.github.io/folio-calendar/',label:'folio.calendarを開く'},
    {keys:['ai','人工知能'],answer:'folio.AIは将来構想です。現在、一般向けサービスとしては提供していません。',link:'projects.html',label:'プロジェクト一覧'},
    {keys:['問い合わせ','問合せ','連絡','メール','contact'],answer:'お問い合わせページにフォームがあります。ただし、送信先メールアドレスは現在設定準備中です。送信機能が利用可能になるまでは、メール送信はできません。',link:'contact.html',label:'お問い合わせページ'},
    {keys:['個人情報','プライバシー','privacy','情報'],answer:'情報の取り扱いについては利用・プライバシー方針をご確認ください。プレビューのフォームはサイトのサーバーに入力内容を保存しません。',link:'policies.html',label:'利用・プライバシー方針'},
    {keys:['faq','質問','わからない','ヘルプ','help'],answer:'よくある質問をまとめています。こちらから確認できます。',link:'faq.html',label:'FAQを見る'},
    {keys:['ニュース','更新','お知らせ','news'],answer:'サイトやプロジェクトに関するお知らせはこちらに掲載しています。',link:'news.html',label:'お知らせを見る'}
  ];
  const addGuideMessage=(text,isUser=false,link=null,label='')=>{
    const wrap=document.createElement('div');wrap.className='guide-message '+(isUser?'guide-user':'guide-bot');
    const p=document.createElement('p');p.textContent=text;wrap.append(p);
    if(link){const a=document.createElement('a');a.href=link;a.textContent=label+' ↗';if(/^https?:/i.test(link)){a.target='_blank';a.rel='noopener noreferrer';}wrap.append(a);}
    guideMessages.append(wrap);guideMessages.scrollTop=guideMessages.scrollHeight;
  };
  const answerGuide=(raw)=>{
    const q=raw.trim().toLocaleLowerCase();if(!q)return;
    addGuideMessage(raw,true);
    const hit=guideData.find(item=>item.keys.some(key=>q.includes(key)));
    if(hit)addGuideMessage(hit.answer,false,hit.link,hit.label);
    else addGuideMessage('ごめんなさい、その内容はまだ案内できません。プロジェクト・FORMA.・folio.exam・カレンダー・お問い合わせなどのキーワードで聞いてみてください。FAQも参考になります。',false,'faq.html','FAQを見る');
  };
  guide.querySelector('.guide-form').addEventListener('submit',e=>{e.preventDefault();answerGuide(guideInput.value);guideInput.value='';});
  guide.querySelectorAll('[data-guide-prompt]').forEach(button=>button.addEventListener('click',()=>answerGuide(button.dataset.guidePrompt)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!guidePanel.hidden)guideClose();});

  // Keep the guide conversation and open/closed state while moving between preview pages.
  const guideStateKey='folio.preview.guide.v1';
  const saveGuideState=()=>{
    try{
      const history=[...guideMessages.querySelectorAll('.guide-message')].slice(-30).map(node=>{
        const p=node.querySelector('p');
        const a=node.querySelector('a');
        return {text:p?p.textContent:'',user:node.classList.contains('guide-user'),link:a?a.getAttribute('href'):null,label:a?a.textContent.replace(/\\s*↗\\s*$/,''):''};
      });
      sessionStorage.setItem(guideStateKey,JSON.stringify({history,open:!guidePanel.hidden,input:guideInput.value}));
    }catch(_error){}
  };
  const restoreGuideState=()=>{
    try{
      const raw=sessionStorage.getItem(guideStateKey);
      if(!raw)return;
      const state=JSON.parse(raw);
      if(!state||!Array.isArray(state.history))return;
      guideMessages.replaceChildren();
      state.history.slice(-30).forEach(item=>{
        if(item&&typeof item.text==='string')addGuideMessage(item.text,!!item.user,typeof item.link==='string'?item.link:null,typeof item.label==='string'?item.label:'');
      });
      if(typeof state.input==='string')guideInput.value=state.input;
      if(state.open){guidePanel.hidden=false;guideLauncher.setAttribute('aria-expanded','true');}
    }catch(_error){}
  };
  restoreGuideState();
  window.addEventListener('pagehide',saveGuideState);
  window.addEventListener('beforeunload',saveGuideState);


  // Deliberate same-site page transitions. External links and in-page anchors stay native.
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(link.target==='_blank'||link.hasAttribute('download'))return;
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||url.pathname===location.pathname&&url.hash)return;
    if(reduce)return;
    event.preventDefault();
    body.classList.add('page-leaving');
    window.setTimeout(()=>{location.href=url.href;},150);
  },true);
  window.addEventListener('pageshow',()=>body.classList.remove('page-leaving'));

})();