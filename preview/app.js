(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));const icon=menu.querySelector('span');if(icon)icon.textContent=open?'×':'＋'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');const icon=menu.querySelector('span');if(icon)icon.textContent='＋'}));}
const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
let scrollTick=false;const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')';scrollTick=false};window.addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateProgress);scrollTick=true}},{passive:true});updateProgress();
const revealItems=document.querySelectorAll('.reveal,.feature-card,.viewpoint-card,.about-service-grid article,.principle-strip article,.project-row,.news-item');
if('IntersectionObserver'in window&&!reduce){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -36px 0px'});revealItems.forEach(el=>{el.classList.add('will-reveal');observer.observe(el)})}else revealItems.forEach(el=>el.classList.add('is-visible'));
const search=document.getElementById('project-search'),rows=[...document.querySelectorAll('[data-project]')],filters=[...document.querySelectorAll('[data-filter]')],count=document.getElementById('project-count'),empty=document.getElementById('empty-state');let status='all';
function updateProjects(){const q=(search?.value||'').trim().toLocaleLowerCase('ja');let shown=0;rows.forEach(row=>{const matchStatus=status==='all'||row.dataset.status===status;const matchText=!q||(row.dataset.search||row.textContent).toLocaleLowerCase('ja').includes(q);const visible=matchStatus&&matchText;row.hidden=!visible;if(visible)shown++});if(count)count.textContent=shown+' / '+rows.length+' PROJECTS';if(empty)empty.hidden=shown!==0}
filters.forEach(btn=>btn.addEventListener('click',()=>{status=btn.dataset.filter;filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});updateProjects()}));search?.addEventListener('input',updateProjects);const total=document.getElementById('projects-total');if(total)total.textContent=String(rows.length);if(rows.length)updateProjects();
const data=[
{name:'folio.exam',desc:'受験に向けた情報を整理し、必要な情報へアクセスしやすくする学習支援プロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/exam/',purpose:'学習や受験に関する情報を、見つけやすく・扱いやすく整理すること。',category:'LEARNING / INFORMATION DESIGN'},
{name:'folio.calendar',desc:'日々の予定やスケジュールを整理するカレンダープロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/folio-calendar/',purpose:'日付と予定をひとつの場所で把握し、毎日の見通しを立てやすくすること。',category:'DAILY TOOLS / ORGANIZATION'},
{name:'FORMA.',desc:'教材の検索・制作・問題生成を目指す学習プラットフォーム。',status:'開発中',stage:'development',url:'',purpose:'学習コンテンツを探す・つくる・活用する体験を整理すること。',category:'EDUCATION / LEARNING PLATFORM'},
{name:'folio.STUDIO',desc:'デジタル制作・表現のためのスタジオプロジェクト。',status:'企画中',stage:'project',url:'',purpose:'デジタル表現や制作の可能性を探り、アイデアを形にすること。',category:'CREATIVE / DIGITAL'},
{name:'F.music labo',desc:'音楽を学ぶ人・教える人のための総合音楽教育プラットフォーム。学習分野別の演習、教科書、音楽用語、教師向けワークスペースなどを備えています。',status:'公開中',stage:'live',url:'https://u5kq.github.io/f-music-labo/',purpose:'音楽を学ぶ・教えるための教材や演習、学習管理の体験をひとつに整理すること。',category:'MUSIC / EDUCATION'},
{name:'Social Quiz',desc:'画像を活用したクイズ形式の学習サイト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/social_quiz/',purpose:'画像と問いを組み合わせ、学習内容をクイズ形式で確認できるようにすること。',category:'LEARNING / QUIZ'},
{name:'9科テスト対策',desc:'主要5教科と実技4教科のクイズ学習サイト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/subject_quiz/',purpose:'9教科の学習内容を、短い問題を通じて確認すること。',category:'LEARNING / STUDY SUPPORT'},
{name:'DAYLINE',desc:'時刻をシンプルに表示する時計プロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/clock/',purpose:'必要な時刻情報を、視線を移すだけで把握しやすくすること。',category:'UTILITY / TIME'},
{name:'SEAT LABO',desc:'座席・配置を扱うツールプロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/seat_labo/',purpose:'座席や配置に関する情報を整理し、扱いやすくすること。',category:'UTILITY / ORGANIZATION'},
{name:'QR PAY',desc:'QRコードを使った決済体験・画面設計プロジェクト。',status:'企画中',stage:'project',url:'',purpose:'QRコードを利用する場面の画面構成や操作体験を検討すること。',category:'INTERACTION / CONCEPT'},
{name:'HOME RECEPTION',desc:'受付体験をシンプルにするWebプロジェクト。',status:'公開中',stage:'live',url:'https://u5kq.github.io/home-receptio/',purpose:'来訪時の受付に必要な情報入力と案内を、わかりやすくすること。',category:'WEB / RECEPTION'},
 {name:'NOA',desc:'教師のための統合ワークスペース。旧名称：forio.teacher。教材・プリント制作、テスト制作、授業計画、デジタル黒板、クラス管理、校内共有などを支援します。',status:'開発中',stage:'development',url:'https://u5kq.github.io/forio.teacher/',purpose:'教師の日常業務をひとつのワークスペースに整理し、授業準備からクラス運営、校内共有までを支えること。',category:'EDUCATION / TEACHER WORKSPACE'},
 {name:'folio. AI（MY AI）',desc:'日々の情報や考えを整理し、利用者に合わせたサポートを目指すパーソナルAI構想。',status:'構想中',stage:'concept',url:'',purpose:'自分の目的や使い方に寄り添うAI体験を設計し、日常の判断や作業を支えること。',category:'AI / PERSONAL ASSISTANT'},
 {name:'folio.hub',desc:'ニュースやプロジェクトに関する情報を整理し、届けるためのメディア構想。',status:'構想中',stage:'concept',url:'',purpose:'必要な情報へアクセスしやすい情報発信の場をつくり、folio.の活動や新しい動きを伝えること。',category:'MEDIA / INFORMATION'},
 {name:'TransitBoard',desc:'交通機関の運行情報や案内を、見やすく整理して表示するためのボード構想。',status:'構想中',stage:'concept',url:'',purpose:'移動に必要な情報をひと目で把握できる表示体験を設計すること。',category:'TRANSPORT / INFORMATION DISPLAY'},
 {name:'study plan AI',desc:'目標や学習状況に合わせて、無理のない学習計画づくりを支援するAI構想。',status:'構想中',stage:'concept',url:'',purpose:'学習の目標と進み具合を整理し、日々取り組む内容を見通しやすくすること。',category:'LEARNING / AI STUDY PLANNING'},
{name:'folio.mobile',desc:'スマートフォンの機種変更や通信プランの検討を、端末・料金・契約状況などの情報を整理しながら進めるためのモバイルプランニングプロジェクト。',status:'開発中',stage:'development',url:'https://u5kq.github.io/folio.mobile/',purpose:'端末の特徴、通信会社・料金プラン、月々の費用や契約条件などを整理し、複数の選択肢を同じ視点で比較できる体験をつくること。',category:'MOBILE / RETAIL EXPERIENCE'},
{name:'ROLLO',desc:'フィルムカメラのような撮影体験と、同じWi-Fi内での写真共有を楽しむカメラアプリ。',status:'開発中',stage:'development',url:'https://u5kq.github.io/rollo/',purpose:'撮る瞬間から写真を見返すまでの体験に、フィルムカメラの楽しさや懐かしさを取り入れること。',category:'CREATIVE / PHOTO EXPERIENCE'},
{name:'folio.Arbeit',desc:'アルバイトの勤務時間・収入・税金・扶養・貯金を整理するシミュレーション構想。',status:'構想中',stage:'concept',url:'',purpose:'日間・週間・月間・年間の視点から、働き方と収入の見通しを立てやすくすること。',category:'WORK / INCOME PLANNING'},
{name:'WAKEY.',desc:'毎日の起床を支える、folio.オリジナルのアラーム・起床管理プロダクト。',status:'開発中',stage:'development',url:'https://u5kq.github.io/wakey/',purpose:'アラーム設定から起床ミッション、履歴・分析までをひとつにまとめ、毎日のスタートを整えること。',category:'UTILITY / ALARM & WAKE-UP MANAGEMENT'}
];
const params=new URLSearchParams(location.search),item=Number(params.get('item'));
if(location.pathname.endsWith('/project.html')&&Number.isInteger(item)&&data[item]){const p=data[item],title=document.getElementById('project-title'),desc=document.getElementById('project-desc'),statusEl=document.getElementById('project-status'),overview=document.getElementById('project-overview'),link=document.getElementById('project-link'),category=document.getElementById('project-category'),purpose=document.getElementById('project-purpose');if(title){const span=title.querySelector('span');title.textContent=p.name;if(span){title.appendChild(document.createElement('br'));title.appendChild(span);span.textContent='PROJECT FILE'}}if(desc)desc.textContent=p.desc;if(statusEl)statusEl.textContent=p.status;if(overview)overview.textContent=p.desc;if(purpose)purpose.textContent=p.purpose;if(category)category.textContent=p.category;if(link){link.replaceChildren();if(p.url){const a=document.createElement('a');a.className='text-link';a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent='プロジェクトサイトを見る ↗';link.appendChild(a)}else link.textContent='外部公開リンクは現在掲載していません。'}document.title=p.name+' | folio. | アイデアを、使われる価値へ。'}
if(!reduce){document.querySelectorAll('a[href$=".html"]').forEach(a=>{if(a.target||a.hasAttribute('download'))return;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;const url=new URL(a.href,location.href);if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search)return;e.preventDefault();document.body.classList.add('page-leaving');window.setTimeout(()=>{location.href=url.href},220)})})}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}}));
})();
/* Project archive detail + folio. GUIDE */
(()=>{'use strict';
const projectInfo=[
{name:'folio.exam',category:'LEARNING / INFORMATION DESIGN',status:'公開中',summary:'受験に向けた情報を整理し、必要な情報へアクセスしやすくする学習支援プロジェクト。',purpose:'学習・受験に関する情報を見つけやすくまとめ、学びの準備を支えること。',stage:'公開中のプロジェクトです。掲載内容や利用できる機能は、実際のプロジェクトサイトでご確認ください。',url:'https://u5kq.github.io/exam/',cover:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1800&q=85',alt:'学習机とノート'},
{name:'folio.calendar',category:'DAILY TOOLS / ORGANIZATION',status:'公開中',summary:'日々の予定やスケジュールを整理するカレンダープロジェクト。',purpose:'日付と予定をひとつの場所で把握し、毎日の見通しを立てやすくすること。',stage:'公開中のプロジェクトです。実際のサイトで現在の内容をご確認ください。',url:'https://u5kq.github.io/folio-calendar/',cover:'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1800&q=85',alt:'ノートと日々の記録'},
{name:'FORMA.',category:'EDUCATION / LEARNING PLATFORM',status:'開発中',summary:'教材の検索・制作・問題生成を目指す学習プラットフォーム。',purpose:'学習コンテンツを探す・つくる・活用する体験を整理すること。',stage:'開発中です。ここに記載した内容は構想・開発の方向性であり、すべての機能が提供済みという意味ではありません。',url:'',cover:'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85',alt:'ノートにアイデアを書き留める様子'},
{name:'folio.STUDIO',category:'CREATIVE / DIGITAL',status:'企画中',summary:'デジタル制作・表現のためのスタジオプロジェクト。',purpose:'デジタル表現や制作の可能性を探り、アイデアを形にすること。',stage:'企画段階です。今後の内容や提供範囲は検討中です。',url:'',cover:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',alt:'自然光の入る制作空間'},
{name:'F.music labo',category:'MUSIC / EDUCATION',status:'公開中',summary:'音楽を学ぶ人・教える人のための総合音楽教育プラットフォーム。学習分野別の演習、教科書、音楽用語、教師向けワークスペースなどを備えています。',purpose:'音楽を学ぶ・教えるための教材や演習、学習管理の体験をひとつに整理すること。',stage:'公開ページを案内しています。教師向けワークスペースや認定試験など、一部の管理機能はブラウザ内のローカルデモです。アカウント認証やクラウド同期など、未接続の機能は提供済みとして扱いません。',url:'https://u5kq.github.io/f-music-labo/',cover:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1800&q=85',alt:'音楽制作のための機材'},
{name:'Social Quiz',category:'LEARNING / QUIZ',status:'公開中',summary:'画像を活用したクイズ形式の学習サイト。',purpose:'画像と問いを組み合わせ、学習内容をクイズ形式で確認できるようにすること。',stage:'公開中として紹介しています。',url:'https://u5kq.github.io/social_quiz/',cover:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1800&q=85',alt:'学習に取り組む机'},
{name:'9科テスト対策',category:'LEARNING / STUDY SUPPORT',status:'公開中',summary:'主要5教科と実技4教科の学習内容を扱うクイズ学習サイト。',purpose:'9教科の学習内容を、問題を通じて確認するための学習ツール。',stage:'公開中のプロジェクトです。実際のサイトで現在の内容をご確認ください。',url:'https://u5kq.github.io/subject_quiz/',cover:'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=85',alt:'勉強道具とノート'},
{name:'DAYLINE',category:'UTILITY / TIME',status:'公開中',summary:'時刻をシンプルに表示する時計プロジェクト。',purpose:'必要な時刻情報を、視線を移すだけで把握しやすくすること。',stage:'公開中のプロジェクトです。実際のサイトで現在の内容をご確認ください。',url:'https://u5kq.github.io/clock/',cover:'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=1800&q=85',alt:'時刻を感じさせる時計'},
{name:'SEAT LABO',category:'UTILITY / ORGANIZATION',status:'公開中',summary:'座席・配置に関する情報を扱うツールプロジェクト。',purpose:'座席や配置の情報を整理し、扱いやすくすること。',stage:'公開中のプロジェクトです。実際のサイトで現在の内容をご確認ください。',url:'https://u5kq.github.io/seat_labo/',cover:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85',alt:'整然とした空間'},
{name:'QR PAY',category:'INTERACTION / CONCEPT',status:'企画中',summary:'QRコードを使った決済体験・画面設計のプロジェクト。',purpose:'QRコードを利用する場面の画面構成や操作体験を検討すること。',stage:'企画段階です。決済サービスとして提供中ではありません。',url:'',cover:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=85',alt:'スマートフォンを使った決済イメージ'},
{name:'HOME RECEPTION',category:'WEB / RECEPTION',status:'公開中',summary:'来訪時の受付体験をシンプルにするWebプロジェクト。',purpose:'受付に必要な情報入力と案内を、わかりやすくすること。',stage:'公開中のプロジェクトです。実際のサイトで現在の内容をご確認ください。',url:'https://u5kq.github.io/home-receptio/',cover:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',alt:'落ち着いた受付・ワークスペース'},
 {name:'NOA（旧名称：forio.teacher）',category:'EDUCATION / TEACHER WORKSPACE',status:'開発中',summary:'教師のための統合ワークスペース。教材・プリント制作、テスト制作、解答・解説制作、授業計画、デジタル黒板、クラス管理、校内共有などを支援します。',purpose:'教師の日常業務をひとつのワークスペースに整理し、授業準備からクラス運営、校内共有までを支えること。',stage:'NOAは旧名称「forio.teacher」から名称を変更したプロジェクトです。現在も開発中であり、掲載内容には構想・開発段階の機能が含まれます。すべての機能が提供済みという意味ではありません。',url:'https://u5kq.github.io/forio.teacher/',cover:'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=85',alt:'授業準備を行う教室'},
 {name:'folio. AI（MY AI）',category:'AI / PERSONAL ASSISTANT',status:'構想中',summary:'日々の情報や考えを整理し、利用者に合わせたサポートを目指すパーソナルAI構想。',purpose:'自分の目的や使い方に寄り添うAI体験を設計し、日常の判断や作業を支えること。',stage:'構想段階です。具体的な機能、対応範囲、提供方法は今後検討します。現在利用できるAIサービスとして提供しているものではありません。',url:'',cover:'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1800&q=85',alt:'AIを活用したデジタル体験のイメージ'},
 {name:'folio.hub',category:'MEDIA / INFORMATION',status:'構想中',summary:'ニュースやプロジェクトに関する情報を整理し、届けるためのメディア構想。',purpose:'必要な情報へアクセスしやすい情報発信の場をつくり、folio.の活動や新しい動きを伝えること。',stage:'構想段階です。掲載する情報の範囲、更新方法、公開時期などは今後検討します。',url:'',cover:'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1800&q=85',alt:'ニュースや情報を伝えるメディアのイメージ'},
 {name:'TransitBoard',category:'TRANSPORT / INFORMATION DISPLAY',status:'構想中',summary:'交通機関の運行情報や案内を、見やすく整理して表示するためのボード構想。',purpose:'移動に必要な情報をひと目で把握できる表示体験を設計すること。',stage:'構想段階です。対象とする交通機関、情報取得方法、表示内容や提供形態は今後検討します。',url:'',cover:'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1800&q=85',alt:'鉄道と交通案内のイメージ'},
 {name:'study plan AI',category:'LEARNING / AI STUDY PLANNING',status:'構想中',summary:'目標や学習状況に合わせて、無理のない学習計画づくりを支援するAI構想。',purpose:'学習の目標と進み具合を整理し、日々取り組む内容を見通しやすくすること。',stage:'構想段階です。計画の作成方法、進捗の扱い、対応する学習内容などは今後検討します。学習成果を保証するものではありません。',url:'',cover:'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=85',alt:'学習計画を立てるノート'},
 {name:'folio.mobile',category:'MOBILE / RETAIL EXPERIENCE',status:'開発中',summary:'スマートフォンの機種変更や通信プランの検討を、端末・料金・契約状況などの情報を整理しながら進めるためのモバイルプランニングプロジェクト。',purpose:'端末の特徴、通信会社・料金プラン、月々の費用や契約条件などを整理し、複数の選択肢を同じ視点で比較できる体験をつくること。',stage:'Webプレビューを公開しています。情報設計・画面構成を進めている開発中のプロジェクトです。料金・割引・提供条件は変更されるため、正式な判断時には各通信会社の最新の公式情報をご確認ください。',url:'https://u5kq.github.io/folio.mobile/',cover:'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1800&q=85',alt:'スマートフォンとデジタルデバイス'},
{name:'ROLLO',category:'CREATIVE / PHOTO EXPERIENCE',status:'開発中',summary:'フィルムカメラのような撮影体験と、同じWi-Fi内での写真共有を楽しむカメラアプリ。',purpose:'撮る瞬間から写真を見返すまでの体験に、フィルムカメラの楽しさや懐かしさを取り入れ、複数の端末で一緒に撮影を楽しめるようにすること。',stage:'Webアプリのプレビューを公開しています。スマートフォンとタブレットを使った複数端末での撮影共有を試せる開発中のプロジェクトです。',conceptLead:'スマートフォンで何枚でも撮れて、すぐに確認できる時代に、あえて「撮れる枚数」と「見られるまでの時間」に意味を持たせます。撮影した瞬間の高揚感と、写真ができあがるまでの小さな期待を大切にするプロジェクトです。',features:[['LIMITED SHOTS','撮影枚数に上限を設け、一枚を撮ることに特別感を持たせる。'],['DEVELOPING TIME','撮影後すぐには見られず、現像を待つ時間も体験の一部にする。'],['SHARED CAMERA','友人やグループで同じカメラを共有し、それぞれの視点を一冊に集める。'],['ALBUM','現像後の写真をまとめ、撮影した日の記憶として振り返る。']],journey:['カメラを作成し、撮影できる枚数や共有メンバーを決める。','日常の中で、残したい瞬間を撮影する。','撮影期間が終わったら、現像完了までの時間を楽しむ。','完成した写真をアルバムで見返し、共有する。'],future:'今後は、撮影体験のルールや共有方法、現像演出、アルバムの見せ方を具体化していきます。',url:'https://u5kq.github.io/rollo/',cover:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1800&q=85',alt:'フィルムカメラのイメージ'},
{name:'folio.Arbeit',category:'WORK / INCOME PLANNING',status:'構想中',summary:'働く時間と収入の見通しを、日間・週間・月間・年間で整理するアルバイト収支シミュレーションの構想です。勤務時間、給与、貯金に加え、税金や扶養など確認が必要な条件も一か所で把握できる体験を目指します。',purpose:'働き始める前から、どのくらい働くと収入がどう変わるのかを見通せるようにすること。勤務予定と収入を整理し、使うお金・貯めるお金・制度上確認したいことを分けて考えられるツールを目指します。',stage:'構想段階です。日間・週間・月間・年間の試算、勤務時間や収入の整理、税金・扶養・社会保険・貯金の確認を支援する構想です。現在はチャット上で試算を行っており、独立した製品として公開・提供中ではありません。税金・扶養・社会保険の判定は個別条件や制度改正によって異なるため、正式な確認先の案内も含めて設計します。',conceptLead:'「いくら稼げるか」だけでなく、「どのくらい働くか」「いくら残すか」「制度上どんな条件を確認するか」をまとめて考えるための計画ツールです。短い期間の予定から年間の収入見込みまで、同じ条件をもとに見通しを整理します。',features:[['WORK SCHEDULE','勤務日・勤務時間・時給などを入力し、働き方の予定を整理する。'],['INCOME SIMULATION','日間・週間・月間・年間の単位で、給与の見込みを試算する。'],['SAVINGS PLAN','収入から使う金額と貯金したい金額を分け、貯金の見通しを立てる。'],['TAX & DEPENDENT CHECK','税金・扶養・社会保険について、確認が必要な基準や条件を整理する。']],journey:['働く期間、時給、勤務日数・時間などの条件を設定する。','日間・週間・月間・年間の収入見込みを確認する。','貯金目標や支出を入力し、手元に残す金額を整理する。','税金・扶養・社会保険など、個別に確認すべき条件をチェックする。'],future:'将来的には、条件を変更した複数パターンの比較や、年間の収入推移の確認なども検討します。制度に関する情報は最新の公的情報を確認できる設計を目指します。',url:'',cover:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=85',alt:'収入やお金の計画を整理するイメージ'},
{name:'WAKEY.',category:'UTILITY / ALARM & WAKE-UP MANAGEMENT',status:'開発中',summary:'毎日の起床を支える、folio.オリジナルのアラーム・起床管理プロダクト。アラーム設定、起床ミッション、履歴、分析、カスタマイズをひとつの体験にまとめます。',purpose:'決まった時刻に起きるだけでなく、起床後の行動や記録までを支え、毎日のスタートを自分で整えられるようにすること。',stage:'Webプレビューを公開中です。現在のWeb版は画面・操作を確認するためのプロトタイプであり、ブラウザを閉じた状態でアラームを鳴らしたり、バックグラウンドで実際のアラームを保証したりするものではありません。iPhone向けのネイティブアプリ化を見据えて開発を進めます。',conceptLead:'Wake up. Take control. アラームを設定するだけでなく、起床ミッションや日々の記録を通して、自分の朝のリズムを整えるためのプロダクトです。白黒を基調としたミニマルな画面と、必要な操作がすぐに分かる情報設計を大切にします。',features:[['ALARM','複数のアラーム、曜日ごとの繰り返し、ラベル、サウンド、スヌーズなどを管理する。'],['MISSION','計算や記憶などのミッションで、起床後の最初の行動をつくる。将来的にQR・写真・ステップなどへの拡張も検討する。'],['HISTORY','起床の記録を振り返り、日々の変化を確認する。'],['ANALYTICS & CUSTOMIZE','記録をもとに傾向を見たり、アラームや画面の設定を調整したりする。']],journey:['起きたい時刻や曜日、アラームの内容を設定する。','必要に応じて、アラームに起床ミッションを組み合わせる。','起床後の記録を残し、履歴として振り返る。','分析やカスタマイズを使い、自分に合う朝の習慣を整える。'],future:'Webプロトタイプの検証後、iPhone向けネイティブアプリへの展開を目指します。OSのアラーム機能や通知など、iOSの仕様に沿った信頼性を重視して設計します。',url:'https://u5kq.github.io/wakey/',cover:'https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=1800&q=85',alt:'朝の時刻をイメージした時計'}
];
const params=new URLSearchParams(location.search),idx=Number(params.get('item')),p=Number.isInteger(idx)?projectInfo[idx]:null;
if(p&&document.getElementById('project-title')){
const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
set('project-title',p.name);set('project-desc',p.summary);set('project-category',p.category);set('project-status',p.status);set('project-status-copy',p.status);set('project-category-copy',p.category);set('project-number',String(idx+1).padStart(2,'0'));set('project-purpose',p.purpose);set('project-overview',p.summary);
const title=document.getElementById('project-title');if(title){title.textContent=p.name;title.classList.add('is-project-name')}
const hero=document.querySelector('.project-detail-hero');if(hero){hero.style.backgroundImage='linear-gradient(90deg,rgba(20,20,18,.38),rgba(20,20,18,.05)),url("'+p.cover+'")';hero.style.backgroundSize='cover';hero.style.backgroundPosition='center';hero.classList.add('has-project-photo')}
const mark=document.querySelector('.project-detail-mark');if(mark){mark.innerHTML='<span>'+p.name+'</span><small>'+p.category+'</small>'}
const conceptLead=document.getElementById('project-concept-lead');if(conceptLead)conceptLead.textContent=p.conceptLead||p.summary;
const conceptFeatures=document.getElementById('project-concept-features');if(conceptFeatures){conceptFeatures.replaceChildren();(p.features||[]).forEach(([label,description])=>{const article=document.createElement('article');const heading=document.createElement('h3');heading.textContent=label;const copy=document.createElement('p');copy.textContent=description;article.append(heading,copy);conceptFeatures.appendChild(article)})}
const conceptJourney=document.getElementById('project-concept-journey');if(conceptJourney){conceptJourney.replaceChildren();(p.journey||[]).forEach((step,index)=>{const article=document.createElement('article');const number=document.createElement('span');number.textContent=String(index+1).padStart(2,'0');const copy=document.createElement('p');copy.textContent=step;article.append(number,copy);conceptJourney.appendChild(article)})}
const conceptFuture=document.getElementById('project-concept-future');if(conceptFuture)conceptFuture.textContent=p.future||p.stage;
let stage=document.getElementById('project-stage');if(!stage){stage=document.createElement('p');stage.id='project-stage';stage.className='project-stage-note';const facts=document.querySelector('.project-facts');if(facts)facts.appendChild(stage)}stage.textContent=p.stage;
const link=document.getElementById('project-link');if(link){link.replaceChildren();if(p.url){const a=document.createElement('a');a.className='text-link';a.href=p.url;a.target='_blank';a.rel='noopener';a.textContent='プロジェクトサイトを見る ↗';link.appendChild(a)}else link.textContent='現在、外部公開リンクは掲載していません。'}
document.title='プロジェクト | folio. | アイデアを、使われる価値へ。';
}
const launch=document.createElement('button');launch.type='button';launch.className='folio-guide-launch';launch.setAttribute('aria-haspopup','dialog');launch.setAttribute('aria-expanded','false');launch.innerHTML='<span class="guide-mark">f.</span><span>サイト案内</span>';document.body.appendChild(launch);
const panel=document.createElement('section');panel.className='folio-guide-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-label','folio. サイト案内');panel.innerHTML='<div class="guide-head"><div><strong>folio. GUIDE</strong><small>サイト案内 / 気になることをお聞きください</small></div><div class="guide-head-actions"><button class="guide-clear" type="button">会話をクリア</button><button class="guide-close" type="button" aria-label="閉じる">×</button></div></div><div class="guide-messages" aria-live="polite" aria-relevant="additions text"><div class="guide-message bot">こんにちは。folio.のサイト案内です。プロジェクトや掲載内容についてご案内します。どんなことを知りたいですか？</div></div><div class="guide-compose-area"><div class="guide-chips"><button class="guide-chip" type="button">folio.について</button><button class="guide-chip" type="button">プロジェクト一覧</button><button class="guide-chip" type="button">公開状況について</button><button class="guide-chip" type="button">お問い合わせ</button><button class="guide-chip" type="button">写真・著作権</button></div><div class="guide-disclaimer">簡易サイト案内です。入力内容は外部へ送信されません。</div><form class="guide-compose"><textarea rows="2" maxlength="800" placeholder="質問を入力してください（Enterで送信 / Shift + Enterで改行）" aria-label="質問を入力" required></textarea><button type="submit" aria-label="質問を送信">送信 <span>↗</span></button></form></div>';
document.body.appendChild(panel);
const messages=panel.querySelector('.guide-messages'),form=panel.querySelector('form'),input=panel.querySelector('textarea');
panel.querySelector('.guide-clear').addEventListener('click',()=>{messages.replaceChildren();addMessage('会話をクリアしました。新しい質問をどうぞ。','bot');input.focus()});
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,150)+'px'});
const open=()=>{panel.classList.add('is-open');launch.setAttribute('aria-expanded','true');input.focus()};
const close=()=>{panel.classList.remove('is-open');launch.setAttribute('aria-expanded','false');launch.focus()};
launch.addEventListener('click',()=>panel.classList.contains('is-open')?close():open());panel.querySelector('.guide-close').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('is-open'))close()});
const addMessage=(text,who)=>{const el=document.createElement('div');el.className='guide-message '+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight};
const answer=q=>{
const s=q.toLowerCase();
if(/folio\.について|folioとは|何のサイト|何をして/.test(s))return 'folio.（フォリオ）は、デジタルプロダクトや新しい体験を企画・設計する個人のスタジオプロジェクトです。「アイデアを、使われる価値へ。」を掲げ、目的・情報・使いやすさを大切にしています。詳しくは「folio.について」をご覧ください。';
if(/プロジェクト|一覧|何がある|作品/.test(s)){return '掲載中のプロジェクトは17件です。学び、日常のツール、デジタル制作、受付や操作体験などの領域があります。「プロジェクト」ページで名前検索や進捗による絞り込みができます。';}
if(/公開|開発|企画|構想|状態|進捗/.test(s)){return '各プロジェクトは「公開中」「開発中」「企画中」「構想」に分けて掲載しています。開発中・企画中・構想の機能は、提供済みとは限りません。各プロジェクト詳細で状態をご確認ください。';}
if(/問い合わせ|連絡|メール|相談/.test(s))return 'お問い合わせページはありますが、現在は送信窓口を準備中です。メッセージ送信機能はまだ利用できません。受付開始時にページ上でお知らせします。';
if(/exam|受験|学習/.test(s))return 'folio.examは、受験に向けた情報を整理し、必要な情報を探しやすくする学習支援プロジェクトです。公開サイトは https://u5kq.github.io/exam/ です。';
if(/forma|教材/.test(s))return 'FORMA.は、教材の検索・制作・問題生成を目指す学習プラットフォームです。現在は開発中として掲載しています。';
if(/写真|画像|ライセンス/.test(s))return 'サイト内の一部写真にはUnsplashの画像を使用しています。画像ごとの出典・ライセンス案内はページ下部などに記載します。';
return 'その質問については、現在のサイト案内に十分な情報がありません。「folio.について」「プロジェクト」「公開状況」「お問い合わせ」などについて質問してみてください。';
};
const send=q=>{const clean=(q||'').trim();if(!clean)return;addMessage(clean,'user');input.value='';window.setTimeout(()=>addMessage(answer(clean),'bot'),120)};
form.addEventListener('submit',e=>{e.preventDefault();send(input.value);input.style.height='auto'});panel.querySelectorAll('.guide-chip').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));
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


/* folio. site-wide quick search, inspired by clear corporate-site navigation */
(()=>{'use strict';
if(document.getElementById('folio-search'))return;
const entries=[
 {title:'トップページ',desc:'folio. — アイデアを、使われる価値へ。',url:'index.html',keys:'home top ホーム'},
 {title:'プロジェクト一覧',desc:'公開中・開発中・企画中のプロジェクト',url:'projects.html',keys:'projects プロダクト 制作'},
 {title:'folio.について',desc:'理念・取り組むこと・制作プロセス',url:'about.html',keys:'about 理念 方針'},
 {title:'お知らせ',desc:'サイトやプロジェクトの更新情報',url:'news.html',keys:'news journal 更新'},
 {title:'ウェブサイトのリニューアル',desc:'folio.のサイト構成とデザインの見直し',url:'news-20261220-website.html',keys:'website renewal デザイン'},
 {title:'プロジェクト情報の整理',desc:'公開状況と進捗の紹介内容を整理',url:'news-20261220-projects.html',keys:'projects status 進捗'},
 {title:'お問い合わせ',desc:'ご質問・ご意見について',url:'contact.html',keys:'contact 問い合わせ'},
 {title:'よくある質問',desc:'folio.に関するFAQ',url:'faq.html',keys:'faq 質問'},
 {title:'ご利用にあたって',desc:'ポリシー・個人情報・外部サービス',url:'policies.html',keys:'policy privacy 個人情報'},
 {title:'folio.exam',desc:'学びと受験に向けた情報整理',url:'project.html?item=0',keys:'学習 受験 exam'},
 {title:'folio.calendar',desc:'予定とスケジュールを整理する',url:'project.html?item=1',keys:'カレンダー 予定 calendar'},
 {title:'FORMA.',desc:'教材と学習コンテンツの構想',url:'project.html?item=2',keys:'教育 教材 learning'},
 {title:'folio.STUDIO',desc:'デジタル制作・表現のプロジェクト',url:'project.html?item=3',keys:'studio 制作'},
 {title:'F.music labo',desc:'音楽を学ぶ・教えるための総合音楽教育プラットフォーム',url:'project.html?item=4',keys:'音楽 music 教科書 演習 教師'},
 {title:'Social Quiz',desc:'画像を活用したクイズ学習',url:'project.html?item=5',keys:'クイズ quiz 社会'},
 {title:'9科テスト対策',desc:'5教科と実技4教科の学習サポート',url:'project.html?item=6',keys:'9教科 テスト'},
 {title:'DAYLINE',desc:'時刻を見やすく表示するツール',url:'project.html?item=7',keys:'時計 time'},
 {title:'SEAT LABO',desc:'座席・配置を扱うツール',url:'project.html?item=8',keys:'座席 配置'},
 {title:'QR PAY',desc:'QRコードを使った体験設計',url:'project.html?item=9',keys:'QR 決済'},
 {title:'HOME RECEPTION',desc:'受付体験をシンプルにする',url:'project.html?item=10',keys:'受付 reception'},
 {title:'forio.teacher',desc:'教師の日常業務を支援する統合ワークスペース（開発中）',url:'project.html?item=11',keys:'教師 教材 プリント テスト 授業計画 デジタル黒板 クラス管理 校内共有'},
 {title:'folio. AI（MY AI）',desc:'自分に寄り添うパーソナルAI構想',url:'project.html?item=12',keys:'AI MY AI パーソナルアシスタント 情報整理'},
 {title:'folio.hub',desc:'ニュース・情報発信メディア構想',url:'project.html?item=13',keys:'ニュース メディア 情報発信 hub'},
 {title:'TransitBoard',desc:'交通情報を見やすく表示するボード構想',url:'project.html?item=14',keys:'交通 運行情報 駅 バス 発車案内'},
 {title:'study plan AI',desc:'AIによる学習計画サポート構想',url:'project.html?item=15',keys:'学習計画 勉強計画 AI study plan'}
];
const overlay=document.createElement('div');overlay.id='folio-search';overlay.className='folio-search';overlay.hidden=true;
overlay.innerHTML='<div class="folio-search-backdrop" data-search-close></div><section class="folio-search-panel" role="dialog" aria-modal="true" aria-labelledby="folio-search-title"><div class="folio-search-head"><div><p>FOLIO. / SEARCH</p><h2 id="folio-search-title">サイト内検索</h2></div><button type="button" class="folio-search-close" data-search-close aria-label="検索を閉じる">×</button></div><label class="folio-search-field"><span aria-hidden="true">⌕</span><input id="folio-search-input" type="search" placeholder="キーワードで探す" autocomplete="off"><kbd>ESC</kbd></label><p class="folio-search-hint">ページ・プロジェクト名・内容から検索できます。</p><div class="folio-search-results" id="folio-search-results" role="listbox" aria-label="検索結果"></div><div class="folio-search-foot"><span>ページを選択して移動</span><span>ESC CLOSE</span></div></section>';
document.body.appendChild(overlay);
const input=overlay.querySelector('#folio-search-input'),results=overlay.querySelector('#folio-search-results'),closeButtons=overlay.querySelectorAll('[data-search-close]');
let returnFocus=null;
function render(query=''){
 const q=query.trim().toLocaleLowerCase('ja');
 const found=entries.filter(x=>(x.title+' '+x.desc+' '+x.keys).toLocaleLowerCase('ja').includes(q)).slice(0,9);
 results.replaceChildren();
 if(!found.length){const empty=document.createElement('p');empty.className='folio-search-empty';empty.textContent='該当するページが見つかりませんでした。';results.appendChild(empty);return}
 found.forEach((item,i)=>{const a=document.createElement('a');a.className='folio-search-result';a.href=item.url;a.setAttribute('role','option');const copy=document.createElement('span');const title=document.createElement('strong');title.textContent=item.title;const desc=document.createElement('small');desc.textContent=item.desc;copy.append(title,desc);const arrow=document.createElement('b');arrow.textContent='↗';a.append(copy,arrow);a.addEventListener('mouseenter',()=>{results.querySelectorAll('.is-current').forEach(n=>n.classList.remove('is-current'));a.classList.add('is-current')});results.appendChild(a);if(i===0)a.classList.add('is-current')});
}
function open(){returnFocus=document.activeElement;overlay.hidden=false;document.body.classList.add('search-open');render(input.value);window.setTimeout(()=>input.focus(),20)}
function close(){if(overlay.hidden)return;overlay.hidden=true;document.body.classList.remove('search-open');if(returnFocus&&returnFocus.focus)returnFocus.focus()}
closeButtons.forEach(b=>b.addEventListener('click',close));
input.addEventListener('input',()=>render(input.value));
overlay.addEventListener('click',e=>{if(e.target===overlay.querySelector('.folio-search-backdrop'))close()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!overlay.hidden){close();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();overlay.hidden?open():close();return}
 if(e.key==='/'&&overlay.hidden&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)){e.preventDefault();open()}
 if(!overlay.hidden&&e.key==='ArrowDown'){e.preventDefault();const list=[...results.querySelectorAll('a')];if(!list.length)return;const i=list.indexOf(document.activeElement);list[(i+1+list.length)%list.length].focus()}
 if(!overlay.hidden&&e.key==='ArrowUp'){e.preventDefault();const list=[...results.querySelectorAll('a')];if(!list.length)return;const i=list.indexOf(document.activeElement);list[(i-1+list.length)%list.length].focus()}
});
const nav=document.querySelector('#nav');
const trigger=document.createElement('button');trigger.type='button';trigger.className='nav-search';trigger.setAttribute('aria-label','サイト内検索');trigger.innerHTML='<span aria-hidden="true">⌕</span><span>検索</span>';trigger.addEventListener('click',()=>{const menu=document.getElementById('menu');if(nav?.classList.contains('open')){nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');const icon=menu?.querySelector('span');if(icon)icon.textContent='＋'}open()});if(nav)nav.appendChild(trigger);
const top=document.createElement('button');top.type='button';top.className='folio-backtop';top.textContent='↑';top.setAttribute('aria-label','ページの先頭へ');document.body.appendChild(top);
let raf=false;function scrollState(){top.classList.toggle('is-visible',window.scrollY>520);const header=document.querySelector('.header');if(header)header.classList.toggle('is-scrolled',window.scrollY>24);raf=false}
window.addEventListener('scroll',()=>{if(!raf){requestAnimationFrame(scrollState);raf=true}},{passive:true});scrollState();
top.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
})();

/* folio. news index: keyword, category and order controls */
(()=>{'use strict';
const root=document.getElementById('news-results');if(!root)return;
const cards=[...root.querySelectorAll('[data-news-card]')],search=document.getElementById('news-search'),category=document.getElementById('news-category'),period=document.getElementById('news-period'),sort=document.getElementById('news-sort'),count=document.getElementById('news-count'),total=document.getElementById('news-total'),empty=document.getElementById('news-empty');
let active='all';
function apply(){
 const q=(search?.value||'').trim().toLocaleLowerCase('ja'),cat=category?.value||'all',range=period?.value||'all';
 const visible=cards.filter(card=>(active==='all'||card.dataset.category===active)&&(cat==='all'||card.dataset.category===cat)&&(range==='all'||card.dataset.date.startsWith(range))&&(!q||(card.dataset.search+' '+card.textContent).toLocaleLowerCase('ja').includes(q)));
 const ordered=[...visible].sort((a,b)=>sort?.value==='old'?a.dataset.date.localeCompare(b.dataset.date):b.dataset.date.localeCompare(a.dataset.date));
 cards.forEach(card=>{card.hidden=true});
 ordered.forEach(card=>{card.hidden=false;root.appendChild(card)});
 if(count)count.textContent=visible.length+' ARTICLES';
 if(total)total.textContent=String(visible.length).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
 if(empty)empty.hidden=visible.length!==0;
}
search?.addEventListener('input',apply);period?.addEventListener('change',apply);category?.addEventListener('change',()=>{active='all';document.querySelectorAll('[data-news-filter]').forEach(b=>{const on=b.dataset.newsFilter==='all';b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on))});apply()});sort?.addEventListener('change',apply);
document.querySelectorAll('[data-news-filter]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.newsFilter;document.querySelectorAll('[data-news-filter]').forEach(b=>{const on=b===button;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on))});if(category)category.value='all';apply()}));
document.getElementById('news-reset')?.addEventListener('click',()=>{if(search)search.value='';if(category)category.value='all';if(period)period.value='all';if(sort)sort.value='new';active='all';document.querySelectorAll('[data-news-filter]').forEach(b=>{const on=b.dataset.newsFilter==='all';b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on))});apply()});
apply();
})();
