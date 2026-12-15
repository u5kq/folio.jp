(()=>{"use strict";
if(document.querySelector(".folio-assistant"))return;
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const style=document.createElement("style");
style.textContent=`
.folio-assistant{position:fixed;right:max(24px,env(safe-area-inset-right));bottom:calc(92px + env(safe-area-inset-bottom));z-index:850;font-family:inherit}
.folio-assistant-trigger{position:relative;width:58px;height:58px;border:1px solid #a8c96b;border-radius:2px;background:#20211e;color:#fff;box-shadow:5px 5px 0 rgba(168,201,107,.8),0 10px 30px rgba(20,24,16,.18);display:grid;place-items:center;cursor:pointer;transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s,background .25s}
.folio-assistant-trigger:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 rgba(168,201,107,.8),0 16px 36px rgba(20,24,16,.22)}
.folio-assistant-trigger:active{transform:scale(.95)}
.folio-assistant-trigger svg{width:25px;height:25px}
.folio-assistant-trigger .assistant-close{display:none}
.folio-assistant.is-open .assistant-open{display:none}.folio-assistant.is-open .assistant-close{display:block}
.folio-assistant-panel{position:absolute;right:0;bottom:76px;width:min(360px,calc(100vw - 36px));max-height:min(540px,calc(100dvh - 150px));display:flex;flex-direction:column;overflow:hidden;background:var(--surface,#fff);color:var(--ink,#20211e);border:1px solid var(--line,#e5e6df);border-radius:18px;box-shadow:0 24px 70px rgba(20,24,16,.18);transform:translateY(12px) scale(.97);transform-origin:bottom right;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .24s ease,transform .32s cubic-bezier(.2,.8,.2,1),visibility .24s}
.folio-assistant.is-open .folio-assistant-panel{opacity:1;visibility:visible;pointer-events:auto;transform:none}
.folio-assistant-head{padding:18px 18px 15px;background:#20211e;color:#f8f8f5;display:flex;align-items:center;justify-content:space-between}
.folio-assistant-brand{display:flex;align-items:center;gap:10px}.folio-assistant-mark{width:34px;height:34px;border-radius:11px;background:#b6d67c;color:#20211e;display:grid;place-items:center;font-weight:800;font-size:18px}
.folio-assistant-head b{display:block;font-size:13px;letter-spacing:.01em}.folio-assistant-head small{display:block;color:#b9bdb2;font-size:10px;margin-top:2px}
.folio-assistant-dismiss{border:0;background:transparent;color:#fff;font-size:22px;cursor:pointer;width:34px;height:34px;border-radius:50%}.folio-assistant-dismiss:hover{background:#ffffff1c}
.folio-assistant-content{padding:17px;overflow:auto;overscroll-behavior:contain}
.folio-assistant-welcome{font-size:13px;line-height:1.8;margin:0 0 14px;color:var(--ink,#20211e)}
.folio-assistant-quick{display:grid;gap:8px}
.folio-assistant-quick button{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:12px 13px;text-align:left;border:1px solid var(--line,#e5e6df);border-radius:10px;background:var(--bg,#f8f8f5);color:var(--ink,#20211e);font-size:12px;cursor:pointer;transition:border-color .2s,transform .2s,background .2s}
.folio-assistant-quick button:hover{border-color:#9fbd62;transform:translateX(2px);box-shadow:3px 3px 0 rgba(168,201,107,.55)}
.folio-assistant-quick span{color:var(--muted,#73766e);font-size:15px}
.folio-assistant-messages{display:grid;gap:8px;margin:14px 0 0}
.folio-assistant-message{max-width:92%;padding:10px 12px;border-radius:12px;background:var(--soft,#eff2e8);font-size:12px;line-height:1.75;overflow-wrap:anywhere}
.folio-assistant-message.user{justify-self:end;background:#20211e;color:#fff}
.folio-assistant-form{display:flex;gap:7px;padding:12px;border-top:1px solid var(--line,#e5e6df);background:var(--surface,#fff)}
.folio-assistant-form input{min-width:0;flex:1;border:1px solid var(--line,#e5e6df);border-radius:9px;padding:11px 12px;background:var(--bg,#f8f8f5);color:var(--ink,#20211e);font:inherit;font-size:12px;outline:none}
.folio-assistant-form input:focus{border-color:#9fbd62;box-shadow:0 0 0 3px rgba(159,189,98,.16)}
.folio-assistant-form button{width:42px;flex:none;border:0;border-radius:9px;background:#20211e;color:#fff;font-size:17px;cursor:pointer}
.folio-assistant-note{padding:0 13px 11px;margin:0;color:var(--muted,#73766e);font-size:9px;line-height:1.6;background:var(--surface,#fff)}
.folio-assistant a{color:inherit;text-decoration:underline;text-decoration-color:#9fbd62;text-underline-offset:3px}
.folio-top-button{right:24px;bottom:20px}
@media(max-width:600px){.folio-assistant{right:16px;bottom:calc(88px + env(safe-area-inset-bottom))}.folio-assistant-trigger{width:52px;height:52px}.folio-assistant-panel{position:fixed;right:12px;bottom:calc(142px + env(safe-area-inset-bottom));width:calc(100vw - 24px);max-height:min(570px,calc(100dvh - 170px));border-radius:16px}.folio-assistant-content{padding:15px}}
@media(prefers-reduced-motion:reduce){.folio-assistant-panel,.folio-assistant-trigger,.folio-assistant-quick button{transition:none!important}}
`;
document.head.append(style);
const root=document.createElement("div");root.className="folio-assistant";
root.innerHTML=`
<button class="folio-assistant-trigger" type="button" aria-label="folio.チャットガイドを開く" aria-expanded="false" aria-controls="folio-assistant-panel">
<svg class="assistant-open" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8H10l-4.8 4v-4.2A2.8 2.8 0 0 1 4 13.2V5.8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 8h8M8 11.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
<svg class="assistant-close" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
<section class="folio-assistant-panel" id="folio-assistant-panel" role="dialog" aria-label="folio.チャットガイド" aria-modal="false">
<header class="folio-assistant-head"><div class="folio-assistant-brand"><span class="folio-assistant-mark">f.</span><div><b>folio. GUIDE</b><small>サイトナビゲーション</small></div></div><button type="button" class="folio-assistant-dismiss" aria-label="閉じる">×</button></header>
<div class="folio-assistant-content"><p class="folio-assistant-welcome">こんにちは。folio.のサイトをご案内します。知りたい内容を選ぶか、キーワードを入力してください。</p>
<div class="folio-assistant-quick">
<button type="button" data-guide="projects">プロジェクトについて <span>↗</span></button>
<button type="button" data-guide="brand">folio.の理念・ブランド <span>↗</span></button>
<button type="button" data-guide="news">最新のお知らせ <span>↗</span></button>
<button type="button" data-guide="contact">お問い合わせ <span>↗</span></button>
</div><div class="folio-assistant-messages" aria-live="polite"></div></div>
<form class="folio-assistant-form"><input type="text" name="message" maxlength="120" placeholder="例：プロジェクトを見たい" aria-label="メッセージを入力"><button type="submit" aria-label="送信">↑</button></form>
<p class="folio-assistant-note">このガイドはサイト内の案内機能です。AIによる自動応答・問い合わせ送信には対応していません。</p>
</section>`;
document.body.append(root);
const trigger=root.querySelector(".folio-assistant-trigger"),panel=root.querySelector(".folio-assistant-panel"),input=root.querySelector("input"),messages=root.querySelector(".folio-assistant-messages");
const pages={projects:["projects.html","プロジェクト一覧をご覧いただけます。"],brand:["brand.html","folio.のブランド情報をご案内します。"],news:["news.html","最新のお知らせ・更新情報はこちらです。"],contact:["contact.html","お問い合わせページを開きます。"]};
const setOpen=open=>{root.classList.toggle("is-open",open);trigger.setAttribute("aria-expanded",String(open));trigger.setAttribute("aria-label",open?"folio.チャットガイドを閉じる":"folio.チャットガイドを開く");if(open)setTimeout(()=>input.focus(),reduce?0:180)};
const reply=(text)=>{const p=document.createElement("p");p.className="folio-assistant-message";p.textContent=text;messages.append(p)};
const go=id=>{const item=pages[id];if(!item)return;reply(item[1]);const a=document.createElement("a");a.href=item[0];a.textContent="ページを開く ↗";const p=document.createElement("p");p.className="folio-assistant-message";p.append(a);messages.append(p)};
trigger.addEventListener("click",()=>setOpen(!root.classList.contains("is-open")));
root.querySelector(".folio-assistant-dismiss").addEventListener("click",()=>setOpen(false));
root.querySelectorAll("[data-guide]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.guide)));
root.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const q=input.value.trim();if(!q)return;const user=document.createElement("p");user.className="folio-assistant-message user";user.textContent=q;messages.append(user);input.value="";const s=q.toLocaleLowerCase("ja");const id=s.includes("プロジェクト")||s.includes("作品")||s.includes("開発")?"projects":s.includes("ブランド")||s.includes("理念")||s.includes("folio")?"brand":s.includes("ニュース")||s.includes("お知らせ")||s.includes("更新")?"news":s.includes("問い合わせ")||s.includes("連絡")?"contact":null;if(id)go(id);else reply("「プロジェクト」「ブランド」「お知らせ」「お問い合わせ」などのキーワードでご案内できます。")});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&root.classList.contains("is-open")){setOpen(false);trigger.focus()}});
document.addEventListener("click",e=>{if(root.classList.contains("is-open")&&!root.contains(e.target))setOpen(false)});
if(!reduce&&"IntersectionObserver"in window){const targets=document.querySelectorAll("main section,main article,.section-head");const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("folio-motion-in");observer.unobserve(entry.target)}}),{threshold:.08});targets.forEach(el=>{el.classList.add("folio-motion-ready");observer.observe(el)});const extra=document.createElement("style");extra.textContent=".folio-motion-ready{opacity:.001;transform:translateY(16px);transition:opacity .65s ease,transform .75s cubic-bezier(.2,.7,.2,1)}.folio-motion-ready.folio-motion-in{opacity:1;transform:none}@media(prefers-reduced-motion:reduce){.folio-motion-ready{opacity:1;transform:none;transition:none}}";document.head.append(extra)}
})();