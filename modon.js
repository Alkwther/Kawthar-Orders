/* 🚚 تحديث حالات مدن → برنامج إدارة المكتبة (مكتبة الكوثر)
   يعمل داخل لوحة تاجر مدن (modon-express.net) وأنت داخل بحسابك.
   يقرأ الطلبات التي في التوصيل من قاعدة المكتبة (طلبات المكتبة + المروجين + برنامج الموظفين)،
   يبحث عنها في مدن برقم الهاتف، يطابقها برقم الطلب (00001) في اسم الزبون أو ملاحظات التاجر،
   ثم يكتب الحالة في برنامج المكتبة. لا يغيّر أي شيء في مدن. */
(function(){
'use strict';

function kwProbe5(){
if(window.__mdP5){window.__mdP5.show();return}
var L=[],SK=/token|auth|pass|secret|session|cookie|jwt|key|bearer/i;
function cut(s,n){s=String(s||'');return s.length>n?s.slice(0,n)+'…['+s.length+']':s}
function red(s){try{var o=typeof s==='string'?JSON.parse(s):s;(function w(x){if(x&&typeof x==='object')for(var k in x){if(SK.test(k))x[k]='***';else w(x[k])}})(o);s=JSON.stringify(o)}catch(e){s=String(s||'')}return s.replace(/(\d{4})\d{5,}/g,'$1•••').replace(/(Bearer\s+)[\w.\-]+/gi,'$1***')}
function add(m,u,h,b,st,r){if(/\.(js|css|png|jpe?g|svg|woff2?|ico|gif|webp|ttf)(\?|$)/i.test(u))return;L.push({m:m,u:String(u).replace(/(token|auth|key)=([^&]+)/gi,'$1=***'),h:h,b:cut(red(b),400),s:st,r:cut(red(r),1800)});if(L.length>10)L.shift();upd()}
var of=window.fetch;window.fetch=function(i,o){o=o||{};var u=typeof i==='string'?i:(i&&i.url),m=o.method||(i&&i.method)||'GET',h=[];try{new Headers(o.headers||(i&&i.headers)||{}).forEach(function(v,k){h.push(k)})}catch(e){}
 return of.apply(this,arguments).then(function(res){try{res.clone().text().then(function(t){add(m,u,h.join(','),o.body,res.status,t)})}catch(e){}return res})};
var X=XMLHttpRequest.prototype,oo=X.open,os=X.send,oh=X.setRequestHeader;
X.open=function(m,u){this.__m=m;this.__u=u;this.__h=[];return oo.apply(this,arguments)};
X.setRequestHeader=function(k,v){(this.__h=this.__h||[]).push(k);return oh.apply(this,arguments)};
X.send=function(b){var x=this;x.addEventListener('loadend',function(){var t='';try{t=x.responseType===''||x.responseType==='text'?x.responseText:JSON.stringify(x.response)}catch(e){}add(x.__m,x.__u,(x.__h||[]).join(','),b,x.status,t)});return os.apply(this,arguments)};
function keys(st){var a=[];try{for(var i=0;i<st.length;i++)a.push(st.key(i))}catch(e){}return a.join(',')}
function net(){try{return performance.getEntriesByType('resource').filter(function(e){return /xmlhttprequest|fetch/.test(e.initiatorType)}).slice(-15).map(function(e){return e.initiatorType[0]+' '+e.name.replace(/(token|auth|key)=([^&]+)/gi,'$1=***')}).join('\n  ')}catch(e){return 'err'}}
var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:46vh;background:#0b1a33;color:#fff;border-radius:14px;padding:10px;font:13px/1.5 sans-serif;direction:rtl;display:flex;flex-direction:column;gap:6px';
d.innerHTML='<b style="color:#e7c87a">🔎 فحص مدن 5 — جاهز</b><span id="m5S">افتح الآن قائمة «الطلبات المسجلة» أو «الكل»، ثم اضغط «نسخ النتيجة».</span><textarea id="m5T" readonly style="flex:1;min-height:90px;direction:ltr;font:11px monospace;border-radius:8px;border:0;padding:6px"></textarea><div style="display:flex;gap:6px"><button id="m5C" style="flex:1;padding:10px;border:0;border-radius:10px;background:#e7c87a;color:#1b1405;font-weight:bold">نسخ النتيجة</button><button id="m5X" style="padding:10px 14px;border:0;border-radius:10px;background:#334;color:#fff">إخفاء</button></div>';
document.body.appendChild(d);var T=d.querySelector('#m5T');
function upd(){T.value='MODON-PROBE v5\nURL '+location.href.replace(/(token|auth|key)=([^&]+)/gi,'$1=***')+'\nLS '+keys(localStorage)+'\nSS '+keys(sessionStorage)+'\nCK '+document.cookie.split(';').map(function(c){return c.split('=')[0].trim()}).join(',')+'\nNET\n  '+net()+'\n\n'+L.map(function(x,i){return '#'+(i+1)+' '+x.m+' '+x.u+' -> '+x.s+'\nH: '+x.h+'\nB: '+x.b+'\nR: '+x.r}).join('\n\n');var s=d.querySelector('#m5S');if(L.length)s.textContent='تم تسجيل '+L.length+' — اضغط «نسخ النتيجة»'}
window.__mdP5={show:function(){d.style.display='flex'}};
d.querySelector('#m5X').onclick=function(){d.style.display='none'};
d.querySelector('#m5C').onclick=function(){upd();T.select();try{navigator.clipboard.writeText(T.value).then(function(){alert('تم النسخ ✅ — الصقه وأرسله')},function(){document.execCommand('copy');alert('تم النسخ ✅')})}catch(e){document.execCommand('copy');alert('تم النسخ ✅')}};
upd();
}
function kwProbe6(){
if(window.__mdP6){window.__mdP6.show();return}
var SKEY='kwP6log',SK=/token|csrf|auth|pass|secret|session|cookie|jwt|key|bearer/i;
function maskV(k,v){v=String(v==null?'':v);if(SK.test(k))return '***';if(/^\d{1,4}$/.test(v))return v;if(/^\d+$/.test(v))return 'NUM'+v.length;if(!v)return '';return 'TXT'+v.length}
function ser(b){try{if(!b)return '';if(typeof FormData!=='undefined'&&b instanceof FormData){var a=[];b.forEach(function(v,k){a.push(k+'='+(v instanceof File?'FILE':maskV(k,v)))});return 'FD{'+a.join('&')+'}'}
 if(typeof URLSearchParams!=='undefined'&&b instanceof URLSearchParams)b=b.toString();
 if(typeof b==='string'){var t=b.trim();if(t[0]==='{'||t[0]==='['){var o=JSON.parse(t);(function w(x){if(x&&typeof x==='object')for(var k in x){if(x[k]&&typeof x[k]==='object')w(x[k]);else x[k]=maskV(k,x[k])}})(o);return 'JSON'+JSON.stringify(o)}
  return 'URL{'+t.split('&').map(function(p){var i=p.indexOf('='),k=decodeURIComponent((i<0?p:p.slice(0,i)).replace(/\+/g,' '));var v=i<0?'':decodeURIComponent(p.slice(i+1).replace(/\+/g,' '));return k+'='+maskV(k,v)}).join('&')+'}'}
 return typeof b}catch(e){return 'ERR'}}
function rsp(t){t=String(t||'');try{var o=JSON.parse(t);(function w(x,d){if(x&&typeof x==='object'){if(Array.isArray(x)&&x.length>3)x.length=3;for(var k in x){if(x[k]&&typeof x[k]==='object')w(x[k],d+1);else if(typeof x[k]==='string'&&/\d{7,}/.test(x[k]))x[k]='NUM'}}})(o,0);t=JSON.stringify(o)}catch(e){t=t.replace(/\s+/g,' ')}return t.length>260?t.slice(0,260)+'…['+t.length+']':t}
function store(){try{sessionStorage.setItem(SKEY,JSON.stringify(L.slice(-25)))}catch(e){}}
var L=[];try{L=JSON.parse(sessionStorage.getItem(SKEY)||'[]')}catch(e){}
function add(m,u,b,st,r){u=String(u||'');if(/\.(js|css|png|jpe?g|svg|woff2?|ico|gif|webp|ttf)(\?|$)/i.test(u))return;L.push({t:new Date().toTimeString().slice(0,8),m:m,u:u.replace(/(token|auth|key)=([^&]+)/gi,'$1=***'),b:ser(b),s:st,r:rsp(r)});store();upd()}
var of=window.fetch;window.fetch=function(i,o){o=o||{};var u=typeof i==='string'?i:(i&&i.url),m=o.method||(i&&i.method)||'GET';return of.apply(this,arguments).then(function(res){try{res.clone().text().then(function(t){add(m,u,o.body,res.status,t)})}catch(e){}return res})};
var X=XMLHttpRequest.prototype,oo=X.open,os=X.send;
X.open=function(m,u){this.__m=m;this.__u=u;return oo.apply(this,arguments)};
X.send=function(b){var x=this;x.addEventListener('loadend',function(){var t='';try{t=x.responseType===''||x.responseType==='text'?x.responseText:JSON.stringify(x.response)}catch(e){}add(x.__m,x.__u,b,x.status,t)});return os.apply(this,arguments)};
document.addEventListener('submit',function(e){try{var f=e.target;add('FORM-'+(f.method||'get').toUpperCase(),f.action||location.href,new FormData(f),'nav','(page will navigate)')}catch(er){}},true);
function forms(){var out=[];document.querySelectorAll('form').forEach(function(f,i){out.push('FORM#'+i+' '+(f.method||'get')+' '+(f.getAttribute('action')||'')+' id='+(f.id||''))});
 document.querySelectorAll('input,select,textarea').forEach(function(el){if(el.type==='hidden'&&!el.name)return;if(el.closest&&(el.closest('#kwm')||/^m[56]/.test(el.id||'')))return;var n=el.name||el.id;if(!n)return;var line=' - '+el.tagName.toLowerCase()+(el.type?':'+el.type:'')+' name='+(el.name||'')+' id='+(el.id||'')+(el.required?' REQ':'');
  if(el.tagName==='SELECT'){var op=[].slice.call(el.options).map(function(o){return o.value+':'+o.text.trim()});line+=' ['+op.length+'] '+(op.length<=30?op.join(' | '):op.slice(0,6).join(' | ')+' …')}
  else if(el.placeholder)line+=' ph="'+el.placeholder+'"';
  var lb=el.id&&document.querySelector('label[for="'+el.id+'"]');if(!lb){var p=el.closest('.form-group,.mb-3,div');lb=p&&p.querySelector('label')}if(lb)line+=' label="'+lb.textContent.trim().slice(0,30)+'"';out.push(line)});return out.join('\n')}
var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:50vh;background:#0b1a33;color:#fff;border-radius:14px;padding:10px;font:13px/1.5 sans-serif;direction:rtl;display:flex;flex-direction:column;gap:6px;box-shadow:0 8px 30px rgba(0,0,0,.5)';
d.innerHTML='<b style="color:#e7c87a">🔬 فحص إضافة طلب (مدن 6)</b><span id="m6S">املأ الطلب كالعادة واضغط إضافة/حفظ. بعدها اضغط «نسخ النتيجة» (إذا تغيّرت الصفحة شغّل الإشارة مرة ثانية ثم انسخ).</span><textarea id="m6T" style="direction:ltr;height:22vh;font:11px monospace;border-radius:10px;padding:6px" readonly></textarea><div style="display:flex;gap:6px"><button id="m6C" style="flex:1;padding:10px;border:0;border-radius:10px;background:#e7c87a;font-weight:bold">نسخ النتيجة</button><button id="m6R" style="padding:10px;border:0;border-radius:10px;background:#24344f;color:#fff">مسح</button><button id="m6X" style="padding:10px;border:0;border-radius:10px;background:#24344f;color:#fff">إخفاء</button></div>';
document.body.appendChild(d);var T=d.querySelector('#m6T');
function upd(){T.value='MODON-PROBE v6\nURL '+location.href.replace(/(token|auth|key)=([^&]+)/gi,'$1=***')+'\n--- FIELDS ---\n'+forms()+'\n--- NET ('+L.length+') ---\n'+L.map(function(x){return x.t+' '+x.m+' '+x.s+' '+x.u+'\n   BODY '+x.b+'\n   RESP '+x.r}).join('\n')}
window.__mdP6={show:function(){d.style.display='flex';upd()}};
d.querySelector('#m6X').onclick=function(){d.style.display='none'};
d.querySelector('#m6R').onclick=function(){L=[];store();upd()};
d.querySelector('#m6C').onclick=function(){upd();T.select();try{navigator.clipboard.writeText(T.value).then(function(){alert('تم النسخ ✅ — الصقه وأرسله')},function(){document.execCommand('copy');alert('تم النسخ ✅')})}catch(e){document.execCommand('copy');alert('تم النسخ ✅')}};
upd();
}
var SENDMODE=/\/merchant\/create/i.test(location.pathname);
if(!SENDMODE&&(!/\/MerchantPanel/i.test(location.pathname)||/add|create|new|store/i.test(location.pathname))){kwProbe6();return}
if(window.__kwModon){window.__kwModon.show();return}
var VER='3.3';
var CFG={apiKey:"AIzaSyBJ-YT2-WmgvHm8MQ-tUgFoUFkhTyY9Ur8",authDomain:"mnsat-alkwther.firebaseapp.com",projectId:"mnsat-alkwther",storageBucket:"mnsat-alkwther.firebasestorage.app",messagingSenderId:"276288995799",appId:"1:276288995799:web:262f8a466f6c6409814b92"};
var FB='https://www.gstatic.com/firebasejs/9.23.0/';
var BASE=(function(){var i=document.querySelector('input[data-base-url]');var v=i&&i.value;if(v)return v.replace(/\/?$/,'/');return location.origin+'/MerchantPanel/'})();
var app,auth,db,running=false,stopReq=false;

/* ── واجهة ── */
var css='#kwm{position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:78vh;overflow:auto;background:#0b1a33;color:#fff;border-radius:18px;padding:14px;font:14px/1.6 Tahoma,sans-serif;direction:rtl;box-shadow:0 14px 40px rgba(0,0,0,.45)}'+
'#kwm *{box-sizing:border-box;font-family:inherit}#kwm h3{margin:0;font-size:16px;color:#e7c87a;flex:1}#kwm .hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}'+
'#kwm .x{background:#24344f;color:#fff;border:0;border-radius:10px;width:34px;height:34px;font-size:18px}'+
'#kwm input,#kwm select{width:100%;padding:11px;border-radius:12px;border:0;margin:4px 0 8px;font-size:15px;color:#0f172a;background:#fff}'+
'#kwm .b{width:100%;padding:12px;border:0;border-radius:12px;font-weight:bold;font-size:15px;margin-top:4px}'+
'#kwm .g{background:linear-gradient(180deg,#d8b260,#c39a3f);color:#1b1405}#kwm .s{background:#24344f;color:#fff}#kwm .r{background:#7f1d1d;color:#fff}'+
'#kwm .bar{height:10px;background:#24344f;border-radius:6px;overflow:hidden;margin:8px 0}#kwm .bar i{display:block;height:100%;width:0;background:#34d399;transition:width .2s}'+
'#kwm .grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}#kwm .m{background:#13284a;border-radius:12px;padding:8px 10px}#kwm .m b{display:block;font-size:18px}#kwm .m span{font-size:12px;color:#aebbd4}'+
'#kwm .lst{background:#13284a;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:13px;max-height:30vh;overflow:auto}#kwm .lst div{padding:4px 0;border-top:1px solid #24344f}#kwm .lst div:first-child{border:0}'+
'#kwm .mut{color:#aebbd4;font-size:12.5px}#kwm .err{color:#fca5a5}#kwm label{font-size:13px;color:#cbd5e1}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var box=document.createElement('div');box.id='kwm';document.body.appendChild(box);
window.__kwModon={show:function(){box.style.display='block'}};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function head(t){return '<div class="hd"><h3>'+t+'</h3><button class="x" id="kwX" aria-label="إغلاق">×</button></div>'}
function bindX(){var x=document.getElementById('kwX');if(x)x.onclick=function(){if(running&&!confirm('التحديث شغّال — إيقافه وإغلاق النافذة؟'))return;stopReq=true;box.style.display='none'}}
function view(h){box.innerHTML=h;bindX()}

/* ── تحميل Firebase ── */
function loadScript(u){return new Promise(function(res,rej){var s=document.createElement('script');s.src=u;s.onload=res;s.onerror=function(){rej(new Error('تعذر تحميل '+u.split('/').pop()))};document.head.appendChild(s)})}
function boot(){
  view(head(SENDMODE?'📤 إرسال الطلبات إلى مدن':'🚚 تحديث حالات مدن')+'<div class="mut">جارٍ الاتصال ببرنامج المكتبة…</div>');
  var p=window.firebase&&firebase.apps?Promise.resolve():loadScript(FB+'firebase-app-compat.js');
  p.then(function(){return firebase.auth?0:loadScript(FB+'firebase-auth-compat.js')}).then(function(){return firebase.firestore?0:loadScript(FB+'firebase-firestore-compat.js')}).then(function(){
    app=(firebase.apps||[]).filter(function(a){return a.name==='KwModon'})[0]||firebase.initializeApp(CFG,'KwModon');auth=app.auth();db=app.firestore();
    auth.onAuthStateChanged(function(u){if(running)return;if(u&&!u.isAnonymous&&/@kawthar-(staff|admin)\.app$/.test(u.email||''))(SENDMODE?sendHome:home)(u);else loginView()});
  }).catch(function(e){view(head('🚚 تحديث حالات مدن')+'<div class="err">'+esc(e.message)+'<br>تأكد من الإنترنت ثم شغّل الزر مرة ثانية.</div>')});
}
function loginView(err){
  view(head(SENDMODE?'📤 إرسال الطلبات إلى مدن':'🚚 تحديث حالات مدن')+'<div class="mut" style="margin-bottom:8px">ادخل بحساب برنامج إدارة المكتبة (مرة واحدة على هذا الهاتف).</div>'+
    '<label>اسم المستخدم في برنامج المكتبة</label><input id="kwU" autocomplete="off" dir="auto" placeholder="اتركه فارغاً لحساب المشرف">'+
    '<label>كلمة السر</label><input id="kwP" type="password" autocomplete="off">'+(err?'<div class="err">'+esc(err)+'</div>':'')+
    '<button class="b g" id="kwL">دخول</button>');
  document.getElementById('kwL').onclick=function(){var u=document.getElementById('kwU').value.trim(),p=document.getElementById('kwP').value;if(!p)return loginView('اكتب كلمة السر');
    this.disabled=true;this.textContent='جارٍ الدخول…';
    auth.signInWithEmailAndPassword(u?u+'@kawthar-staff.app':'owner@kawthar-admin.app',p).catch(function(e){loginView(/wrong|invalid|not-found/.test(e.code||'')?'اسم المستخدم أو كلمة السر غير صحيحة':(e.message||'تعذر الدخول'))})};
}
var LS='kwModonDays';
function home(u){
  var days=+(localStorage.getItem(LS)||10);
  view(head('🚚 تحديث حالات مدن')+
    '<div class="mut">الحساب: '+esc((u.email||'').split('@')[0].replace(/^owner$/,'المشرف'))+' · <a href="#" id="kwO" style="color:#e7c87a">خروج</a> · v'+VER+'</div>'+
    '<div style="margin-top:10px"><label>تحديث الطلبات التي أُدخلت خلال آخر</label><select id="kwD">'+[5,7,10,15,20,30].map(function(n){return '<option value="'+n+'"'+(n===days?' selected':'')+'>'+n+' أيام</option>'}).join('')+'</select></div>'+
    '<button class="b g" id="kwGo">ابدأ التحديث</button>'+
    '<div class="mut" style="margin-top:8px">يقرأ الحالات من مدن فقط ولا يغيّر أي شيء فيها. يكتب الحالة في برنامج المكتبة، ومنه تظهر في طلبات الكوثر وبرنامج الموظفين.</div>');
  document.getElementById('kwO').onclick=function(e){e.preventDefault();auth.signOut()};
  document.getElementById('kwGo').onclick=function(){var d=+document.getElementById('kwD').value;localStorage.setItem(LS,d);run(d)};
}

/* ── أدوات مدن ── */
function toModonPhone(p){var d=String(p||'').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).replace(/\D/g,'');if(!d)return '';if(d.indexOf('00964')===0)d=d.slice(5);else if(d.indexOf('964')===0)d=d.slice(3);if(d[0]==='0')d=d.slice(1);return d.length===10?'+964'+d:''}
function mget(url){return fetch(url,{credentials:'include'}).then(function(r){return r.text()}).then(function(t){var j;try{j=JSON.parse(t)}catch(e){throw new Error('رد غير متوقع من مدن')}if(j.status==='login-fail')throw new Error('LOGIN');return j})}
function searchPhone(ph,method){return mget(BASE+'order-search/get-order?search-method='+method+'&search-value='+encodeURIComponent(ph)).then(function(j){return j.status==='success'&&Array.isArray(j.data)?j.data:[]})}
function story(qr){return mget(BASE+'get-order-story?order-qr-id='+encodeURIComponent(qr)).then(function(j){var a=j.status==='success'&&Array.isArray(j.data)?j.data:[];if(!a.length)return null;
  a.sort(function(x,y){return String(x.log_created_at).localeCompare(String(y.log_created_at))});var l=a[a.length-1];
  return {qr:String(l.qr_id||qr),status:l.status||'',statusId:l.status_id||'',at:mdate(l.log_created_at),name:l.client_name||'',notes:''}})}
function mdate(s){var m=/(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)(?::(\d\d))?/.exec(String(s||''));return m?new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0)).getTime():0}
function hasCode(txt,code){var n=parseInt(code,10);if(!n)return false;var g=String(txt||'').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).match(/(^|\D)(\d{3,7})(?=\D|$)/g)||[];
  return g.some(function(x){return parseInt(x.replace(/\D/g,''),10)===n})}
