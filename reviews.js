/* CKL Reviews v1 — star rating + review form.
   Submit -> same Google Sheet endpoint as store orders (type:"review").
   Reviews show ONLY after Usama approves: approved ones live in /reviews.json.
   Spam guard: name + valid Pakistani mobile required, honeypot field. */
(function(){
  var ENDPOINT="https://script.google.com/macros/s/AKfycbwQ_s230B51b_OTn1EL-kAKj63kYF7W5AsXbomfzMwrkEJpabvLzq5eilUSfB_XH2Smug/exec";
  var css=".ckl-reviews{max-width:860px;margin:36px auto;padding:0 16px;font-family:inherit}"
  +".ckl-reviews .rv-box{background:#17181c;border:1px solid #2a2b31;border-radius:18px;padding:22px;color:#f5f2ec}"
  +".ckl-reviews h2{margin:0 0 4px;font-size:1.35rem}.ckl-reviews .rv-sub{color:#b9b4a8;margin:0 0 16px;font-size:.95rem}"
  +".ckl-reviews .rv-avg{font-size:1.05rem;font-weight:800;color:#ff8a3d;margin-bottom:14px}"
  +".ckl-reviews .rv-item{border-top:1px solid #2a2b31;padding:12px 0}.ckl-reviews .rv-stars{color:#ffb03d;letter-spacing:2px}"
  +".ckl-reviews .rv-name{font-weight:800}.ckl-reviews .rv-text{color:#ddd8cc;margin:4px 0 0}"
  +".ckl-reviews .rv-empty{color:#b9b4a8;padding:8px 0 14px}"
  +".ckl-reviews form{display:grid;gap:10px;margin-top:16px}"
  +".ckl-reviews input,.ckl-reviews textarea,.ckl-reviews select{width:100%;box-sizing:border-box;background:#101116;border:1.5px solid #33343c;border-radius:12px;color:#f5f2ec;padding:12px;font:inherit;font-size:1rem}"
  +".ckl-reviews .rv-rate{display:flex;gap:6px}.ckl-reviews .rv-rate button{background:none;border:0;font-size:2rem;line-height:1;cursor:pointer;color:#4a4b53;padding:2px}"
  +".ckl-reviews .rv-rate button.on{color:#ffb03d}"
  +".ckl-reviews .rv-send{background:linear-gradient(135deg,#ff7a1a,#ff9a3d);color:#161006;border:0;border-radius:999px;padding:13px;font:inherit;font-weight:900;cursor:pointer;font-size:1rem}"
  +".ckl-reviews .rv-msg{font-weight:700;min-height:1.2em}.ckl-reviews .rv-note{color:#8f8a7d;font-size:.85rem}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function stars(n){var s="";for(var i=1;i<=5;i++)s+=i<=n?"★":"☆";return s;}
  document.querySelectorAll(".ckl-reviews").forEach(function(root){
    var item=root.getAttribute("data-item")||location.pathname;
    var choices=(root.getAttribute("data-choices")||"").split("|").filter(Boolean);
    root.innerHTML='<div class="rv-box"><h2>Customer Reviews</h2>'
      +'<p class="rv-sub">Used this? Rate it and tell others. Review approval ke baad live hota hai.</p>'
      +'<div class="rv-avg" hidden></div><div class="rv-list"><div class="rv-empty">Loading reviews…</div></div>'
      +'<form novalidate>'
      +(choices.length?'<select name="choice" aria-label="Choose item">'+choices.map(function(c){return'<option>'+esc(c)+'</option>';}).join("")+'</select>':"")
      +'<div class="rv-rate" role="radiogroup" aria-label="Star rating">'
      +[1,2,3,4,5].map(function(n){return'<button type="button" data-n="'+n+'" aria-label="'+n+' stars">★</button>';}).join("")+'</div>'
      +'<input name="name" placeholder="Your name *" autocomplete="name" maxlength="60">'
      +'<input name="mobile" placeholder="Mobile number (03xx-xxxxxxx) *" inputmode="tel" autocomplete="tel" maxlength="15">'
      +'<textarea name="text" rows="3" placeholder="Your review *" maxlength="600"></textarea>'
      +'<input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">'
      +'<button class="rv-send" type="submit">Submit Review</button>'
      +'<div class="rv-msg" role="status"></div>'
      +'<div class="rv-note">Name + mobile spam rokne ke liye hai, mobile public nahi hota. CKL E-Com Solution, Chakwal · WhatsApp +92 310 4430089</div>'
      +'</form></div>';
    var rating=0,btns=root.querySelectorAll(".rv-rate button");
    btns.forEach(function(b){b.addEventListener("click",function(){rating=+b.getAttribute("data-n");
      btns.forEach(function(x){x.classList.toggle("on",+x.getAttribute("data-n")<=rating);});});});
    fetch("/reviews.json",{cache:"no-cache"}).then(function(r){return r.json();}).then(function(all){
      var mine=(all||[]).filter(function(r){return r.item===item&&r.approved;});
      var list=root.querySelector(".rv-list");
      if(!mine.length){list.innerHTML='<div class="rv-empty">Abhi koi review nahi — pehle review aap dein!</div>';return;}
      var avg=mine.reduce(function(a,r){return a+r.rating;},0)/mine.length;
      var av=root.querySelector(".rv-avg");av.hidden=false;
      av.textContent=stars(Math.round(avg))+" "+avg.toFixed(1)+" / 5 · "+mine.length+" review"+(mine.length>1?"s":"");
      list.innerHTML=mine.map(function(r){return'<div class="rv-item"><span class="rv-stars">'+stars(r.rating)
        +'</span> <span class="rv-name">'+esc(r.name)+'</span>'
        +(r.choice?' <span class="rv-note">· '+esc(r.choice)+'</span>':"")
        +'<p class="rv-text">'+esc(r.text)+'</p></div>';}).join("");
    }).catch(function(){root.querySelector(".rv-list").innerHTML='<div class="rv-empty">Abhi koi review nahi — pehle review aap dein!</div>';});
    root.querySelector("form").addEventListener("submit",function(e){
      e.preventDefault();
      var f=e.target,msg=root.querySelector(".rv-msg");
      var name=f.name.value.trim(),mobile=f.mobile.value.replace(/[\s-]/g,""),text=f.text.value.trim();
      function err(m){msg.style.color="#ff7a6b";msg.textContent=m;}
      if(f.website.value)return;
      if(!rating)return err("Pehle stars select karein.");
      if(name.length<2)return err("Naam likhein.");
      if(!/^(\+92|0)3\d{9}$/.test(mobile))return err("Sahi Pakistani mobile number likhein (03xx-xxxxxxx).");
      if(text.length<4)return err("Review likhein.");
      var payload={type:"review",item:item,choice:f.choice?f.choice.value:"",rating:rating,
        name:name,mobile:mobile,text:text,page:location.href,at:new Date().toISOString(),status:"pending-approval"};
      msg.style.color="#b9b4a8";msg.textContent="Bhej rahe hain…";
      fetch(ENDPOINT,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},
        body:JSON.stringify(payload)}).then(function(){
        msg.style.color="#7ee2a0";
        msg.textContent="Shukriya! Review mil gaya hai, approval ke baad yahan live ho jayega.";
        f.reset();rating=0;btns.forEach(function(x){x.classList.remove("on");});
      }).catch(function(){err("Review nahi gaya. WhatsApp +92 310 4430089 par bhej dein.");});
    });
  });
})();
