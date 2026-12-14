(function(){var m='This sample is protected: copying and saving are disabled.';
function toast(){var t=document.getElementById('gtoast');if(!t){t=document.createElement('div');t.id='gtoast';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;background:#002147;color:#fff;font:500 13px/1.4 Inter,system-ui,sans-serif;padding:10px 16px;border-radius:8px;border-bottom:3px solid #ab7d2c;transition:opacity .3s';document.body.appendChild(t)}t.textContent=m;t.style.opacity='1';clearTimeout(t._h);t._h=setTimeout(function(){t.style.opacity='0'},2200)}
var ok=function(e){return e.target&&e.target.closest&&e.target.closest('input,select,textarea')};
['copy','cut'].forEach(function(n){document.addEventListener(n,function(e){if(ok(e))return;e.preventDefault();if(e.clipboardData)e.clipboardData.setData('text/plain',m);toast()})});
['contextmenu','dragstart','selectstart'].forEach(function(n){document.addEventListener(n,function(e){if(ok(e))return;e.preventDefault();if(n=='contextmenu')toast()})});
document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
if(ok(e)&&!(c&&(k=='s'||k=='p'||k=='u')))return;
if(e.key=='F12'||(c&&e.shiftKey&&'ijc'.indexOf(k)>-1)||(e.metaKey&&e.altKey&&'ijcu'.indexOf(k)>-1)||(c&&'cxasup'.indexOf(k)>-1&&k.length==1)){e.preventDefault();toast()}});
document.addEventListener('keyup',function(e){if(e.key=='PrintScreen'){try{navigator.clipboard.writeText(m)}catch(x){}toast()}});
window.addEventListener('beforeprint',toast);
/* public-vs-synthetic highlighter */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-pubtoggle]');if(!b)return;var on=document.body.classList.toggle('showpub');document.querySelectorAll('[data-pubtoggle]').forEach(function(x){x.setAttribute('aria-pressed',on)})});
})();