/* طلب مدن يحمل رقم طلب آخر من أرقامنا (مثل 00009) → لا يُطابق بالهاتف مع طلب رقمه مختلف */
function otherCode(txt,code){var g=String(txt||'').match(/(^|\D)0\d{4}(?=\D|$)/g)||[];return g.some(function(x){return parseInt(x.replace(/\D/g,''),10)!==parseInt(code,10)})}
/* درجة التشابه بالعنوان + المبلغ + نوع الطلب (عندما لا يوجد رقمنا في الاسم أو الملاحظات) */
function nrm(t){return String(t||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\u0600-\u06FFA-Za-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function words(t){return nrm(t).split(' ').filter(function(w){return w.length>2&&!/^(ال|بكج|كامل|الاول|الثاني|الثالث|الرابع|الخامس|السادس|ابتدائي|الابتدائي|متوسط|المتوسط|اعدادي|دفتر|كراسه|كراسات)$/.test(w)})}
function score(o,r){var sc=0,why=[];var mp=+String(r.price||'').replace(/\D/g,'')||0;
  if(mp&&o.amt&&mp===o.amt){sc+=3;why.push('المبلغ')}
  var addr=nrm([r.city_name,r.region_name,r.location].join(' '));
  if(o.prov&&addr.indexOf(nrm(o.prov))>=0){sc+=1;why.push('المحافظة')}
  if(o.dist&&nrm(o.dist).length>2&&addr.indexOf(nrm(o.dist))>=0){sc+=2;why.push('المنطقة')}
  var a=words(o.items),b=nrm(r.type_name);var hit=a.filter(function(w){return b.indexOf(w)>=0}).length;
  if(hit>=2||(hit>=1&&a.length<=2)){sc+=2;why.push('النوع')}
  return {sc:sc,why:why}}
/* تصنيف نص حالة مدن */
function classify(t){t=String(t||'');
  if(/تسليم|سُلّم|سلم الطلب|واصل/.test(t))return 'delivered';
  if(/الغاء|إلغاء|ملغي|مخازن|مستودع|راجع|رواجع|ارجاع|إرجاع|ترجيع|مرتجع/.test(t))return 'returned';
  if(/تأجيل|تاجيل|مؤجل/.test(t))return 'postponed';
  if(/مفصول|لا يرد|مغلق|رفض|خطأ|خاطئ|غير صحيح|مشكلة|لا يجيب/.test(t))return 'problem';
  return 'transit'}
var LBL={delivered:'✅ تم التسليم',returned:'↩️ راجع',postponed:'⏸️ مؤجل',problem:'⚠️ مشكلة',transit:'🚚 في التوصيل'};

/* ── قراءة الطلبات من برنامج المكتبة ── */
function loadOrders(days){var since=Date.now()-days*864e5,L=[];
  var a=db.collection('orders').where('status','in',['processing','delivering']).get().then(function(sn){sn.docs.forEach(function(d){var x=d.data();if(!/^\d{5}$/.test(x.pressCode||''))return;if(x.fulfillment==='teacher')return;if(x.statusManual||(x.deliveryCo&&x.deliveryCo!=='modon')||x.modonGone)return;
    var t=+x.processingAt||+x.createdAt||0;if(t&&t<since&&!x.modonId)return;L.push({col:'orders',id:d.id,x:x,code:x.pressCode,phone:x.phone||x.studentPhone,alt:x.altPhone,alt2:x.studentPhone,name:x.studentName,t:t,amt:+(x.customerPrice||x.totalPrice)||0,prov:x.province,dist:x.district,lm:x.landmark,items:(x.items||[]).map(function(i){return i.title||''}).join(' ')})})});
  var b=db.collection('pressOrders').where('processingAt','>',since).get().then(function(sn){sn.docs.forEach(function(d){var x=d.data();if(x.status==='cancelled'||x.returned)return;if(x.libStatus==='completed'||x.libStatus==='cancelled')return;if(x.statusManual||(x.deliveryCo&&x.deliveryCo!=='modon')||x.modonGone)return;
    if(!/^\d{5}$/.test(x.pressCode||''))return;L.push({col:'pressOrders',id:d.id,x:x,code:x.pressCode,phone:x.studentPhone,alt:x.altPhone,name:x.studentName,t:+x.processingAt||0,amt:+x.totalPrice||0,prov:x.province,dist:x.district,lm:x.landmark||x.address,items:(x.items||[]).join(' ')})})});
  return Promise.all([a,b]).then(function(){return L})}

/* ── مطابقة طلب واحد ── */
function resolve(o){
  var NR=(o.x.receipts||[]).length;
  if(o.x.modonId&&NR<2&&String(o.x.modonId).indexOf(',')<0){var mid=String(o.x.modonId),ph=toModonPhone(o.phone);
    return Promise.all([story(mid),ph?searchPhone(ph,2).catch(function(){return null}):Promise.resolve(null)]).then(function(a){var s=a[0],rows=a[1];
      if(s&&GONE.test(String(s.status||'')))return {gone:true};
      /* البحث بالهاتف نجح ورجع طلبات، لكن رقم مدن المحفوظ غير موجود بينها ← الطلب مُسح من مدن */
      if(rows&&rows.length&&!rows.some(function(r){return String(r.qr_id)===mid}))return {gone:true};
      return s?{m:s,how:'id'}:{none:true}})}
  var PT=o.x.modonSentParts||{},pids=[];for(var pk=1;pk<=NR;pk++)if(typeof PT[pk]==='string'||typeof PT[pk]==='number')pids.push(String(PT[pk]));
  if(NR>1&&pids.length===NR)return Promise.all(pids.map(story)).then(function(ss){ss=ss.filter(Boolean);if(!ss.length)return {none:true};
    var st=ss.map(function(x){return classify(x.status)}),dl=st.filter(function(x){return x==='delivered'}).length,rt=st.filter(function(x){return x==='returned'}).length;
    var fs=dl>=NR?'delivered':rt?'problem':'transit',txt=dl>=NR?'تم التسليم — كل الوصولات ('+NR+')':rt?'وصل راجع ('+rt+' من '+NR+') — راجعه':'في التوصيل — واصل '+dl+' من '+NR;
    return {m:{qr:pids.join(','),status:txt,forceState:fs,statusId:'',at:Math.max.apply(null,ss.map(function(x){return x.at||0})),name:ss[0].name||'',notes:''},how:'id×'+NR}});
  var phones=[toModonPhone(o.phone),toModonPhone(o.alt),toModonPhone(o.alt2)].filter(function(v,i,a){return v&&a.indexOf(v)===i});
  if(!phones.length)return Promise.resolve({none:true,why:'لا يوجد رقم هاتف'});
  var found=[];
  function tryP(i){if(i>=phones.length)return Promise.resolve();return searchPhone(phones[i],2).then(function(r){found=found.concat(r);return r.length?0:searchPhone(phones[i],3).then(function(r3){found=found.concat(r3)})}).then(function(){return found.length?0:tryP(i+1)})}
  return tryP(0).then(function(){
    var uniq={};found.forEach(function(r){uniq[r.qr_id]=r});var all=Object.keys(uniq).map(function(k){return uniq[k]});
    if(!all.length)return {none:true,why:'بحثت بالأرقام: '+phones.map(function(p){return '0'+p.slice(4)}).join('، ')};
    var byCode=all.filter(function(r){return hasCode(r.client_name,o.code)||hasCode(r.merchant_notes,o.code)});
    if(NR>1&&byCode.length){var st=byCode.map(function(r){return classify(r.statusName)}),dl=st.filter(function(x){return x==='delivered'}).length,rt=st.filter(function(x){return x==='returned'}).length;
      var fs=dl>=NR?'delivered':rt?'problem':'transit',txt=dl>=NR?'تم التسليم — كل الوصولات ('+NR+')':rt?'وصل راجع ('+rt+' من '+NR+') — راجعه':'في التوصيل — واصل '+dl+' من '+NR+(byCode.length<NR?' (وجدت '+byCode.length+' وصولات في مدن)':'');
      return {m:{qr:byCode.map(function(r){return String(r.qr_id)}).join(','),status:txt,forceState:fs,statusId:'',at:Math.max.apply(null,byCode.map(function(r){return mdate(r.updated_at)||mdate(r.created_at)})),name:byCode[0].client_name||'',notes:''},how:'code×'+byCode.length}}
    var pick=null,how='';
    if(byCode.length===1){pick=byCode[0];how='code'}
    else if(byCode.length>1){byCode.sort(function(a,b){return mdate(b.created_at)-mdate(a.created_at)});pick=byCode[0];how='code'}
    else{var recent=all.filter(function(r){var c=mdate(r.created_at);return (!o.t||!c||c>=o.t-2*864e5)&&!otherCode(r.client_name+' '+r.merchant_notes,o.code)});
      if(recent.length>1){var sc=recent.map(function(r){return {r:r,s:score(o,r)}}).sort(function(a,b){return b.s.sc-a.s.sc});
        if(sc[0].s.sc>=4&&sc[0].s.sc>sc[1].s.sc){pick=sc[0].r;how='match:'+sc[0].s.why.join('+')}}
      if(pick){}
      else if(recent.length===1){pick=recent[0];var s1=score(o,pick);how=s1.why.length?'phone:'+s1.why.join('+'):'phone'}
      else if(!recent.length){var oc=[];all.forEach(function(r){(String(r.client_name+' '+r.merchant_notes).match(/(^|\D)0\d{4}(?=\D|$)/g)||[]).forEach(function(x){oc.push(x.replace(/\D/g,''))})});
        return {none:true,why:oc.length?'الهاتف موجود في مدن لكن على طلب رقمه '+oc.join('، '):'الهاتف موجود في مدن على طلب قديم فقط'}}
      else return {multi:all.length}}
    return {m:{qr:String(pick.qr_id),status:pick.statusName||'',statusId:'',at:mdate(pick.updated_at)||mdate(pick.created_at),name:pick.client_name||'',notes:pick.merchant_notes||''},how:how}})}

/* ── الكتابة في برنامج المكتبة ── */
var FV=function(){return firebase.firestore.FieldValue.delete()};
function writeBack(o,m){var state=m.forceState||classify(m.status),x=o.x,now=Date.now();
  if(x.modonId===m.qr&&x.modonStatus===m.status&&x.modonState===state)return Promise.resolve('same');
  var p={modonId:m.qr,modonStatus:m.status,modonState:state,modonAt:m.at||now,modonSyncAt:now};
  if(o.col==='orders'){
    p.updatedAt=firebase.firestore.FieldValue.serverTimestamp();
    var hasBooklet=(x.items||[]).some(function(it){return !/^(pkg_|subj_|nb_|wb_)/.test(String(it.bookId||''))});
    if(state==='delivered'){if(!hasBooklet){p.status='completed';p.completedAt=now;p.completedBy='مدن'}else if(x.status==='processing'){p.status='delivering';p.deliveringAt=now}}
    else if(state==='returned'){p.status='cancelled';p.cancelledAt=now;p.cancelledBy='مدن';p.cancelReason='مدن: '+m.status}
    else if(x.status==='processing'){p.status='delivering';p.deliveringAt=now}
    if(state==='problem'){p.hasProblem=true;p.problemText='مدن: '+m.status}else if(x.hasProblem&&/^مدن:/.test(x.problemText||'')){p.hasProblem=false;p.problemText=FV()}
  }else{
    if(state==='delivered'){p.libStatus='completed';p.libAt=now;p.libBy='مدن';p.postponedTo=FV()}
    else if(state==='returned'){p.libStatus='cancelled';p.libAt=now;p.libBy='مدن';p.postponedTo=FV()}
    else if(state==='postponed'){p.libStatus='postponed';p.libAt=now;p.libBy='مدن'}
    else if(x.libStatus==='postponed'&&x.libBy==='مدن'){p.libStatus=FV();p.libAt=now;p.libBy='مدن'}
    if(state==='problem'){p.libProblem='مدن: '+m.status;p.libProblemAt=now;p.libProblemBy='مدن'}else if(/^مدن:/.test(x.libProblem||'')){p.libProblem=FV();p.libProblemAt=FV();p.libProblemBy=FV()}
  }
  return db.collection(o.col).doc(o.id).update(p).then(function(){return state})}

/* ── التشغيل ── */
function run(days){running=true;stopReq=false;
  var R={total:0,done:0,changed:0,same:0,none:[],gone:[],multi:[],err:[],by:{delivered:0,returned:0,postponed:0,problem:0,transit:0},list:[]};
  function paint(fin){var pc=R.total?Math.round(R.done/R.total*100):0;
    view(head((fin?'🚚 انتهى التحديث':'🚚 جارٍ التحديث…')+' <small style="font-size:11px;color:#8ea0c2">v'+VER+'</small>')+
      '<div class="mut">'+(fin?'تمت مراجعة ':'')+R.done+' / '+R.total+' طلب</div><div class="bar"><i style="width:'+pc+'%"></i></div>'+
      '<div class="grid"><div class="m"><b>'+R.changed+'</b><span>تحدّث الآن</span></div><div class="m"><b>'+R.same+'</b><span>بدون تغيير</span></div>'+
      '<div class="m"><b>'+R.by.delivered+'</b><span>✅ تم التسليم</span></div><div class="m"><b>'+R.by.returned+'</b><span>↩️ راجع</span></div>'+
      '<div class="m"><b>'+R.by.postponed+'</b><span>⏸️ مؤجل</span></div><div class="m"><b>'+R.by.problem+'</b><span>⚠️ مشكلة</span></div></div>'+
      (R.list.length?'<div class="lst"><b>ما تغيّر</b>'+R.list.slice(-60).reverse().map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
      (R.multi.length?'<div class="lst"><b>يحتاج مطابقة ('+R.multi.length+')</b> <span class="mut">— للرقم أكثر من طلب في مدن ولا يوجد رقمنا في الاسم أو الملاحظات</span>'+R.multi.map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
      (R.gone.length?'<div class="lst err"><b>⚠️ مُسح من مدن — حدّثه يدوياً ('+R.gone.length+')</b> <span class="mut">— لن يُحدَّث من مدن بعد الآن. غيّر حالته من «🚚 تحديث الحالة يدوياً» في الإدارة</span>'+R.gone.map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
      (R.none.length?'<div class="lst"><b>لم يُعثر عليه في مدن ('+R.none.length+')</b>'+R.none.map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
      (R.err.length?'<div class="lst err"><b>أخطاء ('+R.err.length+')</b>'+R.err.slice(0,20).map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
      (fin?'<button class="b g" id="kwAgain">رجوع</button>':'<button class="b r" id="kwStop">إيقاف</button>'));
    var s=document.getElementById('kwStop');if(s)s.onclick=function(){stopReq=true;this.textContent='جارٍ الإيقاف…'};
    var a=document.getElementById('kwAgain');if(a)a.onclick=function(){home(auth.currentUser)}}
  view(head('🚚 جارٍ التحديث…')+'<div class="mut">جارٍ قراءة الطلبات من برنامج المكتبة…</div>');
  loadOrders(days).then(function(L){R.total=L.length;paint();var i=0,loginFail=false;
    function next(){if(stopReq||loginFail||i>=L.length)return Promise.resolve();var o=L[i++];
      var tag='<b>'+esc(o.code)+'</b> '+esc(o.name||'');
      return resolve(o).then(function(r){
        if(r.gone){var FVd=firebase.firestore.FieldValue.delete(),gp={modonGone:true,modonGoneAt:Date.now(),modonStatus:'مُسح من مدن — حدّثه يدوياً',modonState:FVd,modonId:FVd};if(o.col==='orders')gp.updatedAt=firebase.firestore.FieldValue.serverTimestamp();
          return db.collection(o.col).doc(o.id).update(gp).then(function(){R.gone.push(tag)})}
        if(r.none){R.none.push(tag+(r.why?' — '+esc(r.why):''));return}
        if(r.multi){R.multi.push(tag+' — '+r.multi+' طلبات للرقم');return}
        return writeBack(o,r.m).then(function(s){if(s==='same'){R.same++;R.by[classify(r.m.status)]++;return}R.changed++;R.by[s]++;R.list.push(tag+' → '+LBL[s]+' <span class="mut">('+esc(r.m.status)+(r.how&&r.how.indexOf('match:')===0?' · طوبق بـ '+r.how.slice(6).split('+').join(' و'):r.how&&r.how.indexOf('phone')===0?' · طوبق بالهاتف'+(r.how.length>6?' و'+r.how.slice(6).split('+').join(' و'):''):'')+')</span>')})})
      .catch(function(e){if(e.message==='LOGIN'){loginFail=true;alert('انتهت جلسة مدن — سجّل دخولك في مدن ثم شغّل الزر مرة ثانية');return}R.err.push(tag+' — '+esc(e.code==='permission-denied'?'لا توجد صلاحية في برنامج المكتبة':e.message))})
      .then(function(){R.done++;if(R.done%3===0||R.done===R.total)paint()}).then(next)}
    return Promise.all([next(),next(),next()])}).then(function(){running=false;paint(true)}).catch(function(e){running=false;view(head('🚚 تحديث حالات مدن')+'<div class="err">'+esc(e.code==='permission-denied'?'لا توجد صلاحية لقراءة الطلبات — ادخل بحساب موظف المكتبة':e.message)+'</div><button class="b s" id="kwB">رجوع</button>');document.getElementById('kwB').onclick=function(){home(auth.currentUser)}})}

/* ═════════ 📤 إرسال الطلبات إلى مدن (صفحة إضافة طلب) ═════════ */
var CITY_ALIAS={'بغداد':1,'كربلاء':2,'الانبار':3,'الرمادي':3,'بابل':4,'الحله':4,'البصره':5,'دهوك':6,'ديالى':7,'ديالي':7,'بعقوبه':7,'اربيل':8,'كركوك':9,'ميسان':10,'العماره':10,'المثنى':11,'المثني':11,'السماوه':11,'النجف':12,'نينوى':13,'نينوي':13,'الموصل':13,'الديوانيه':14,'القادسيه':14,'صلاح الدين':15,'تكريت':15,'السليمانيه':16,'حلبجه':16,'ذي قار':17,'الناصريه':17,'واسط':18,'الكوت':18};
function n2(t){return nrm(t).replace(/^ال/,'').replace(/ ال/g,' ')}
function cityId(prov){var p=nrm(prov);if(!p)return 0;if(CITY_ALIAS[p])return CITY_ALIAS[p];for(var k in CITY_ALIAS){if(p.indexOf(k)>=0||k.indexOf(p)>=0)return CITY_ALIAS[k]}return 0}
function cityName(id){var s=document.getElementById('city');if(s)for(var i=0;i<s.options.length;i++)if(+s.options[i].value===+id)return s.options[i].text.trim();return String(id)}
var REG={};
function parseRegions(t){var out=[];try{var j=JSON.parse(t);var a=Array.isArray(j)?j:(j.data||j.regions||j.result||[]);if(!Array.isArray(a)&&typeof a==='object')a=Object.keys(a).map(function(k){return {id:k,name:a[k]}});
  a.forEach(function(it){if(Array.isArray(it))out.push([String(it[0]),String(it[1])]);else{var id=it.id!=null?it.id:(it.region_id!=null?it.region_id:it.value),nm=it.name||it.region_name||it.text||it.title||it.label;if(id!=null&&nm)out.push([String(id),String(nm).trim()])}})}
  catch(e){var re=/<option[^>]*value=["']?([^"' >]+)["']?[^>]*>([^<]*)<\/option>/gi,m;while((m=re.exec(t)))if(m[1])out.push([m[1],m[2].trim()])}
  return out}
function regions(cid){if(REG[cid])return Promise.resolve(REG[cid]);
  return fetch(location.origin+'/merchant/api_region_for_web?city_id='+cid,{credentials:'include'}).then(function(r){return r.text()}).then(function(t){REG[cid]=parseRegions(t);return REG[cid]})}
var RMAP_K='kwMdReg',RDEF_K='kwMdDef';
function rget(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return {}}}
function rset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function matchRegion(cid,o,list){
  if(o.mreg&&list.some(function(r){return r[0]===String(o.mreg)}))return {id:String(o.mreg),how:'saved'};
  var key=cid+'|'+nrm(o.dist),mp=rget(RMAP_K);if(mp[key]&&list.some(function(r){return r[0]===mp[key]}))return {id:mp[key],how:'learned'};
  var d=n2(o.dist),best=null,bl=0;
  if(d.length>=2)list.forEach(function(r){var rn=n2(r[1]);if(!rn)return;if(rn===d){if(99>bl){best=r[0];bl=99}}else if(rn.length>=3&&(d.indexOf(rn)>=0||rn.indexOf(d)>=0)&&rn.length>bl){best=r[0];bl=rn.length}});
  if(best)return {id:best,how:bl===99?'exact':'name'};
  var a=n2((o.lm||'')+' '+(o.addr||''));if(a.length>=3)list.forEach(function(r){var rn=n2(r[1]);if(rn.length>=4&&a.indexOf(rn)>=0&&rn.length>bl){best=r[0];bl=rn.length}});
  if(best)return {id:best,how:'addr'};
  var df=rget(RDEF_K)[cid];if(df&&list.some(function(r){return r[0]===df}))return {id:df,how:'default'};
  return {id:'',how:'none'}}
function to07(p){var t=toModonPhone(p);return t?'0'+t.slice(4):''}

/* الطلبات المنتظرة: ضغط الموظف «تم الإدخال + إرسال لمدن» */
/* ── وصل مدن: نوع البضاعة = المواد والعدد (80 حرفاً كحد أقصى) ── */
function dg(t){return String(t||'').replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)})}
function cleanT(t){return String(t||'').replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F]/gu,'').replace(/بكج كامل/g,'بكج').replace(/\s*[—–-]\s*/g,' ').replace(/[()]/g,' ').replace(/\s+/g,' ').trim()}
function itsPress(a){return (a||[]).map(function(l){l=dg(l);var r=/^(.*?):\s*\d+\s*وصل/.exec(l);if(r)return {n:cleanT(r[1]),q:1,rc:1};var m=/^(.*?)\s*[×x]\s*([\d,]+)\s*$/.exec(l);return m?{n:cleanT(m[1]),q:+m[2].replace(/,/g,'')||1}:{n:cleanT(l),q:1}}).filter(function(x){return x.n})}
function itsLib(a){return (a||[]).map(function(i){return {n:cleanT(i.title||i.name||''),q:+i.qty||1}}).filter(function(x){return x.n})}
var ORD_F=[[/الأولى|الاولى|الأول|الاول/g,'أول'],[/الثانية|الثاني/g,'ثاني'],[/الثالثة|الثالث/g,'ثالث'],[/الرابعة|الرابع/g,'رابع'],[/الخامسة|الخامس/g,'خامس'],[/السادسة|السادس/g,'سادس']];
var ORD_S=[[/\bأول\b|أول/g,'اول'],[/ثاني/g,'ثان'],[/ثالث/g,'ثال'],[/رابع/g,'راب'],[/خامس/g,'خام'],[/سادس/g,'ساد'],[/الابتدائي|ابتدائي/g,'ابت'],[/المتوسط|متوسط/g,'مت'],[/الإعدادي|الاعدادي|إعدادي|اعدادي/g,'اع'],[/العلمي|علمي/g,'علم'],[/الأدبي|الادبي|أدبي|ادبي/g,'ادب'],[/(\d+)\s*صفحة/g,'$1ص']];
function rep(t,R2){R2.forEach(function(r){t=t.replace(r[0],r[1])});return t.replace(/\s+/g,' ').trim()}
function typeOf(o){var its=o.its||[];if(!its.length)return 'كتب وقرطاسية';
  if(its.some(function(x){return x.rc}))return (its[0].n+(o.pn?' وصل '+o.pk+'/'+o.pn:'')).slice(0,80);
  var full=its.map(function(x){return rep(x.n,ORD_F)+' عدد '+x.q}).join(' - ');if(full.length<=80)return full;
  var sh=its.map(function(x){return rep(rep(x.n,ORD_F),ORD_S)+(x.q>1?' ×'+x.q:'')}),out='',k=0;
  for(;k<sh.length;k++){var nx=(out?out+' - ':'')+sh[k],rest=sh.length-k-1,tail=rest?' +'+rest+' أخرى':'';if(nx.length+tail.length>80&&out)break;out=nx}
  if(k<sh.length)out+=' +'+(sh.length-k)+' أخرى';return out.slice(0,80)}
/* الكمية = عدد الوصولات (وصل واحد = 1، وصلان = 2 في كل وصل، …) */
function qtyOf(o){return Math.max(1,+o.pn||1)}
function loadQueue(){var L=[],seen={};
  var a=db.collection('pressOrders').where('modonQueue','==',true).get().then(function(sn){sn.docs.forEach(function(d){var x=d.data();if(x.modonSentAt||x.modonId)return;if(x.status==='cancelled'||x.returned)return;
    seen[x.pressCode||d.id]=1;L.push({col:'pressOrders',id:d.id,x:x,code:x.pressCode||'',name:x.studentName,phone:x.studentPhone,alt:x.altPhone,prov:x.province,dist:x.district,lm:x.landmark,addr:x.address,amt:+x.totalPrice||0,its:itsPress(x.items),notes:x.notes||'',mcity:x.modonCityId,mreg:x.modonRegionId,rcp:(x.receipts||[]).length>1?x.receipts:null,parts:x.modonSentParts||{}})})});
  var b=db.collection('orders').where('modonQueue','==',true).get().then(function(sn){sn.docs.forEach(function(d){var x=d.data();if(x.modonSentAt||x.modonId)return;if(x.status==='cancelled')return;
    L.push({col:'orders',id:d.id,x:x,code:x.pressCode||'',name:x.studentName,phone:x.phone||x.studentPhone,alt:x.altPhone||(x.phone&&x.studentPhone&&x.phone!==x.studentPhone?x.studentPhone:''),prov:x.province,dist:x.district,lm:x.landmark,addr:x.address,amt:+(x.customerPrice||x.totalPrice)||0,its:itsLib(x.items),notes:x.notes||'',mcity:x.modonCityId,mreg:x.modonRegionId,rcp:(x.receipts||[]).length>1?x.receipts:null,parts:x.modonSentParts||{}})})});
  return Promise.all([a,b]).then(function(){return L.filter(function(o){return o.col==='orders'||!seen[o.code]||true})})}

/* حفظ المحافظات والمناطق في قاعدة المكتبة ← تظهر في برنامج الموظفين بنفس أسماء مدن */
function syncGeo(btn){var s=document.getElementById('city');if(!s)return alert('افتح صفحة إضافة طلب في مدن');
  var cities=[].slice.call(s.options).filter(function(o){return +o.value}).map(function(o){return [o.value,o.text.trim()]});
  btn.disabled=true;var i=0,rg={};
  function nx(){if(i>=cities.length)return Promise.resolve();var c=cities[i++];btn.textContent='⏳ '+c[1]+' ('+i+'/'+cities.length+')';return regions(c[0]).then(function(l){rg[c[0]]=l}).then(nx)}
  nx().then(function(){var tot=Object.keys(rg).reduce(function(s,k){return s+rg[k].length},0);if(!tot)throw new Error('لم تُقرأ المناطق من مدن');
    return db.collection('settings').doc('modonGeo').set({cities:cities.map(function(c){return {id:c[0],name:c[1]}}),regions:JSON.stringify(rg),at:Date.now(),by:(auth.currentUser.email||'').split('@')[0]}).then(function(){btn.textContent='✅ حُفظت '+cities.length+' محافظة و '+tot+' منطقة'})})
  .catch(function(e){btn.disabled=false;btn.textContent='🗺️ تحديث المحافظات والمناطق';alert('تعذّر: '+(e.message||e))})}

function sendHome(u){
  view(head('📤 إرسال الطلبات إلى مدن')+'<div class="mut">الحساب: '+esc((u.email||'').split('@')[0].replace(/^owner$/,'المشرف'))+' · <a href="#" id="kwO" style="color:#e7c87a">خروج</a> · v'+VER+'</div>'+
    '<button class="b g" id="kwQ">📋 عرض الطلبات المنتظرة</button>'+
    '<button class="b s" id="kwGeo">🗺️ تحديث المحافظات والمناطق (برنامج الموظفين)</button>'+
    '<div class="mut" style="margin-top:8px">الطلبات المنتظرة = التي ضغط الموظف عليها «تم الإدخال + إرسال لمدن». تراجعها هنا ثم ترسلها، ويُكتب اسم الزبون مع رقم الطلب حتى تتطابق الحالات تلقائياً.</div>');
  document.getElementById('kwO').onclick=function(e){e.preventDefault();auth.signOut()};
  document.getElementById('kwGeo').onclick=function(){syncGeo(this)};
  document.getElementById('kwQ').onclick=function(){this.disabled=true;this.textContent='⏳ جارٍ التحميل…';loadQueue().then(review).catch(function(e){view(head('📤 إرسال الطلبات إلى مدن')+'<div class="err">'+esc(e.code==='permission-denied'?'لا توجد صلاحية — اضغط «تجهيز الحماية» في الإدارة':(e.message||e))+'</div>')})};
}
var Q=[];
function review(L){Q=L;
  if(!L.length){view(head('📤 إرسال الطلبات إلى مدن')+'<div class="mut">لا توجد طلبات منتظرة ✅</div><button class="b s" id="kwBk">رجوع</button>');document.getElementById('kwBk').onclick=function(){sendHome(auth.currentUser)};return}
  var cids={};L.forEach(function(o){o.cid=+o.mcity||cityId(o.prov);if(o.cid)cids[o.cid]=1});
  view(head('📤 إرسال الطلبات إلى مدن')+'<div class="mut">⏳ جارٍ تحميل المناطق…</div>');
  Promise.all(Object.keys(cids).map(function(c){return regions(c)})).then(function(){
    L.forEach(function(o){var m=o.cid?matchRegion(o.cid,o,REG[o.cid]||[]):{id:'',how:'none'};o.rid=m.id;o.how=m.how;o.on=!!(o.cid&&o.rid)&&/^(saved|learned|exact)$/.test(m.how)});
    paintReview()}).catch(function(e){view(head('📤 إرسال الطلبات إلى مدن')+'<div class="err">تعذّر قراءة المناطق من مدن: '+esc(e.message||e)+'</div>')})}
/* بحث احترافي في مناطق مدن: يتجاهل «ال» والهمزات والتاء المربوطة، ويقبل خطأ حرف واحد */
function mdW(t){return String(t||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064Aa-z0-9]+/gi,' ').trim().toLowerCase()
  .split(' ').filter(Boolean).map(function(w){return w.length>3&&w.indexOf('ال')===0?w.slice(2):(w.length>4&&w.indexOf('وال')===0?w.slice(3):w)})}
