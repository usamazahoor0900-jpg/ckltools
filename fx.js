/* CKL light FX: animation + click sound + music toggle, har page par, ~2KB */
(function(){var d=document,s=d.createElement('style');s.textContent='@keyframes cklUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}body>*{animation:cklUp .5s ease both}#cklFx{position:fixed;right:12px;bottom:12px;z-index:9999;display:flex;gap:8px}#cklFx button{background:#1c1c22;color:#ff8c1a;border:1px solid #ff8c1a;border-radius:20px;padding:8px 12px;font-size:13px;cursor:pointer}';d.head.appendChild(s);
var AC=window.AudioContext||window.webkitAudioContext,ctx=null,musicOn=false,timer=null;
function ac(){if(!ctx&&AC)ctx=new AC();if(ctx&&ctx.state==='suspended')ctx.resume();return ctx}
function tone(f,t,dur,g){var c=ac();if(!c)return;var o=c.createOscillator(),v=c.createGain();o.frequency.value=f;o.type='sine';v.gain.setValueAtTime(g||.04,c.currentTime+t);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t+dur);o.connect(v);v.connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+dur)}
d.addEventListener('click',function(e){if(e.target.closest('#cklFx'))return;if(e.target.closest('a,button')){tone(660,0,.12);tone(880,.07,.12)}});
var box=d.createElement('div');box.id='cklFx';box.innerHTML='<button id="cklMusic">♪ Music</button><button id="cklSound">🔊 Sound</button>';d.body.appendChild(box);
var notes=[262,330,392,523,392,330],i=0;
box.querySelector('#cklMusic').onclick=function(){musicOn=!musicOn;this.textContent=musicOn?'♪ Music On':'♪ Music';if(musicOn){timer=setInterval(function(){tone(notes[i++%notes.length],0,.6,.025)},700)}else clearInterval(timer)};
box.querySelector('#cklSound').onclick=function(){tone(880,0,.15,.06);tone(1175,.1,.15,.06)};
})();
