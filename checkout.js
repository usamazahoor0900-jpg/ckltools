/* CKL Tools — apna Buy button + payment flow (JazzCash/EasyPaisa/Bank + screenshot + download).
   Gumroad secondary hai; ye hamara main checkout hai. */
(function(){
"use strict";
var PAY = [{"key": "jazzcash", "name": "JazzCash", "note": "Mobile account \u2014 sab se asaan", "iban": "PK13JCMA0802923065414419"}, {"key": "easypaisa", "name": "EasyPaisa", "note": "Mobile account", "iban": "PK31TMFB0000000039787045"}, {"key": "sadapay", "name": "SadaPay", "note": "Bank transfer \u2014 recommended", "iban": "PK88SADA0000003104430089"}, {"key": "mcb", "name": "MCB Bank", "note": "Bank transfer", "iban": "PK90MUCB1706929061008858"}];
var WA_MAIN = "923104430089";
var cur = null, shotData = null, dlReady = false;

var css = ""
+ ".th-order{flex-wrap:wrap}.th-order .ckl-buy-main,.th-order .ckl-buy-sec{flex:1 1 100%}"
+ ".ckl-buy-main{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#ff8a1e,#ff6a00);color:#fff!important;font-weight:800;font-size:1rem;padding:14px 22px;border-radius:14px;border:0;cursor:pointer;box-shadow:0 10px 26px rgba(255,106,0,.35);width:100%;margin-top:10px;transition:transform .2s ease,box-shadow .2s ease}"
+ ".ckl-buy-main:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(255,106,0,.45)}"
+ ".ckl-buy-sec{display:inline-flex;align-items:center;justify-content:center;background:transparent;color:var(--ink,#f5efe8)!important;border:1px solid var(--line,#3a2f26);font-weight:700;font-size:.85rem;padding:9px 14px;border-radius:12px;text-decoration:none;margin-top:8px;width:100%;opacity:.85}"
+ ".ckl-buy-sec:hover{opacity:1;border-color:#ff8a1e}"
+ "#ckl-co{position:fixed;inset:0;z-index:99999;display:none;align-items:flex-end;justify-content:center;background:rgba(8,5,3,.78);backdrop-filter:blur(4px)}"
+ "#ckl-co.open{display:flex}"
+ ".ckl-co-box{background:#1c1510;color:#f5efe8;width:100%;max-width:560px;max-height:94vh;overflow-y:auto;border-radius:22px 22px 0 0;border:1px solid #3a2f26;border-bottom:0;padding:24px 22px 30px;box-shadow:0 -18px 60px rgba(0,0,0,.6)}"
+ "@media(min-width:640px){#ckl-co{align-items:center}.ckl-co-box{border-radius:22px;border-bottom:1px solid #3a2f26}}"
+ ".ckl-co-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}"
+ ".ckl-co-head h3{margin:0;font-size:1.35rem;line-height:1.25}"
+ ".ckl-co-price{color:#ff8a1e;font-weight:900;font-size:1.25rem;margin-top:4px}"
+ ".ckl-co-price small{color:#cbb9a6;font-weight:700;font-size:.85rem}"
+ ".ckl-co-x{background:#2a2019;color:#f5efe8;border:1px solid #3a2f26;width:38px;height:38px;border-radius:12px;font-size:1.1rem;cursor:pointer;flex:0 0 auto}"
+ ".ckl-co-step{margin-top:22px}"
+ ".ckl-co-step>h4{margin:0 0 10px;font-size:1rem;color:#ffb066}"
+ ".ckl-pay{display:flex;flex-direction:column;gap:10px}"
+ ".ckl-pay-card{border:1px solid #3a2f26;border-radius:16px;padding:14px;background:#241a13;cursor:pointer}"
+ ".ckl-pay-card.on{border-color:#ff8a1e;box-shadow:0 0 0 1px #ff8a1e inset}"
+ ".ckl-pay-top{display:flex;justify-content:space-between;align-items:center;gap:10px}"
+ ".ckl-pay-name{font-weight:900;font-size:1.02rem}"
+ ".ckl-pay-note{color:#cbb9a6;font-size:.8rem}"
+ ".ckl-iban{display:flex;align-items:center;gap:10px;margin-top:10px;background:#14100d;border:1px dashed #4a3828;border-radius:12px;padding:10px 12px}"
+ ".ckl-iban code{flex:1;font-size:.92rem;letter-spacing:.4px;word-break:break-all;color:#ffd9b3}"
+ ".ckl-copy{background:#ff6a00;color:#fff;border:0;font-weight:800;padding:9px 14px;border-radius:10px;cursor:pointer;flex:0 0 auto}"
+ ".ckl-co input[type=text],.ckl-co input[type=tel]{width:100%;box-sizing:border-box;background:#14100d;border:1px solid #3a2f26;color:#f5efe8;border-radius:12px;padding:13px 14px;font-size:1rem;margin-top:8px}"
+ ".ckl-shot{border:2px dashed #4a3828;border-radius:16px;padding:18px;text-align:center;cursor:pointer;background:#241a13}"
+ ".ckl-shot img{max-width:100%;max-height:220px;border-radius:12px;margin-top:10px}"
+ ".ckl-honest{background:#2a1d10;border:1px solid #6b4a1f;color:#ffd9b3;border-radius:14px;padding:12px 14px;font-size:.88rem;line-height:1.55;margin-top:18px}"
+ ".ckl-co-cta{width:100%;margin-top:18px;background:linear-gradient(135deg,#ff8a1e,#ff6a00);color:#fff;border:0;font-weight:900;font-size:1.05rem;padding:16px;border-radius:16px;cursor:pointer}"
+ ".ckl-co-cta:disabled{opacity:.45;cursor:not-allowed}"
+ ".ckl-co-wa{display:block;text-align:center;width:100%;box-sizing:border-box;margin-top:10px;background:#1faa55;color:#fff!important;font-weight:800;padding:14px;border-radius:16px;text-decoration:none}"
+ ".ckl-co-done{display:none;text-align:center;padding:10px 0 4px}"
+ ".ckl-co-done .tick{font-size:3rem}"
+ ".ckl-co-small{color:#cbb9a6;font-size:.85rem;line-height:1.55;margin-top:10px}";

function el(html){var d=document.createElement('div');d.innerHTML=html;return d.firstElementChild;}
function fmtIban(s){return s.replace(/(.{4})/g,'$1 ').trim();}
function basePath(){return location.pathname.indexOf('/viral-radar')>-1?'../':'';}

var root=null;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function build(){
  if(root) return;
  root=el('<div id="ckl-co" role="dialog" aria-modal="true"><div class="ckl-co-box ckl-co">'
    +'<div class="ckl-co-head"><div><h3 id="ckl-co-name"></h3><div class="ckl-co-price" id="ckl-co-price"></div></div>'
    +'<button class="ckl-co-x" id="ckl-co-close" aria-label="Band karein">✕</button></div>'
    +'<div id="ckl-co-form">'
    +'<div class="ckl-co-step"><h4>1 · Payment karein — koi ek tareeqa chunein</h4><div class="ckl-pay" id="ckl-pay"></div>'
    +'<p class="ckl-co-small">Payment karte waqt amount bilkul price ke barabar bhejein. Account title payment app mein nazar aayega.</p></div>'
    +'<div class="ckl-co-step"><h4>2 · Payment ka screenshot lagayein</h4>'
    +'<label class="ckl-shot" id="ckl-shot"><span id="ckl-shot-txt">📷 Screenshot chunein (tap karein)</span>'
    +'<input type="file" id="ckl-shot-in" accept="image/*" style="display:none"><br><img id="ckl-shot-img" style="display:none" alt="Payment screenshot preview"></label></div>'
    +'<div class="ckl-co-step"><h4>3 · Apna naam aur WhatsApp number</h4>'
    +'<input type="text" id="ckl-name" placeholder="Aap ka naam" autocomplete="name">'
    +'<input type="tel" id="ckl-wa" placeholder="WhatsApp number (masalan 03xx xxxxxxx)" autocomplete="tel"></div>'
    +'<div class="ckl-honest"><b>Sach wali baat:</b> screenshot ki jaanch automatic nahi hoti — download screenshot lagate hi mil jata hai, bharosay par. '
    +'Ghalat ya purana screenshot bhejne par access band ho sakta hai aur order cancel ho jayega. Har order ki khabar hamare paas WhatsApp par bhi jati hai.</div>'
    +'<button class="ckl-co-cta" id="ckl-unlock" disabled>Screenshot lagayein — Download unlock karein</button>'
    +'<p class="ckl-co-small" style="text-align:center">Masla ho to WhatsApp: +92 310 4430089 · +92 306 5414419<br>CKL E-Com Solution, Chakwal</p>'
    +'</div>'
    +'<div class="ckl-co-done" id="ckl-co-done"><div class="tick">✅</div>'
    +'<h3 style="margin:6px 0">Order mil gaya — shukriya!</h3>'
    +'<p class="ckl-co-small" id="ckl-done-txt"></p>'
    +'<button class="ckl-co-cta" id="ckl-download">⬇ File Download Karein</button>'
    +'<a class="ckl-co-wa" id="ckl-wa-notify" target="_blank" rel="noopener">WhatsApp par order ki khabar bhejein</a>'
    +'<p class="ckl-co-small">Download mein masla ho to WhatsApp par screenshot bhej dein, file wahin mil jayegi.<br>+92 310 4430089 · +92 306 5414419</p>'
    +'</div></div></div>');
  document.body.appendChild(root);

  var payBox=root.querySelector('#ckl-pay');
  PAY.forEach(function(p,i){
    var card=el('<div class="ckl-pay-card'+(i===0?' on':'')+'" data-key="'+p.key+'">'
      +'<div class="ckl-pay-top"><span class="ckl-pay-name">'+p.name+'</span><span class="ckl-pay-note">'+p.note+'</span></div>'
      +'<div class="ckl-iban"><code>'+fmtIban(p.iban)+'</code><button type="button" class="ckl-copy">Copy</button></div></div>');
    card.addEventListener('click',function(){
      payBox.querySelectorAll('.ckl-pay-card').forEach(function(c){c.classList.remove('on');});
      card.classList.add('on'); cur.method=p.name;
    });
    card.querySelector('.ckl-copy').addEventListener('click',function(ev){
      ev.stopPropagation();
      var btn=ev.currentTarget;
      function done(){btn.textContent='Copied ✓';setTimeout(function(){btn.textContent='Copy';},1800);}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(p.iban).then(done).catch(function(){fallback();});}
      else fallback();
      function fallback(){var t=document.createElement('textarea');t.value=p.iban;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(e){}t.remove();done();}
    });
    payBox.appendChild(card);
  });

  root.querySelector('#ckl-co-close').addEventListener('click',close);
  root.addEventListener('click',function(e){if(e.target===root)close();});
  var shotIn=root.querySelector('#ckl-shot-in');
  shotIn.addEventListener('change',function(){
    var f=shotIn.files&&shotIn.files[0]; if(!f)return;
    var r=new FileReader();
    r.onload=function(){shotData=r.result;
      var img=root.querySelector('#ckl-shot-img');img.src=shotData;img.style.display='block';
      root.querySelector('#ckl-shot-txt').textContent='✅ Screenshot lag gaya — badalna ho to dobara tap karein';
      validate();};
    r.readAsDataURL(f);
  });
  ['#ckl-name','#ckl-wa'].forEach(function(s){root.querySelector(s).addEventListener('input',validate);});
  root.querySelector('#ckl-unlock').addEventListener('click',unlock);
  root.querySelector('#ckl-download').addEventListener('click',download);
}
function validate(){
  var ok=shotData && root.querySelector('#ckl-name').value.trim().length>=2
         && root.querySelector('#ckl-wa').value.replace(/\D/g,'').length>=10;
  var b=root.querySelector('#ckl-unlock'); b.disabled=!ok;
  b.textContent=ok?'✅ Download Unlock Karein':'Screenshot + naam + WhatsApp number lazmi hai';
}
function close(){root.classList.remove('open');document.body.style.overflow='';}
function open(name,usd,rs,slug,instant){
  build();
  cur={name:name,usd:usd,rs:rs,slug:slug,instant:!!instant,method:PAY[0].name};
  shotData=null;
  root.querySelector('#ckl-co-name').textContent=name;
  root.querySelector('#ckl-co-price').innerHTML='Rs '+rs+' <small>· Pakistan price</small> &nbsp;|&nbsp; $'+usd+' <small>· International</small>';
  root.querySelector('#ckl-co-form').style.display='block';
  root.querySelector('#ckl-co-done').style.display='none';
  root.querySelector('#ckl-shot-img').style.display='none';
  root.querySelector('#ckl-shot-txt').textContent='📷 Screenshot chunein (tap karein)';
  root.querySelector('#ckl-shot-in').value='';
  validate();
  root.classList.add('open');document.body.style.overflow='hidden';
  root.querySelector('.ckl-co-box').scrollTop=0;
}
function unlock(){
  var order={product:cur.name,slug:cur.slug,rs:cur.rs,usd:cur.usd,method:cur.method,
    buyer:root.querySelector('#ckl-name').value.trim(),
    whatsapp:root.querySelector('#ckl-wa').value.trim(),
    time:new Date().toISOString()};
  try{var all=JSON.parse(localStorage.getItem('ckl_orders')||'[]');all.push(order);
      localStorage.setItem('ckl_orders',JSON.stringify(all));}catch(e){}
  cur.order=order;
  root.querySelector('#ckl-co-form').style.display='none';
  root.querySelector('#ckl-co-done').style.display='block';
  root.querySelector('#ckl-done-txt').textContent=cur.instant
    ? cur.name+' ki file tayyar hai — neeche button se download kar lein.'
    : cur.name+' ka order confirm ho gaya. Is theme ki file hum aap ko WhatsApp par bhejenge — neeche wale button se order ki khabar bhej dein, file wahin mil jayegi. Download button se order receipt mil jayegi.';
  root.querySelector('#ckl-download').textContent=cur.instant?'⬇ File Download Karein':'⬇ Order Receipt Download Karein';
  var msg='Assalam-o-Alaikum! Maine ckltools.com se order kiya hai.\nProduct: '+cur.name
    +'\nPrice: Rs '+cur.rs+' / $'+cur.usd+'\nPayment: '+cur.method
    +'\nNaam: '+order.buyer+'\nMera WhatsApp: '+order.whatsapp
    +'\nPayment ka screenshot main yahan bhej raha hoon.';
  root.querySelector('#ckl-wa-notify').href='https://wa.me/'+WA_MAIN+'?text='+encodeURIComponent(msg);
  if(cur.instant&&!dlReady){
    var s=document.createElement('script');s.src=basePath()+'downloads.js';
    s.onload=function(){dlReady=true;};document.head.appendChild(s);
  }
}
function saveBlob(blob,filename){
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
}
function download(){
  if(cur.instant){
    if(!window.CKL_FILES){ /* downloads.js abhi load ho raha hai */
      var s=document.createElement('script');s.src=basePath()+'downloads.js';
      s.onload=function(){dlReady=true;download();};document.head.appendChild(s);return;
    }
    var f=window.CKL_FILES[cur.slug];
    if(f){
      var bin=atob(f.b64),bytes=new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      var type=f.file.endsWith('.zip')?'application/zip':'text/html';
      saveBlob(new Blob([bytes],{type:type}),f.file);return;
    }
  }
  var o=cur.order||{};
  var txt='CKL Tools — Order Receipt\n========================\nProduct: '+cur.name
    +'\nPrice: Rs '+cur.rs+' / $'+cur.usd+'\nPayment method: '+cur.method
    +'\nBuyer: '+(o.buyer||'')+'\nWhatsApp: '+(o.whatsapp||'')+'\nTime: '+(o.time||'')
    +'\n\nFile aap ko WhatsApp par bheji jayegi. Masla ho to rabta karein:'
    +'\n+92 310 4430089 · +92 306 5414419\nCKL E-Com Solution, Chakwal · ckltools.com\n';
  saveBlob(new Blob([txt],{type:'text/plain'}),'ckl-order-receipt.txt');
}
window.CKLBuy=open;
})();