function mdL1(a,b){if(Math.abs(a.length-b.length)>1)return false;var i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
function mdFind(cid,q){var L=(REG[cid]||[]),qw=mdW(q);if(!qw.length)return [];var qj=qw.join(' '),out=[];
  L.forEach(function(r){var rw=mdW(r[1]),rj=rw.join(' '),sc=0,ok=true;qw.forEach(function(w){if(!ok)return;var b=0;rw.forEach(function(x){if(x===w)b=Math.max(b,6);else if(x.indexOf(w)===0)b=Math.max(b,4);else if(x.indexOf(w)>=0)b=Math.max(b,2);else if(w.length>=4&&(mdL1(x,w)||mdL1(x.slice(0,w.length),w)))b=Math.max(b,1)});
    if(!b&&rj.replace(/ /g,'').indexOf(w)>=0)b=1;if(!b)ok=false;sc+=b});if(!ok)return;if(rj===qj)sc+=100;else if(rj.indexOf(qj)===0)sc+=30;out.push({id:String(r[0]),name:r[1],sc:sc})});
  return out.sort(function(a,b){return b.sc-a.sc||a.name.length-b.name.length}).slice(0,25)}
function paintReview(){
  var bad=Q.filter(function(o){return !o.cid||!o.rid||!/^(saved|learned|exact)$/.test(o.how)}).length;
  var h=head('📤 إرسال الطلبات إلى مدن')+'<div class="mut">'+Q.length+' طلب منتظر'+(bad?' · <b style="color:#fca5a5">⚠️ '+bad+' تحتاج اختيار المنطقة</b>':'')+'</div><div class="lst" style="max-height:44vh">'+
  Q.map(function(o,i){var ws=!/^(saved|learned|exact)$/.test(o.how)||!o.cid;
    return '<div style="padding:8px 0"><label style="display:flex;gap:6px;align-items:center;color:#fff;font-size:14px"><input type="checkbox" data-i="'+i+'" class="kwC" style="width:auto;margin:0" '+(o.on?'checked':'')+'> <b>'+esc(o.code)+'</b> '+esc(o.name)+' · '+esc(to07(o.phone))+' · '+(o.amt||0).toLocaleString('en')+'</label>'+
      '<div class="mut">'+esc([o.prov,o.dist,o.lm].filter(Boolean).join(' — '))+'</div>'+(o.x&&o.x.modonFail?'<div class="err" style="margin:4px 0">⚠️ لم يُرفع سابقاً: '+esc(o.x.modonFailWhy||'')+'</div>':'')+
      '<div class="mut">'+(o.rcp?'🧾 '+o.rcp.length+' وصولات: '+o.rcp.map(function(a){return (+a).toLocaleString('en')}).join(' + ')+(o.rcp.reduce(function(a,b){return a+(+b)},0)!==o.amt?' <b style="color:#fca5a5">⚠️ المجموع لا يساوي '+(o.amt||0).toLocaleString('en')+'</b>':''):'🧾 وصل واحد')+' · <a href="#" class="kwSp" data-i="'+i+'" style="color:#e7c87a">✂️ تقسيم</a></div>'+
      (o.cid?'<div style="display:flex;gap:6px;align-items:center"><span style="white-space:nowrap">'+esc(cityName(o.cid))+'</span><select data-r="'+i+'" class="kwR" style="margin:4px 0;'+(ws?'outline:3px solid #f59e0b':'')+'"><option value="">— اختر المنطقة —</option>'+(REG[o.cid]||[]).map(function(r){return '<option value="'+esc(r[0])+'"'+(r[0]===o.rid?' selected':'')+'>'+esc(r[1])+'</option>'}).join('')+'</select></div>'+'<input class="kwRS" data-i="'+i+'" placeholder="🔎 ابحث عن القضاء أو الناحية…" autocomplete="off" style="margin:2px 0;'+(ws?'outline:3px solid #f59e0b':'')+'"><div class="kwRL" data-i="'+i+'" style="display:none;background:#fff;border-radius:10px;max-height:200px;overflow:auto;margin-bottom:4px"></div>'+(ws&&o.cid?'<div class="mut" style="color:#fcd34d">⚠️ المنطقة غير مؤكدة من الموظف — اخترها من القائمة ليُحدَّد الطلب</div>':'')
       :'<div class="err">⚠️ المحافظة غير معروفة: '+esc(o.prov||'—')+'</div>')+'</div>'}).join('')+'</div>'+
  '<button class="b g" id="kwSA">📤 إرسال المحدد إلى مدن</button><button class="b s" id="kwBk">رجوع</button>';
  view(h);
  [].forEach.call(box.querySelectorAll('.kwC'),function(c){c.onchange=function(){Q[+c.dataset.i].on=c.checked}});
  [].forEach.call(box.querySelectorAll('.kwSp'),function(a){a.onclick=function(e){e.preventDefault();var o=Q[+a.dataset.i];
    var v=prompt('اكتب مبلغ كل وصل مفصولاً بـ + (مثال: 150000 + 120000)\nاتركه فارغاً لوصل واحد.\nمجموع الطلب: '+(o.amt||0),o.rcp?o.rcp.join(' + '):'');if(v===null)return;
    var arr=String(v).replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}).split(/[+،,\s]+/).map(function(x){return +x.replace(/\D/g,'')}).filter(function(x){return x>0});
    o.rcp=arr.length>1?arr:null;db.collection(o.col).doc(o.id).update({receipts:o.rcp||firebase.firestore.FieldValue.delete()}).catch(function(er){alert('تعذّر الحفظ: '+(er.message||''))});paintReview()}});
  [].forEach.call(box.querySelectorAll('.kwR'),function(s){s.onchange=function(){var o=Q[+s.dataset.r];o.rid=s.value;o.on=!!s.value;
    if(s.value){var mp=rget(RMAP_K);if(o.dist)mp[o.cid+'|'+nrm(o.dist)]=s.value;rset(RMAP_K,mp);var df=rget(RDEF_K);if(!df[o.cid]&&(o.how==='none'||o.how==='default')){df[o.cid]=s.value;rset(RDEF_K,df)}o.how='learned'}
    paintReview()}});
  [].forEach.call(box.querySelectorAll('.kwRS'),function(inp){var i=+inp.dataset.i,o=Q[i],L=box.querySelector('.kwRL[data-i="'+i+'"]');
    inp.oninput=function(){var r=mdFind(o.cid,inp.value);L.innerHTML=r.length?r.map(function(x){return '<div class="kwRI" data-id="'+esc(x.id)+'" style="padding:10px 12px;border-bottom:1px solid #eee;color:#14213D;cursor:pointer">📍 '+esc(x.name)+'</div>'}).join(''):'<div style="padding:10px 12px;color:#888">لا توجد منطقة بهذا الاسم — جرّب جزءاً من الاسم</div>';L.style.display=inp.value.trim()?'block':'none'};
    L.onmousedown=function(e){e.preventDefault()};
    L.onclick=function(e){var it=e.target.closest('.kwRI');if(!it)return;o.rid=it.dataset.id;o.on=true;var mp=rget(RMAP_K);if(o.dist)mp[o.cid+'|'+nrm(o.dist)]=o.rid;rset(RMAP_K,mp);o.how='learned';
      if(o.col){var up={modonCityId:String(o.cid),modonRegionId:String(o.rid)};if(o.col==='orders')up.updatedAt=firebase.firestore.FieldValue.serverTimestamp();db.collection(o.col).doc(o.id).update(up).catch(function(){})}paintReview()}});
  document.getElementById('kwBk').onclick=function(){sendHome(auth.currentUser)};
  document.getElementById('kwSA').onclick=function(){var p=Q.filter(function(o){return o.on&&o.cid&&o.rid});if(!p.length)return alert('لا يوجد طلب محدد');sendList(p,false)};
}
function formOf(o){var fd=new FormData(),f=document.getElementById('add_orders');
  if(f)[].forEach.call(f.querySelectorAll('input[type=hidden][name]'),function(h){fd.append(h.name,h.value)});
  var addr=[o.dist,o.lm||'',(o.addr&&o.addr!==o.lm?o.addr:'')].filter(Boolean).join(' - ').replace(/\s+/g,' ').slice(0,250);
  fd.append('client_name',(String(o.name||'').trim()+' '+o.code+(o.pn?' - وصل '+o.pk+'/'+o.pn:'')).trim());
  fd.append('client_mobile',to07(o.phone));fd.append('client_mobile2',to07(o.alt));
  fd.append('city_id',String(o.cid));fd.append('region_id',String(o.rid));fd.append('location',addr);
  fd.append('type_name','كتب وقرطاسية');fd.append('items_number',String(Math.max(1,o.qty||1)));fd.append('price',String(o.amt||0));
  fd.append('package_size','1');fd.append('merchant_notes',('رقم الطلب '+o.code+(o.pn?' — وصل '+o.pk+' من '+o.pn:'')+(o.notes?' — '+o.notes:'')).slice(0,250));
  fd.append('replacement','0');fd.append('promocode','');fd.append('urgent','0');fd.append('urgent_datetime_to_deliver','');return fd}
