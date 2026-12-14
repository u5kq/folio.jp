(()=>{
  'use strict';
  const root=document.documentElement;
  const body=document.body;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse=window.matchMedia('(pointer: coarse)').matches;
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
    if(!href||href.startsWith('#')||/^https?:/i.test(href)) return;
    const file=href.split('#')[0].split('/').pop();
    if(file===current){
      link.setAttribute('aria-current','page');
      link.classList.add('is-current');
    }
  });

  if(reduce){
    document.querySelectorAll('.reveal,.reveal-up,.reveal-left,.reveal-scale,.motion-reveal').forEach(el=>el.classList.add('visible','motion-visible'));
  }
})();