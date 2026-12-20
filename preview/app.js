(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));const icon=menu.querySelector('span');if(icon)icon.textContent=open?'×':'＋'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');const icon=menu.querySelector('span');if(icon)icon.textContent='＋'}));}
const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
let scrollTick=false;const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')';scrollTick=false};window.addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateProgress);scrollTick=true}},{passive:true});updateProgress();
const revealItems=document.querySelectorAll('.reveal,.feature-card,.about-service-grid article,.principle-strip article,.project-row,.news-item');
if('IntersectionObserver'in window&&!reduce){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -36px 0px'});revealItems.forEach(el=>{el.classList.add('will-reveal');observer.observe(el)})}else revealItems.forEach(el=>el.classList.add('is-visible'));
const search=document.getElementById('project-search'),rows=[...document.querySelectorAll('[data-project]')],filters=[...document.querySelectorAll('[data-filter]')],count=document.getElementById('project-count'),empty=document.getElementById('empty-state');let status='all';
function updateProjects(){const q=(search?.value||'').trim().toLocaleLowerCase('ja');let shown=0;rows.forEach(row=>{const matchStatus=status==='all'||row.dataset.status===status;const matchText=!q||(row.dataset.search||row.textContent).toLocaleLowerCase('ja').includes(q);const visible=matchStatus&&matchText;row.hidden=!visible;if(visible)shown++});if(count)count.textContent=shown+' / '+rows.length+' PROJECTS';if(empty)empty.hidden=shown!==0}
filters.forEach(btn=>btn.addEventListener('click',()=>{status=btn.dataset.filter;filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});updateProjects()}));search?.addEventListener('input',updateProjects);if(rows.length)updateProjects();
const data=[
{name:'folio.exam',desc:'受験に向けた情報を整理し、必要な情報へアクセスしやすくする学習支援プロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/exam/',purpose:'学習や受験に関する情報を、見つけやすく・扱いやすく整理すること。',category:'LEARNING / INFORMATION DESIGN'},
{name:'folio.calendar',desc:'日々の予定やスケジュールを整理するカレンダープロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/folio-calendar/',purpose:'日付と予定をひとつの場所で把握し、毎日の見通しを立てやすくすること。',category:'DAILY TOOLS / ORGANIZATION'},
{name:'FORMA.',desc:'教材の検索・制作・問題生成を目指す学習プラットフォーム。',status:'開発中',stage:'development',url:'',purpose:'学習コンテンツを探す・つくる・活用する体験を整理すること。',category:'EDUCATION / LEARNING PLATFORM'},
{name:'folio.STUDIO',desc:'デジタル制作・表現のためのスタジオプロジェクト。',status:'企画中',stage:'project',url:'',purpose:'デジタル表現や制作の可能性を探り、アイデアを形にすること。',category:'CREATIVE / DIGITAL'},
{name:'F.music labo',desc:'音楽を学ぶ人と教える人に向けた総合音楽教育構想。',status:'構想',stage:'concept',url:'',purpose:'音楽を学ぶ・教えるための情報や体験をより使いやすく整理すること。',category:'MUSIC / EDUCATION'},
{name:'Social Quiz',desc:'画像を活用したクイズ形式の学習サイト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/social_quiz/',purpose:'画像と問いを組み合わせ、学習内容をクイズ形式で確認できるようにすること。',category:'LEARNING / QUIZ'},
{name:'9科テスト対策',desc:'主要5教科と実技4教科のクイズ学習サイト。',status:'公開中',stage:'live',url:'',purpose:'9教科の学習内容を、短い問題を通じて確認すること。',category:'LEARNING / STUDY SUPPORT'},
{name:'DAYLINE',desc:'時刻をシンプルに表示する時計プロジェクト。',status:'公開中',stage:'live',url:'',purpose:'必要な時刻情報を、視線を移すだけで把握しやすくすること。',category:'UTILITY / TIME'},
{name:'SEAT LABO',desc:'座席・配置を扱うツールプロジェクト。',status:'公開中',stage:'live',url:'',purpose:'座席や配置に関する情報を整理し、扱いやすくすること。',category:'UTILITY / ORGANIZATION'},
{name:'QR PAY',desc:'QRコードを使った決済体験・画面設計プロジェクト。',status:'企画中',stage:'project',url:'',purpose:'QRコードを利用する場面の画面構成や操作体験を検討すること。',category:'INTERACTION / CONCEPT'},
{name:'HOME RECEPTION',desc:'受付体験をシンプルにするWebプロジェクト。',status:'公開中',stage:'live',url:'',purpose:'来訪時の受付に必要な情報入力と案内を、わかりやすくすること。',category:'WEB / RECEPTION'}
];
document.querySelectorAll('.project-row[data-project]').forEach((row)=>{const match=row.getAttribute('href')?.match(/item=(\d+)/);const item=match?projectInfo[Number(match[1])]:null;if(item&&!row.querySelector('.project-thumb')){const wrap=document.createElement('span');wrap.className='project-thumb';const img=document.createElement('img');img.src=item.cover;img.alt=item.alt||item.name;img.loading='lazy';wrap.appendChild(img);row.insertBefore(wrap,row.querySelector('.project-name'));}});
const params=new URLSearchParams(location.search),item=Number(params.get('item'));
if(Number.isInteger(item)&&data[item]){const p=data[item],title=document.getElementById('project-title'),desc=document.getElementById('project-desc'),statusEl=document.getElementById('project-status'),overview=document.getElementById('project-overview'),link=document.getElementById('project-link'),category=document.getElementById('project-category'),purpose=document.getElementById('project-purpose');if(title){const span=title.querySelector('span');title.textContent=p.name;if(span){title.appendChild(document.createElement('br'));title.appendChild(span);span.textContent='PROJECT FILE'}}if(desc)desc.textContent=p.desc;if(statusEl)statusEl.textContent=p.status;if(overview)overview.textContent=p.desc;if(purpose)purpose.textContent=p.purpose;if(category)category.textContent=p.category;if(link){link.replaceChildren();if(p.url){const a=document.createElement('a');a.className='text-link';a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent='プロジェクトサイトを見る ↗';link.appendChild(a)}else link.textContent='外部公開リンクは現在掲載していません。'}document.title='プロジェクト | folio.'}
if(!reduce){document.querySelectorAll('a[href$=".html"]').forEach(a=>{if(a.target||a.hasAttribute('download'))return;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;const url=new URL(a.href,location.href);if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search)return;e.preventDefault();document.body.classList.add('page-leaving');window.setTimeout(()=>{location.href=url.href},220)})})}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}}));
})();
/* Project archive detail + folio. GUIDE */
(()=>{'use strict';
const projectInfo=[
{name:'folio.exam',category:'LEARNING / INFORMATION DESIGN',status:'公開中',summary:'受験に向けた情報を整理し、必要な情報へアクセスしやすくする学習支援プロジェクト。',purpose:'学習・受験に関する情報を見つけやすくまとめ、学びの準備を支えること。',stage:'公開中のプロジェクトです。掲載内容や利用できる機能は、実際のプロジェクトサイトでご確認ください。',url:'https://u5kq.github.io/exam/',cover:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1800&q=85',alt:'学習机とノート'},
{name:'folio.calendar',category:'DAILY TOOLS / ORGANIZATION',status:'公開中',summary:'日々の予定やスケジュールを整理するカレンダープロジェクト。',purpose:'日付と予定をひとつの場所で把握し、毎日の見通しを立てやすくすること。',stage:'公開中として紹介しています。現在の公開URLはこのページでは未掲載です。',url:'',cover:'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1800&q=85',alt:'ノートと日々の記録'},
{name:'FORMA.',category:'EDUCATION / LEARNING PLATFORM',status:'開発中',summary:'教材の検索・制作・問題生成を目指す学習プラットフォーム。',purpose:'学習コンテンツを探す・つくる・活用する体験を整理すること。',stage:'開発中です。ここに記載した内容は構想・開発の方向性であり、すべての機能が提供済みという意味ではありません。',url:'',cover:'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85',alt:'ノートにアイデアを書き留める様子'},
{name:'folio.STUDIO',category:'CREATIVE / DIGITAL',status:'企画中',summary:'デジタル制作・表現のためのスタジオプロジェクト。',purpose:'デジタル表現や制作の可能性を探り、アイデアを形にすること。',stage:'企画段階です。今後の内容や提供範囲は検討中です。',url:'',cover:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',alt:'自然光の入る制作空間'},
{name:'F.music labo',category:'MUSIC / EDUCATION',status:'構想',summary:'音楽を学ぶ人と教える人に向けた総合音楽教育構想。',purpose:'音楽を学ぶ・教えるための情報や体験をより使いやすく整理すること。',stage:'構想段階です。具体的なサービスや機能はまだ確定していません。',url:'',cover:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1800&q=85',alt:'音楽制作のための機材'},
{name:'Social Quiz',category:'LEARNING / QUIZ',status:'公開中',summary:'画像を活用したクイズ形式の学習サイト。',purpose:'画像と問いを組み合わせ、学習内容をクイズ形式で確認できるようにすること。',stage:'公開中として紹介しています。',url:'https://u5kq.github.io/social_quiz/',cover:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1800&q=85',alt:'学習に取り組む机'},
{name:'9科テスト対策',category:'LEARNING / STUDY SUPPORT',status:'公開中',summary:'主要5教科と実技4教科の学習内容を扱うクイズ学習サイト。',purpose:'9教科の学習内容を、問題を通じて確認するための学習ツール。',stage:'公開中として紹介しています。',url:'',cover:'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=85',alt:'勉強道具とノート'},
{name:'DAYLINE',category:'UTILITY / TIME',status:'公開中',summary:'時刻をシンプルに表示する時計プロジェクト。',purpose:'必要な時刻情報を、視線を移すだけで把握しやすくすること。',stage:'公開中として紹介しています。',url:'',cover:'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=1800&q=85',alt:'時刻を感じさせる時計'},
{name:'SEAT LABO',category:'UTILITY / ORGANIZATION',status:'公開中',summary:'座席・配置に関する情報を扱うツールプロジェクト。',purpose:'座席や配置の情報を整理し、扱いやすくすること。',stage:'公開中として紹介しています。',url:'',cover:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85',alt:'整然とした空間'},
{name:'QR PAY',category:'INTERACTION / CONCEPT',status:'企画中',summary:'QRコードを使った決済体験・画面設計のプロジェクト。',purpose:'QRコードを利用する場面の画面構成や操作体験を検討すること。',stage:'企画段階です。決済サービスとして提供中ではありません。',url:'',cover:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=85',alt:'スマートフォンを使った決済イメージ'},
{name:'HOME RECEPTION',category:'WEB / RECEPTION',status:'公開中',summary:'来訪時の受付体験をシンプルにするWebプロジェクト。',purpose:'受付に必要な情報入力と案内を、わかりやすくすること。',stage:'公開中として紹介しています。',url:'',cover:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',alt:'落ち着いた受付・ワークスペース'}
];
const params=new URLSearchParams(location.search),idx=Number(params.get('item')),p=Number.isInteger(idx)?projectInfo[idx]:null;
if(p&&document.getElementById('project-title')){
const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
set('project-title',p.name);set('project-desc',p.summary);set('project-category',p.category);set('project-status',p.status);set('project-status-copy',p.status);set('project-category-copy',p.category);set('project-number',String(idx+1).padStart(2,'0'));set('project-purpose',p.purpose);set('project-overview',p.summary);
const title=document.getElementById('project-title');if(title){title.textContent=p.name;title.classList.add('is-project-name')}
const hero=document.querySelector('.project-detail-hero');if(hero){hero.style.backgroundImage='linear-gradient(90deg,rgba(20,20,18,.38),rgba(20,20,18,.05)),url("'+p.cover+'")';hero.style.backgroundSize='cover';hero.style.backgroundPosition='center';hero.classList.add('has-project-photo')}
const mark=document.querySelector('.project-detail-mark');if(mark){mark.innerHTML='<span>'+p.name+'</span><small>'+p.category+'</small>'}
let stage=document.getElementById('project-stage');if(!stage){stage=document.createElement('p');stage.id='project-stage';stage.className='project-stage-note';const facts=document.querySelector('.project-facts');if(facts)facts.appendChild(stage)}stage.textContent=p.stage;
const link=document.getElementById('project-link');if(link){link.replaceChildren();if(p.url){const a=document.createElement('a');a.className='text-link';a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent='プロジェクトサイトを見る ↗';link.appendChild(a)}else link.textContent='現在、外部公開リンクは掲載していません。'}
document.title='プロジェクト | folio.';
}
const launch=document.createElement('button');launch.type='button';launch.className='folio-guide-launch';launch.setAttribute('aria-haspopup','dialog');launch.setAttribute('aria-expanded','false');launch.innerHTML='<span class="guide-mark">f.</span><span>サイト案内</span>';document.body.appendChild(launch);
const panel=document.createElement('section');panel.className='folio-guide-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-label','folio. サイト案内');panel.innerHTML='<div class="guide-head"><div><strong>folio. GUIDE</strong><small>サイト案内 / いつでも質問できます</small></div><button class="guide-close" type="button" aria-label="閉じる">×</button></div><div class="guide-messages" aria-live="polite"><div class="guide-message bot">こんにちは。folio.のサイト案内です。プロジェクトや掲載内容についてご案内します。どんなことを知りたいですか？</div></div><div><div class="guide-chips"><button class="guide-chip" type="button">folio.について</button><button class="guide-chip" type="button">プロジェクト一覧</button><button class="guide-chip" type="button">公開状況について</button><button class="guide-chip" type="button">問い合わせ先</button></div><div class="guide-disclaimer">この案内はサイト内の情報をもとに回答する簡易ガイドです。入力内容は送信されません。</div><form class="guide-compose"><input type="text" maxlength="180" placeholder="質問を入力してください" aria-label="質問"><button type="submit">送信</button></form></div>';
document.body.appendChild(panel);
const messages=panel.querySelector('.guide-messages'),form=panel.querySelector('form'),input=panel.querySelector('input');
const open=()=>{panel.classList.add('is-open');launch.setAttribute('aria-expanded','true');input.focus()};
const close=()=>{panel.classList.remove('is-open');launch.setAttribute('aria-expanded','false');launch.focus()};
launch.addEventListener('click',()=>panel.classList.contains('is-open')?close():open());panel.querySelector('.guide-close').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('is-open'))close()});
const addMessage=(text,who)=>{const el=document.createElement('div');el.className='guide-message '+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight};
const answer=q=>{
const s=q.toLowerCase();
if(/folio\.について|folioとは|何のサイト|何をして/.test(s))return 'folio.（フォリオ）は、デジタルプロダクトや新しい体験を企画・設計する個人のスタジオプロジェクトです。「アイデアを、使われる価値へ。」を掲げ、目的・情報・使いやすさを大切にしています。詳しくは「folio.について」をご覧ください。';
if(/プロジェクト|一覧|何がある|作品/.test(s)){return '掲載中のプロジェクトは11件です。学び、日常のツール、デジタル制作、受付や操作体験などの領域があります。「プロジェクト」ページで名前検索や進捗による絞り込みができます。';}
if(/公開|開発|企画|構想|状態|進捗/.test(s)){return '各プロジェクトは「公開中」「開発中」「企画中」「構想」に分けて掲載しています。開発中・企画中・構想の機能は、提供済みとは限りません。各プロジェクト詳細で状態をご確認ください。';}
if(/問い合わせ|連絡|メール|相談/.test(s))return 'お問い合わせページはありますが、現在は送信窓口を準備中です。メッセージ送信機能はまだ利用できません。受付開始時にページ上でお知らせします。';
if(/exam|受験|学習/.test(s))return 'folio.examは、受験に向けた情報を整理し、必要な情報を探しやすくする学習支援プロジェクトです。公開サイトは https://u5kq.github.io/exam/ です。';
if(/forma|教材/.test(s))return 'FORMA.は、教材の検索・制作・問題生成を目指す学習プラットフォームです。現在は開発中として掲載しています。';
if(/写真|画像|ライセンス/.test(s))return 'サイト内の一部写真にはUnsplashの画像を使用しています。画像ごとの出典・ライセンス案内はページ下部などに記載します。';
return 'その質問については、現在のサイト案内に十分な情報がありません。「folio.について」「プロジェクト」「公開状況」「お問い合わせ」などについて質問してみてください。';
};
const send=q=>{const clean=(q||'').trim();if(!clean)return;addMessage(clean,'user');input.value='';window.setTimeout(()=>addMessage(answer(clean),'bot'),120)};
form.addEventListener('submit',e=>{e.preventDefault();send(input.value)});panel.querySelectorAll('.guide-chip').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));
})();

/* folio. header state + calm scroll behavior */
(()=>{'use strict';
const header=document.querySelector('.header');
if(!header)return;
let ticking=false;
const sync=()=>{header.classList.toggle('is-scrolled',window.scrollY>24);ticking=false};
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(sync);ticking=true}},{passive:true});
sync();
})();