function txtOf(html){return String(html||'').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')}
/* التأكد من مدن نفسه: هل الطلب (أو هذا الوصل) موجود فعلاً؟ — بالبحث برقم الهاتف */
var GONE=/حذف|محذوف|ملغ|الغاء|إلغاء/;
/* كل طلبات مدن (غير الممسوحة) التي تحمل رقم طلبنا — بالبحث بهاتف الزبون */
function codeRows(o){var ph=toModonPhone(o.phone);if(!ph)return Promise.resolve([]);return searchPhone(ph,2).then(function(rows){return rows.filter(function(r){return hasCode((r.client_name||'')+' '+(r.merchant_notes||''),o.code)&&!GONE.test(String(r.statusName||''))})})}
/* رقم طلبنا لا يتكرر في مدن أكثر من عدد وصولاته: إذا وُجد في مدن من رفعة سابقة → لا يُرفع */
function knownQr(B){var k=[];if(B.x&&B.x.modonId)String(B.x.modonId).split(',').forEach(function(v){v&&k.push(String(v))});var P=(B.x&&B.x.modonSentParts)||{};Object.keys(P).forEach(function(n){if(typeof P[n]==='string'||typeof P[n]==='number')k.push(String(P[n]))});(B.runQr||[]).forEach(function(v){k.push(String(v))});return k}
function checkOrder(B){return codeRows(B).then(function(rows){var kn=knownQr(B),foreign=rows.filter(function(r){return kn.indexOf(String(r.qr_id))<0});
  if(foreign.length)return {block:'رقم الطلب '+B.code+' موجود في مدن ('+foreign.length+(foreign.length>1?' طلبات':' طلب')+': '+foreign.map(function(r){return r.qr_id}).slice(0,6).join('، ')+') — لن يُرفع مرة ثانية. إذا تريد رفعه من جديد امسح السابقة من مدن أولاً'};
  return {rows:rows}})}
function findInModon(o){var ph=toModonPhone(o.phone);if(!ph)return Promise.resolve(null);
  return searchPhone(ph,2).then(function(rows){return rows.filter(function(r){var t=(r.client_name||'')+' '+(r.merchant_notes||'');if(!hasCode(t,o.code))return false;if(GONE.test(String(r.statusName||'')))return false;
    if(o.pn){var m=new RegExp('وصل\\s*'+o.pk+'\\s*(/|من)\\s*'+o.pn);return m.test(t)}return true})}).catch(function(){return null})}
function debugOf(h){var raw=String(h||''),out=[];
  (raw.match(/<script[^>]*>([\s\S]*?)<\/script>/gi)||[]).forEach(function(sc){var t=sc.replace(/<\/?script[^>]*>/gi,'').replace(/\s+/g,' ');if(/[\u0621-\u064A]/.test(t)&&/(swal|toastr|alert|notif|message|success|error|session)/i.test(t))out.push('JS: '+t.slice(0,220))});
  (raw.match(/<[^>]+class="[^"]*(alert|toast|invalid|error|success|danger|is-invalid)[^"]*"[^>]*>[\s\S]{0,200}?</gi)||[]).forEach(function(x){var t=x.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();if(t)out.push('EL: '+t.slice(0,160))});
  return out.slice(0,6).join(' || ').slice(0,900)}
function postOne(o,k){return findInModon(o).then(function(pre){if(pre&&pre.length)return {ok:true,already:true,qr:String(pre[0].qr_id||'')};return postViaFrame(o,k)})}
/* الإرسال بنفس نموذج مدن الحقيقي (داخل إطار مخفي) — حتى تعمل كل أكواد الصفحة كما لو أن الموظف كتب الطلب بيده */
var FRS=[];
function frameLoad(url,k){k=k||0;return new Promise(function(res,rej){var FR=FRS[k];if(!FR){FR=FRS[k]=document.createElement('iframe');FR.style.cssText='position:fixed;width:1px;height:1px;left:-9999px;top:0;opacity:0';document.body.appendChild(FR)}
  var t=setTimeout(function(){rej(new Error('انتهت مهلة تحميل صفحة مدن'))},30000);FR.onload=function(){clearTimeout(t);res(FR)};FR.src=url})}
function waitFor(fn,ms){var t0=Date.now();return new Promise(function(res,rej){(function p(){var v;try{v=fn()}catch(e){}if(v)return res(v);if(Date.now()-t0>ms)return rej(new Error('timeout'));setTimeout(p,150)})()})}
function setVal(w,el,v){if(!el)return;var $=w.jQuery||w.$;if(el.tagName==='SELECT'){el.value=v}else{var pr=Object.getPrototypeOf(el),d=Object.getOwnPropertyDescriptor(pr,'value');if(d&&d.set)d.set.call(el,v);else el.value=v}
  ['input','change','keyup','blur'].forEach(function(ev){try{el.dispatchEvent(new w.Event(ev,{bubbles:true}))}catch(e){}});if($)try{$(el).val(v).trigger('change')}catch(e){}}
function postViaFrame(o,k){var url=location.origin+'/merchant/create',addr=String(o.lm||'').replace(/\s+/g,' ').trim().slice(0,250);
  return frameLoad(url,k).then(function(fr){var w=fr.contentWindow,d=w.document;return waitFor(function(){return d.getElementById('add_orders')&&d.getElementById('city')},15000).then(function(){
    var q=function(id){return d.getElementById(id)};
    setVal(w,q('client_name'),(String(o.name||'').trim()+' '+o.code+(o.pn?' - وصل '+o.pk+'/'+o.pn:'')).trim());
    setVal(w,q('client_mobile'),to07(o.phone));if(o.alt)setVal(w,q('client_mobile2'),to07(o.alt));
    setVal(w,q('city'),String(o.cid));
    try{var $=w.jQuery||w.$;if($){$(q('city')).trigger('select2:select');$(q('city')).trigger('change.select2')}}catch(e){}
    return waitFor(function(){var r=q('region');return r&&[].some.call(r.options,function(x){return x.value===String(o.rid)})},4000).catch(function(){
      /* الصفحة لم تحمّل مناطق المحافظة تلقائياً ← نضع المنطقة بأنفسنا من قائمة مدن نفسها */
      var r=q('region');if(!r)throw new Error('خانة المنطقة غير موجودة في صفحة مدن');
      var nm=((REG[o.cid]||[]).filter(function(x){return x[0]===String(o.rid)})[0]||[])[1]||String(o.rid);
      r.innerHTML='';var op=d.createElement('option');op.value=String(o.rid);op.textContent=nm;r.appendChild(op);return true}).then(function(){
      setVal(w,q('region'),String(o.rid));setVal(w,q('location'),addr);setVal(w,q('type_name'),typeOf(o));setVal(w,q('items_number'),String(qtyOf(o)));
      setVal(w,q('price'),String(o.amt||0));setVal(w,q('package_size'),'1');setVal(w,q('merchant_notes'),''.slice(0,250));
      if(q('replacement'))setVal(w,q('replacement'),'0');if(q('urgent'))setVal(w,q('urgent'),'0');
      var f=q('add_orders'),btn=f.querySelector('button[type=submit],input[type=submit]')||[].filter.call(f.querySelectorAll('button'),function(b){return /اضافة|إضافة|حفظ|ارسال|إرسال|تأكيد/.test(b.textContent)})[0];
      var nav=new Promise(function(res){var t=setTimeout(function(){res('noNav')},20000);fr.onload=function(){clearTimeout(t);res('nav')}});
      var invalid=[].filter.call(f.querySelectorAll('input,select,textarea'),function(el){return el.willValidate&&!el.checkValidity()}).map(function(el){return el.name||el.id});
      if(invalid.length)throw new Error('مدن لم يقبل: '+invalid.map(function(n){return FLD[n]||n}).join('، '));
      if(btn)btn.click();else if(f.requestSubmit)f.requestSubmit();else f.submit();
      /* مدن يسأل «هل انت متأكد؟ السعر الكلي مع التوصيل هو …» ← نضغط تأكيد (حتى 3 نوافذ) */
      var conf=0;(function cf(){if(conf>=3)return;var b=d.querySelector('.swal2-confirm,.swal-button--confirm,.sweet-alert button.confirm,.modal.show .btn-primary,.modal.show .btn-success,.jconfirm .btn-blue,.jconfirm button');if(!b||b.offsetParent===null){b=[].filter.call(d.querySelectorAll('button,a.btn,input[type=button]'),function(x){return x.offsetParent!==null&&/^(نعم|تأكيد|تاكيد|موافق|اضافة|إضافة|ok|yes|confirm)/i.test((x.textContent||x.value||'').trim())&&!x.closest('form#add_orders')})[0]}
        if(b&&b.offsetParent!==null){conf++;b.click();setTimeout(cf,700)}else if(conf<3&&!cf.t)setTimeout(function(){cf.n=(cf.n||0)+1;if(cf.n<12)cf()},350)})();
      var ers=[];return nav.then(function(how){var msg='';try{var dd=fr.contentWindow.document;msg=debugOf(dd.documentElement.outerHTML);ers=[].map.call(dd.querySelectorAll('.invalid-feedback,.alert-danger,.text-danger,.swal2-html-container,.swal2-title,.toast-message'),function(x){return x.textContent.trim()}).filter(Boolean);if(ers.length)msg='ON PAGE: '+ers.slice(0,4).join(' | ')+' :: '+msg}catch(e){}
        return new Promise(function(z){setTimeout(z,1800)}).then(function(){return findInModon(o)}).then(function(rows){
          if(rows&&rows.length)return {ok:true,qr:String(rows[0].qr_id||''),verified:true};
          var me=ers.filter(function(t){return !/متأكد|متاكد|السعر الكلي/.test(t)});return {ok:rows?false:null,why:rows?(me.length?'مدن رفض الطلب: '+me.slice(0,3).join(' | '):'مدن لم يحفظ الطلب ولم يذكر السبب — أعد المحاولة، وإذا تكرر أدخله يدوياً'):'لم نتأكد هل دخل — افتح قائمة مدن وتأكد',snip:'FRAME '+how+(btn?' btn':' nobtn')+' :: '+msg}})})})})}).catch(function(e){return {ok:false,why:e.message||String(e)}})}
function postOne0(o){return fetch(location.origin+'/merchant/create',{method:'POST',body:formOf(o),credentials:'include',redirect:'follow'}).then(function(r){return r.text().then(function(h){
  var url=r.url||'',t=txtOf(h);
  if(/\/login/i.test(url))return {ok:false,login:true,why:'انتهى تسجيل الدخول في مدن'};
  var errs=(h.match(/class="[^"]*(invalid-feedback|alert-danger|text-danger)[^"]*"[^>]*>([^<]{2,120})/gi)||[]).map(function(x){return x.replace(/<[^>]*>|class="[^"]*"/g,'').trim()}).filter(Boolean);
  var raw=String(h||''),msgs=[];(raw.match(/(toastr|swal|Swal|notify|alert|session|message|msg)[^<\n]{0,220}/g)||[]).forEach(function(x){if(/بنجاح|نجاح|تم |success|error|خطأ|فشل|مطلوب|required|invalid/i.test(x))msgs.push(x.replace(/\s+/g,' ').slice(0,180))});
  var okW=/بنجاح|تمت? (اضافة|إضافة)|تم الحفظ/i.test(t)||msgs.some(function(x){return /success|بنجاح|نجاح|تم (اضافة|إضافة|الحفظ)/i.test(x)&&!/error|خطأ|فشل/i.test(x)});
  var errM=msgs.filter(function(x){return /error|خطأ|فشل|مطلوب|required|invalid/i.test(x)});if(errM.length&&!okW)errs=errs.concat(errM);
  if(errs.length&&!okW)return {ok:false,why:errs.slice(0,3).join(' | '),snip:t.slice(0,300)};
  if(okW||(r.redirected&&!/\/merchant\/create/i.test(url)))return {ok:true,url:url};
  var dbg=(msgs.length?'MSG: '+msgs.slice(0,3).join(' || ')+' :: ':'NOMSG :: ')+url+' :: len='+raw.length+' :: '+debugOf(raw);
  return new Promise(function(z){setTimeout(z,1500)}).then(function(){return findInModon(o)}).then(function(rows){
    if(rows&&rows.length)return {ok:true,qr:String(rows[0].qr_id||''),verified:true};
    if(rows)return {ok:false,why:'لم يظهر في مدن بعد الإرسال (تأكدت بالبحث برقم الهاتف)',snip:dbg};
    return {ok:null,why:'رد غير معروف من مدن — تأكد في قائمة مدن',snip:dbg}})})})}
function expand(L){var out=[];L.forEach(function(o){if(o.rcp&&o.rcp.length>1){var n=o.rcp.length;o.rcp.forEach(function(a,k){if(o.parts&&o.parts[k+1])return;out.push(Object.assign({},o,{amt:+a,qty:1,pk:k+1,pn:n,base:o}))})}else out.push(o)});return out}
var FLD={client_name:'اسم المستلم',client_mobile:'رقم الهاتف',client_mobile2:'الهاتف الثاني',city_id:'المحافظة',region_id:'القضاء/الناحية',location:'أقرب نقطة دالة',type_name:'نوع البضاعة',items_number:'عدد القطع',price:'السعر',package_size:'حجم الطرد'};
/* فحص قبل الإرسال — سبب واضح للموظف */
function preCheck(o){var p=to07(o.phone);if(!String(o.name||'').trim())return 'اسم الزبون فارغ';if(!/^07\d{9}$/.test(p))return 'رقم الهاتف غير صحيح ('+(o.phone||'فارغ')+') — لازم 11 رقم يبدأ بـ 07';
  if(o.alt&&!/^07\d{9}$/.test(to07(o.alt)))return 'الرقم الثاني غير صحيح ('+o.alt+')';if(o.alt&&to07(o.alt)===p)return 'الرقم الثاني نفس الرقم الأول';
  if(!o.cid)return 'المحافظة غير معروفة ('+(o.prov||'فارغ')+')';if(!o.rid)return 'القضاء/الناحية غير محدد';if(!(+o.amt>=0)||o.amt==='')return 'السعر غير صحيح';return ''}
function nice(w){w=String(w||'');if(/مهلة|timeout|Failed to fetch|NetworkError|network/i.test(w))return 'الإنترنت ضعيف أو موقع مدن بطيء — أعد الإرسال';if(/LOGIN|login/i.test(w))return 'انتهى تسجيل الدخول في مدن — سجّل دخول مدن من جديد';return w}
function sendList(L0,test){running=true;var res=[],i=0,t0=Date.now();var L=expand(L0);if(test)L=L.slice(0,1);var PAR=Math.min(3,L.length);
  function paint(fin){var okN=res.filter(function(r){return r.r.ok}).length,fN=res.length-okN;
    view(head('📤 إرسال الطلبات إلى مدن')+'<div class="mut">'+(fin?'انتهى':'جارٍ الإرسال… ('+PAR+' بنفس الوقت)')+' '+res.length+' / '+L.length+(fin?' · خلال '+Math.round((Date.now()-t0)/1000)+' ثانية':'')+'</div><div class="bar"><i style="width:'+Math.round(res.length/L.length*100)+'%"></i></div>'+
      '<div class="grid"><div class="m"><b>'+okN+'</b><span>✅ أُرسل</span></div><div class="m"><b>'+fN+'</b><span>⚠️ لم يُرسل</span></div></div>'+
      '<div class="lst">'+res.map(function(x){return '<div><b>'+esc(x.o.code)+(x.o.pn?' ('+x.o.pk+'/'+x.o.pn+')':'')+'</b> '+esc(x.o.name)+' — '+(x.r.ok?(x.r.already?'✅ موجود في مدن مسبقاً — لم يُكرر':'✅ أُرسل')+(x.r.qr?' · رقم مدن '+esc(x.r.qr):''):(x.r.ok===null?'❓ ':'⚠️ ')+esc(x.r.why||''))+(x.r.snip?'<div class="mut" style="direction:ltr;font-size:11px">'+esc(x.r.snip)+'</div>':'')+(x.r.ok===null&&fin?'<div style="display:flex;gap:6px;margin-top:4px"><button class="b g kwMk" data-k="'+res.indexOf(x)+'" style="margin:0;padding:8px">✔️ موجود في مدن — علّمه مُرسل</button></div>':'')+'</div>'}).join('')+'</div>'+
      (fin?(fN?'<div class="mut" style="margin-top:8px;color:#fcd34d">⚠️ الطلبات التي لم تُرفع ظهرت مع السبب في برنامج الموظفين أيضاً. صحّحها هناك ثم أرسلها من جديد.</div>':'')+'<button class="b g" id="kwBk">رجوع للقائمة</button>':''));
    var b=document.getElementById('kwBk');if(b)b.onclick=function(){loadQueue().then(review)};
    [].forEach.call(box.querySelectorAll('.kwMk'),function(btn){btn.onclick=function(){var x=res[+btn.dataset.k],o=x.o,up={modonCityId:String(o.cid),modonRegionId:String(o.rid)};
      if(o.pn){up['modonSentParts.'+o.pk]=true;var B=o.base;B.parts=B.parts||{};B.parts[o.pk]=true;if(Object.keys(B.parts).length>=o.pn){up.modonSentAt=Date.now();up.modonQueue=false}}else{up.modonSentAt=Date.now();up.modonQueue=false}
      up.modonSentBy=(auth.currentUser.email||'').split('@')[0];if(o.col==='orders')up.updatedAt=firebase.firestore.FieldValue.serverTimestamp();
      db.collection(o.col).doc(o.id).update(up).then(function(){x.r={ok:true};paint(true)}).catch(function(e){alert('تعذّر: '+(e.message||''))})}})}
  paint(false);
  var stop=false,GR=[],gi=0,gm={};L.forEach(function(o){var B=o.base||o,key=o.col+'/'+o.id;if(!gm[key]){gm[key]={B:B,parts:[]};GR.push(gm[key])}gm[key].parts.push(o)});
  function nextG(k){if(stop||gi>=GR.length)return Promise.resolve();var g=GR[gi++],B=g.B;B.runQr=B.runQr||[];
    return checkOrder(B).catch(function(){return {rows:null}}).then(function(chk){var j=0;
      function part(){if(stop||j>=g.parts.length)return Promise.resolve();var o=g.parts[j++];return one(o,k,chk).then(part)}
      return part()}).then(function(){return nextG(k)})}
  function one(o,k,chk){
    var pc=preCheck(o),B=o.base||o,mine=null;
    if(!pc&&chk&&chk.block)pc=chk.block;
    if(!pc&&chk&&chk.rows&&o.pn){var re=new RegExp('وصل\\s*'+o.pk+'\\s*(/|من)\\s*'+o.pn);mine=chk.rows.filter(function(r){return re.test((r.client_name||'')+' '+(r.merchant_notes||''))})[0]}
    if(!pc&&chk&&chk.rows&&!o.pn&&chk.rows.length)mine=chk.rows[0];
    return (pc?Promise.resolve({ok:false,why:pc}):mine?Promise.resolve({ok:true,already:true,qr:String(mine.qr_id)}):chk&&chk.rows?postViaFrame(o,k):postOne(o,k)).then(function(r){if(r&&r.ok&&r.qr)B.runQr.push(String(r.qr));return r}).catch(function(e){return {ok:false,why:e.message||String(e)}}).then(function(r){if(!r.ok&&r.why)r.why=nice(r.why);res.push({o:o,r:r});
      var up={modonSentAt:Date.now(),modonQueue:false,modonSentBy:(auth.currentUser.email||'').split('@')[0],modonCityId:String(o.cid),modonRegionId:String(o.rid)};if(r.qr&&!o.pn)up.modonId=r.qr;
      if(o.pn){var B=o.base;B.parts=B.parts||{};if(r.ok)B.parts[o.pk]=true;up={};up['modonSentParts.'+o.pk]=r.qr?String(r.qr):true;up.modonCityId=String(o.cid);up.modonRegionId=String(o.rid);
        if(Object.keys(B.parts).length>=o.pn){up.modonSentAt=Date.now();up.modonQueue=false;up.modonSentBy=(auth.currentUser.email||'').split('@')[0]}}
      if(o.col==='orders')up.updatedAt=firebase.firestore.FieldValue.serverTimestamp();
      var FVd=firebase.firestore.FieldValue.delete();if(r.ok){up.modonFail=FVd;up.modonFailWhy=FVd;up.modonFailAt=FVd;up.modonGone=FVd;up.statusManual=FVd;up.deliveryCo='modon'}
      var fu={modonFail:true,modonFailWhy:(o.pn?'وصل '+o.pk+'/'+o.pn+': ':'')+String(r.why||'لم يُرفع').slice(0,300),modonFailAt:Date.now(),modonFailBy:(auth.currentUser.email||'').split('@')[0]};if(o.col==='orders')fu.updatedAt=firebase.firestore.FieldValue.serverTimestamp();
      var w=r.ok?db.collection(o.col).doc(o.id).update(up).catch(function(e){r.why='أُرسل لمدن لكن تعذّر حفظ العلامة: '+(e.message||'')}):r.ok===false?db.collection(o.col).doc(o.id).update(fu).catch(function(){}):Promise.resolve();
      return w.then(function(){paint(false);if(r.login)stop=true;return new Promise(function(z){setTimeout(z,250)})})})}
  PAR=Math.min(3,GR.length);var ws=[];for(var k=0;k<PAR;k++)ws.push(new Promise(function(z){setTimeout(z,k*600)}).then(nextG.bind(null,k)));
  Promise.all(ws).then(function(){running=false;paint(true)})}

boot();
})();
