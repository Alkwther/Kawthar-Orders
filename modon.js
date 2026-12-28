(function(){try{
function cut(s,n){s=String(s||'');return s.length>n?s.slice(0,n)+'…['+s.length+']':s}
function mask(s){return String(s||'').replace(/(\d{4})\d{5,}/g,'$1•••')}
function un(s){try{return JSON.stringify(JSON.parse(s))}catch(e){return s}}
var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:50vh;background:#0b1a33;color:#fff;border-radius:14px;padding:10px;font:13px/1.5 sans-serif;direction:rtl;display:flex;flex-direction:column;gap:6px';
d.innerHTML='<b style="color:#e7c87a">🔎 فحص مدن 4 — جارٍ الفحص…</b><textarea id="m4T" readonly style="flex:1;min-height:120px;direction:ltr;font:11px monospace;border-radius:8px;border:0;padding:6px"></textarea><div style="display:flex;gap:6px"><button id="m4C" style="flex:1;padding:10px;border:0;border-radius:10px;background:#e7c87a;color:#1b1405;font-weight:bold">نسخ النتيجة</button><button id="m4X" style="padding:10px 14px;border:0;border-radius:10px;background:#334;color:#fff">إغلاق</button></div>';
document.body.appendChild(d);var T=d.querySelector('#m4T'),out=['MODON-PROBE v4'];function upd(){T.value=out.join('\n')}
d.querySelector('#m4X').onclick=function(){d.remove()};
d.querySelector('#m4C').onclick=function(){T.select();try{navigator.clipboard.writeText(T.value).then(function(){alert('تم النسخ ✅')},function(){document.execCommand('copy');alert('تم النسخ ✅')})}catch(e){document.execCommand('copy');alert('تم النسخ ✅')}};
var ph=prompt('اكتب رقم هاتف زبون للبحث (مثل 07712345678):','')||'';ph=ph.replace(/[^\d+]/g,'');
fetch('/MerchantPanel/assets/js/OrderSearch/OrderSearch.js',{credentials:'include'}).then(function(r){return r.text()}).then(function(t){
  var opts=[],re=/<option[^>]*value\s*=\s*["']?([^"'\s>]+)["']?[^>]*>([^<]*)</gi,m;while(m=re.exec(t))opts.push(m[1]+'='+m[2].trim());
  out.push('OPTS '+opts.join(' | '));
  var i=t.indexOf('baseUrl');out.push('BASE '+(typeof window.baseUrl!=='undefined'?window.baseUrl:'?')+' :: '+t.slice(Math.max(0,i-80),i+120).replace(/\s+/g,' '));
  var j=t.indexOf('parse response');out.push('PARSE '+t.slice(j,j+900).replace(/\s+/g,' '));
  var k=t.indexOf('orderDataRawData');out.push('ROW '+t.slice(k,k+1400).replace(/\s+/g,' '));
  var meths=opts.map(function(o){return o.split('=')[0]}).filter(function(v,i,a){return v&&a.indexOf(v)===i}).slice(0,4);
  var base=(typeof window.baseUrl!=='undefined'?window.baseUrl:'/MerchantPanel/');
  var vals=[ph];if(/^07/.test(ph))vals.push('+964'+ph.slice(1),'964'+ph.slice(1));
  var jobs=[];meths.forEach(function(me){vals.forEach(function(v){jobs.push(fetch(base+'order-search/get-order?search-method='+encodeURIComponent(me)+'&search-value='+encodeURIComponent(v),{credentials:'include'}).then(function(r){return r.text()}).then(function(x){out.push('GET method='+me+' value='+mask(v)+' -> '+cut(mask(un(x)),1800))}).catch(function(e){out.push('GET '+me+' ERR '+e.message)}))})});
  return Promise.all(jobs)}).then(function(){d.querySelector('b').textContent='🔎 فحص مدن 4 — جاهز، اضغط نسخ';upd()}).catch(function(e){out.push('ERR '+e.message);upd()});
upd();
}catch(E){alert('فحص مدن — خطأ: '+E.message)}})();
