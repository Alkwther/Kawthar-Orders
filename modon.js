(function(){try{
if(window.__mdP3){window.__mdP3.show();return}
function cut(s,n){s=String(s||'');return s.length>n?s.slice(0,n)+'…['+s.length+']':s}
function mask(s){return String(s||'').replace(/(\d{4})\d{5,}/g,'$1•••').replace(/("?(token|auth|password|pass|jwt|session)"?\s*[:=]\s*")[^"]*"/gi,'$1***"')}
var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:50vh;background:#0b1a33;color:#fff;border-radius:14px;padding:10px;font:13px/1.5 sans-serif;direction:rtl;box-shadow:0 10px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:6px';
d.innerHTML='<b style="color:#e7c87a">🔎 فحص مدن 3 — جارٍ الفحص…</b><span id="m3S">انتظر بضع ثوانٍ</span><textarea id="m3T" readonly style="flex:1;min-height:110px;direction:ltr;font:11px monospace;border-radius:8px;border:0;padding:6px"></textarea><div style="display:flex;gap:6px"><button id="m3C" style="flex:1;padding:10px;border:0;border-radius:10px;background:#e7c87a;color:#1b1405;font-weight:bold">نسخ النتيجة</button><button id="m3X" style="padding:10px 14px;border:0;border-radius:10px;background:#334;color:#fff">إخفاء</button></div>';
document.body.appendChild(d);var T=d.querySelector('#m3T'),S=d.querySelector('#m3S'),out=['MODON-PROBE v3','PAGE '+location.pathname+location.search];
window.__mdP3={show:function(){d.style.display='flex'}};
d.querySelector('#m3X').onclick=function(){d.style.display='none'};
d.querySelector('#m3C').onclick=function(){T.select();try{navigator.clipboard.writeText(T.value).then(function(){alert('تم النسخ ✅ — الصقه وأرسله')},function(){document.execCommand('copy');alert('تم النسخ ✅')})}catch(e){document.execCommand('copy');alert('تم النسخ ✅')}};
function upd(){T.value=out.join('\n')}
var sp=document.querySelector('h2 span'),id=(sp&&sp.textContent.trim())||'';if(!/^\d+$/.test(id))id=prompt('اكتب رقم طلب مدن (مثل 5636072):','')||'';
var jobs=[];
if(id)jobs.push(fetch('/MerchantPanel/get-order-story?order-qr-id='+encodeURIComponent(id),{credentials:'include'}).then(function(r){return r.text().then(function(t){out.push('STORY '+r.status+' '+(r.headers.get('content-type')||'')+'\n'+cut(mask(t),3000));upd()})}).catch(function(e){out.push('STORY ERR '+e.message);upd()}));
var srcs=[].slice.call(document.scripts).map(function(s){return s.src}).filter(function(u){return u&&u.indexOf(location.origin)===0});
out.push('SCRIPTS '+srcs.map(function(u){return u.replace(location.origin,'')}).join(' , '));
var eps={},ctx=[];
srcs.forEach(function(u){if(/jquery|bootstrap|vendors?|datatables|sweetalert|moment|select2|chart|apex|feather|perfect-scrollbar|unison|waves|toastr|pickers?|i18n|app-menu|\.min\.js/i.test(u)&&!/order|search|story|custom|main|merchant|page/i.test(u))return;
 jobs.push(fetch(u).then(function(r){return r.text()}).then(function(t){var re=/['"`]((?:\/MerchantPanel)?\/?[a-zA-Z0-9_\-\/]*(?:order|search|story|status|track|merchant)[a-zA-Z0-9_\-\/]*(?:\?[^'"`\s]*)?)['"`]/gi,m;while(m=re.exec(t)){if(m[1].length>3&&m[1].length<120)eps[m[1]]=1}
  var r2=/(order-search|search-order|get-order|searchType|search_type|searchValue|search_value|\$\.ajax|\$\.post|\$\.get|fetch\()/g,n,c=0;while((n=r2.exec(t))&&c<10){ctx.push(u.split('/').pop()+': '+t.slice(Math.max(0,n.index-150),n.index+300).replace(/\s+/g,' '));c++;r2.lastIndex=n.index+300}}).catch(function(){}))});
// inline handlers / data attrs
[].slice.call(document.querySelectorAll('[onclick],[data-url],[data-action],[href*="order"]')).slice(0,15).forEach(function(e){ctx.push('EL '+e.tagName+' '+cut((e.getAttribute('onclick')||'')+' '+(e.getAttribute('data-url')||'')+' '+(e.getAttribute('data-action')||'')+' '+(e.getAttribute('href')||''),200))});
Promise.all(jobs).then(function(){out.push('ENDPOINTS '+Object.keys(eps).join(' | '));out.push('CTX\n'+cut(mask(ctx.join('\n## ')),6000));upd();S.textContent='انتهى الفحص — اضغط «نسخ النتيجة» وأرسلها';d.querySelector('b').textContent='🔎 فحص مدن 3 — جاهز'});
upd();
}catch(E){alert('فحص مدن — خطأ: '+E.message)}})();
