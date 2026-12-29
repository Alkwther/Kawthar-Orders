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
if(!/\/MerchantPanel/i.test(location.pathname)||/add|create|new|store/i.test(location.pathname)){kwProbe6();return}
if(window.__kwModon){window.__kwModon.show();return}
var VER='1.3';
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
  view(head('🚚 تحديث حالات مدن')+'<div class="mut">جارٍ الاتصال ببرنامج المكتبة…</div>');
  var p=window.firebase&&firebase.apps?Promise.resolve():loadScript(FB+'firebase-app-compat.js');
  p.then(function(){return firebase.auth?0:loadScript(FB+'firebase-auth-compat.js')}).then(function(){return firebase.firestore?0:loadScript(FB+'firebase-firestore-compat.js')}).then(function(){
    app=(firebase.apps||[]).filter(function(a){return a.name==='KwModon'})[0]||firebase.initializeApp(CFG,'KwModon');auth=app.auth();db=app.firestore();
    auth.onAuthStateChanged(function(u){if(running)return;if(u&&!u.isAnonymous&&/@kawthar-(staff|admin)\.app$/.test(u.email||''))home(u);else loginView()});
  }).catch(function(e){view(head('🚚 تحديث حالات مدن')+'<div class="err">'+esc(e.message)+'<br>تأكد من الإنترنت ثم شغّل الزر مرة ثانية.</div>')});
}
function loginView(err){
  view(head('🚚 تحديث حالات مدن')+'<div class="mut" style="margin-bottom:8px">ادخل بحساب برنامج إدارة المكتبة (مرة واحدة على هذا الهاتف).</div>'+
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
  var a=db.collection('orders').where('status','in',['processing','delivering']).get().then(function(sn){sn.docs.forEach(function(d){var x=d.data();if(!/^\d{5}$/.test(x.pressCode||''))return;if(x.fulfillment==='teacher')return;
    var t=+x.processingAt||+x.createdAt||0;if(t&&t<since&&!x.modonId)return;L.push({col:'orders',id:d.id,x:x,code:x.pressCode,phone:x.phone||x.studentPhone,alt:x.altPhone,alt2:x.studentPhone,name:x.studentName,t:t,amt:+(x.customerPrice||x.totalPrice)||0,prov:x.province,dist:x.district,lm:x.landmark,items:(x.items||[]).map(function(i){return i.title||''}).join(' ')})})});
  var b=db.collection('pressOrders').where('processingAt','>',since).get().then(function(sn){sn.docs.forEach(function(d){var x=d.data();if(x.status==='cancelled'||x.returned)return;if(x.libStatus==='completed'||x.libStatus==='cancelled')return;
    if(!/^\d{5}$/.test(x.pressCode||''))return;L.push({col:'pressOrders',id:d.id,x:x,code:x.pressCode,phone:x.studentPhone,alt:x.altPhone,name:x.studentName,t:+x.processingAt||0,amt:+x.totalPrice||0,prov:x.province,dist:x.district,lm:x.landmark||x.address,items:(x.items||[]).join(' ')})})});
  return Promise.all([a,b]).then(function(){return L})}

/* ── مطابقة طلب واحد ── */
function resolve(o){
  if(o.x.modonId)return story(o.x.modonId).then(function(s){return s?{m:s,how:'id'}:{none:true}});
  var phones=[toModonPhone(o.phone),toModonPhone(o.alt),toModonPhone(o.alt2)].filter(function(v,i,a){return v&&a.indexOf(v)===i});
  if(!phones.length)return Promise.resolve({none:true,why:'لا يوجد رقم هاتف'});
  var found=[];
  function tryP(i){if(i>=phones.length)return Promise.resolve();return searchPhone(phones[i],2).then(function(r){found=found.concat(r);return r.length?0:searchPhone(phones[i],3).then(function(r3){found=found.concat(r3)})}).then(function(){return found.length?0:tryP(i+1)})}
  return tryP(0).then(function(){
    var uniq={};found.forEach(function(r){uniq[r.qr_id]=r});var all=Object.keys(uniq).map(function(k){return uniq[k]});
    if(!all.length)return {none:true,why:'بحثت بالأرقام: '+phones.map(function(p){return '0'+p.slice(4)}).join('، ')};
    var byCode=all.filter(function(r){return hasCode(r.client_name,o.code)||hasCode(r.merchant_notes,o.code)});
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
function writeBack(o,m){var state=classify(m.status),x=o.x,now=Date.now();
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
  var R={total:0,done:0,changed:0,same:0,none:[],multi:[],err:[],by:{delivered:0,returned:0,postponed:0,problem:0,transit:0},list:[]};
  function paint(fin){var pc=R.total?Math.round(R.done/R.total*100):0;
    view(head((fin?'🚚 انتهى التحديث':'🚚 جارٍ التحديث…')+' <small style="font-size:11px;color:#8ea0c2">v'+VER+'</small>')+
      '<div class="mut">'+(fin?'تمت مراجعة ':'')+R.done+' / '+R.total+' طلب</div><div class="bar"><i style="width:'+pc+'%"></i></div>'+
      '<div class="grid"><div class="m"><b>'+R.changed+'</b><span>تحدّث الآن</span></div><div class="m"><b>'+R.same+'</b><span>بدون تغيير</span></div>'+
      '<div class="m"><b>'+R.by.delivered+'</b><span>✅ تم التسليم</span></div><div class="m"><b>'+R.by.returned+'</b><span>↩️ راجع</span></div>'+
      '<div class="m"><b>'+R.by.postponed+'</b><span>⏸️ مؤجل</span></div><div class="m"><b>'+R.by.problem+'</b><span>⚠️ مشكلة</span></div></div>'+
      (R.list.length?'<div class="lst"><b>ما تغيّر</b>'+R.list.slice(-60).reverse().map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
      (R.multi.length?'<div class="lst"><b>يحتاج مطابقة ('+R.multi.length+')</b> <span class="mut">— للرقم أكثر من طلب في مدن ولا يوجد رقمنا في الاسم أو الملاحظات</span>'+R.multi.map(function(s){return '<div>'+s+'</div>'}).join('')+'</div>':'')+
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
        if(r.none){R.none.push(tag+(r.why?' — '+esc(r.why):''));return}
        if(r.multi){R.multi.push(tag+' — '+r.multi+' طلبات للرقم');return}
        return writeBack(o,r.m).then(function(s){if(s==='same'){R.same++;R.by[classify(r.m.status)]++;return}R.changed++;R.by[s]++;R.list.push(tag+' → '+LBL[s]+' <span class="mut">('+esc(r.m.status)+(r.how&&r.how.indexOf('match:')===0?' · طوبق بـ '+r.how.slice(6).split('+').join(' و'):r.how&&r.how.indexOf('phone')===0?' · طوبق بالهاتف'+(r.how.length>6?' و'+r.how.slice(6).split('+').join(' و'):''):'')+')</span>')})})
      .catch(function(e){if(e.message==='LOGIN'){loginFail=true;alert('انتهت جلسة مدن — سجّل دخولك في مدن ثم شغّل الزر مرة ثانية');return}R.err.push(tag+' — '+esc(e.code==='permission-denied'?'لا توجد صلاحية في برنامج المكتبة':e.message))})
      .then(function(){R.done++;if(R.done%3===0||R.done===R.total)paint()}).then(next)}
    return Promise.all([next(),next(),next()])}).then(function(){running=false;paint(true)}).catch(function(e){running=false;view(head('🚚 تحديث حالات مدن')+'<div class="err">'+esc(e.code==='permission-denied'?'لا توجد صلاحية لقراءة الطلبات — ادخل بحساب موظف المكتبة':e.message)+'</div><button class="b s" id="kwB">رجوع</button>');document.getElementById('kwB').onclick=function(){home(auth.currentUser)}})}

boot();
})();
