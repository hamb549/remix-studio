/** Mini live previews for prompts 14-26. Each scene is a self-contained HTML fragment. */
export const SCENES_B: Record<string, string> = {
  "orbital-folio": `<style>
.scene{background:radial-gradient(circle at 58% 48%,#1c2140 0%,#0A0C12 58%);color:#F5F3FF}
.top{position:absolute;left:5%;right:5%;top:7%;display:flex;justify-content:space-between;font-size:8px;color:#8E93A8;letter-spacing:.06em;z-index:3}
.top b{color:#F5F3FF;font-size:10px}
.eyebrow{position:absolute;left:5%;top:20%;font-family:ui-monospace,monospace;font-size:7px;color:#7C9CFF;letter-spacing:.14em;text-transform:uppercase}
h1{position:absolute;left:5%;bottom:20%;margin:0;font-size:clamp(24px,6.6vw,33px);line-height:.98;letter-spacing:-.04em;font-weight:700;max-width:58%;z-index:3}
.hint{position:absolute;left:5%;bottom:9%;font-family:ui-monospace,monospace;font-size:7px;color:#7C9CFF;letter-spacing:.08em}
.stage{position:absolute;right:-4%;top:0;width:64%;height:100%;perspective:640px;perspective-origin:50% 48%}
.ring{position:absolute;right:12%;top:50%;width:0;height:0;transform-style:preserve-3d;animation:orbit 16s linear infinite}
@keyframes orbit{from{transform:rotateX(-8deg) rotateY(0deg)}to{transform:rotateX(-8deg) rotateY(360deg)}}
.card{position:absolute;width:82px;height:106px;margin:-53px 0 0 -41px;border-radius:11px;border:1px solid rgba(124,156,255,.4);box-shadow:0 16px 30px rgba(0,0,0,.4);padding:7px;display:flex;align-items:flex-end;font-size:7px;font-weight:600;color:#0A0C12}
.card:nth-child(1){transform:rotateY(0deg) translateZ(112px);background:linear-gradient(150deg,#7C9CFF,#2A1E4A)}
.card:nth-child(2){transform:rotateY(72deg) translateZ(112px);background:linear-gradient(150deg,#FF8A5B,#2A1E4A)}
.card:nth-child(3){transform:rotateY(144deg) translateZ(112px);background:linear-gradient(150deg,#F5F3FF,#7C9CFF)}
.card:nth-child(4){transform:rotateY(216deg) translateZ(112px);background:linear-gradient(150deg,#2A1E4A,#FF8A5B)}
.card:nth-child(5){transform:rotateY(288deg) translateZ(112px);background:linear-gradient(150deg,#7C9CFF,#FF8A5B)}
.core{position:absolute;left:54%;top:50%;width:70px;height:70px;margin:-35px;border-radius:50%;background:radial-gradient(circle,#7C9CFF,rgba(42,30,74,0) 70%);filter:blur(9px);animation:glow 6s ease-in-out infinite}
@keyframes glow{50%{transform:scale(1.16);opacity:.8}}
</style>
<div class="scene">
<div class="top"><b>Orbital / Folio</b><span>Work · About · Contact</span></div>
<div class="eyebrow">Product designer · Systems &amp; motion</div>
<h1>Interfaces that pull you in.</h1>
<div class="hint">Drag to orbit →</div>
<div class="core"></div>
<div class="stage"><div class="ring"><div class="card">Kestrel OS</div><div class="card">Loom Notes</div><div class="card">Vela Pay</div><div class="card">Atlas Grid</div><div class="card">Rive Cast</div></div></div>
</div>`,

  "glass-orchard": `<style>
.scene{background:#EEF3F1;color:#16332A;padding:14px 16px}
.top{display:flex;justify-content:space-between;align-items:center;font-size:8px;letter-spacing:.04em}
.top b{font-family:Georgia,serif;font-size:12px;font-weight:600;color:#2F6B4F}
.top span{background:#0F2A22;color:#EEF3F1;padding:4px 9px;border-radius:99px;font-size:7px;font-weight:600}
.eyebrow{position:absolute;left:16px;top:27%;font-size:7px;letter-spacing:.16em;text-transform:uppercase;color:#2F6B4F;font-weight:700}
h1{position:absolute;left:16px;top:34%;margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(28px,7.6vw,40px);line-height:.92;letter-spacing:-.025em;max-width:54%;color:#16332A}
p{position:absolute;left:16px;top:66%;width:38%;font-size:8px;line-height:1.55;color:#3E5A50;margin:0}
.cta{position:absolute;left:16px;bottom:9%;background:#FFB86B;color:#16332A;font-size:8px;font-weight:700;padding:6px 11px;border-radius:99px}
.lab{position:absolute;right:8%;font-size:7px;color:#2F6B4F;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid #B9CEC7;padding-bottom:2px}
.orb{position:absolute;right:9%;top:16%;width:39%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 33% 27%,rgba(255,255,255,.98),rgba(223,247,240,.55) 24%,rgba(255,184,107,.42) 54%,rgba(47,107,79,.55) 100%);box-shadow:inset -12px -16px 26px rgba(15,42,34,.28),inset 8px 8px 18px rgba(255,255,255,.65),0 22px 34px rgba(15,42,34,.18);animation:float 6s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-7px) rotate(3deg)}}
.orb:before{content:"";position:absolute;inset:14%;border-radius:50%;border:2px solid rgba(255,255,255,.6);filter:blur(1px);transform:rotate(-24deg)}
.orb:after{content:"";position:absolute;inset:-10%;border-radius:50%;border:1px dashed rgba(47,107,79,.3);animation:spin 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
</style>
<div class="scene">
<div class="top"><b>Glass Orchard</b><span>Shop the drop</span></div>
<div class="eyebrow">Botanical tonic No. 04</div>
<h1>Light, poured slowly.</h1>
<p>Hand-blown glass, twelve botanicals, seventy-two hours of patience.</p>
<div class="cta">Shop the set →</div>
<div class="orb"></div>
<div class="lab" style="top:24%">Hand-blown</div>
<div class="lab" style="top:52%">72h infusion</div>
</div>`,

  "kernel-playground": `<style>
.scene{background:#05060A;color:#F2F0EA}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.top{position:absolute;left:5%;right:5%;top:7%;display:flex;justify-content:space-between;font-family:ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:#7E879C;z-index:2}
.top b{color:#C8FF3D}
h1{position:absolute;left:5%;bottom:12%;margin:0;font-family:Impact,'Arial Black',sans-serif;font-size:clamp(34px,10.4vw,52px);line-height:.84;letter-spacing:-.01em;color:#F2F0EA;z-index:2}
h1 span{color:#C8FF3D}
.hint{position:absolute;right:5%;bottom:15%;font-family:ui-monospace,monospace;font-size:7px;color:#3DE0FF;letter-spacing:.08em;z-index:2;text-align:right;line-height:1.7}
</style>
<div class="scene">
<canvas id="grid"></canvas>
<div class="top"><span><b>KERNEL</b> / PLAYGROUND</span><span>WEBGL · 60FPS</span></div>
<h1>BREAK<br>THE <span>GRID.</span></h1>
<div class="hint">MOVE TO BEND<br>CLICK TO RIPPLE</div>
<script>
(function(){var c=document.getElementById('grid'),g=c.getContext('2d'),W=0,H=0,px=0,py=0,tx=0,ty=0,rip=[];function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;tx=px=W*.62;ty=py=H*.42;}size();window.addEventListener('resize',size);window.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;});window.addEventListener('pointerdown',function(e){var r=c.getBoundingClientRect();rip.push({x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()});if(rip.length>4)rip.shift();});function loop(now){var paused=document.documentElement.classList.contains('paused');if(!paused){px+=(tx-px)*.08;py+=(ty-py)*.08;}g.clearRect(0,0,W,H);for(var x=10;x<W;x+=14){for(var y=10;y<H;y+=14){var dx=x-px,dy=y-py,d=Math.sqrt(dx*dx+dy*dy),push=Math.exp(-d*.032)*14,ox=dx/(d+1)*push,oy=dy/(d+1)*push,boost=0;for(var i=0;i<rip.length;i++){var rp=rip[i],age=(now-rp.t)/1000;if(age>1.2)continue;var rx=x-rp.x,ry=y-rp.y,rd=Math.sqrt(rx*rx+ry*ry),rad=age*110,ring=Math.exp(-Math.pow((rd-rad)/14,2))*Math.exp(-age*2.2);boost+=ring;ox+=rx/(rd+1)*ring*10;oy+=ry/(rd+1)*ring*10;}var col=boost>.2?'#FF3DAE':(d<90?'#3DE0FF':'#C8FF3D');g.fillStyle=col;g.globalAlpha=d<90||boost>.2?1:.75;g.beginPath();g.arc(x+ox,y+oy,1.5+Math.min(2.4,boost*3),0,7);g.fill();}}g.globalAlpha=1;requestAnimationFrame(loop);}requestAnimationFrame(loop);})();
</script>
</div>`,

  "ritual-supply": `<style>
.scene{background:#FBF8F2;color:#22211F;padding:13px 15px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#7A746B}
.nav b{font-family:Georgia,serif;font-size:11px;color:#22211F;font-weight:400}
.nav i{display:inline-block;width:11px;height:11px;border:1px solid #22211F;border-radius:3px;margin-left:6px;vertical-align:middle;position:relative}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:11px;align-items:center}
.gal{position:relative;aspect-ratio:1/1.02;border-radius:11px;background:#E7D8C9;overflow:hidden;animation:dye 6s ease-in-out infinite alternate}
@keyframes dye{0%{background:#E7D8C9}50%{background:#DCE2D3}100%{background:#EFE1D5}}
.cone{position:absolute;left:31%;top:24%;width:36%;height:26%;background:linear-gradient(160deg,#FBF8F2,#D8C3AF);clip-path:polygon(0 0,100% 0,74% 100%,26% 100%);box-shadow:0 6px 12px rgba(34,33,31,.18)}
.carafe{position:absolute;left:26%;top:48%;width:46%;height:33%;border-radius:10px 10px 20px 20px;background:linear-gradient(160deg,rgba(251,248,242,.95),rgba(180,85,45,.3));border:1px solid rgba(255,255,255,.7);animation:float 5s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-4px)}}
.cup{position:absolute;right:12%;bottom:12%;width:21%;height:15%;border-radius:4px 4px 9px 9px;background:linear-gradient(160deg,#FBF8F2,#5D6B4B)}
h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(20px,5.2vw,27px);line-height:1;margin:0 0 4px;letter-spacing:-.02em}
.price{font-size:13px;font-weight:700;margin:4px 0 6px}
.sw{display:flex;gap:5px;margin-bottom:7px}
.sw i{width:15px;height:15px;border-radius:50%;display:block;border:2px solid #FBF8F2;box-shadow:0 0 0 1px #D8CFC4}
.sw i:nth-child(1){background:#B4552D;animation:ring 6s infinite}
.sw i:nth-child(2){background:#5D6B4B;animation:ring 6s infinite 2s}
.sw i:nth-child(3){background:#E7D8C9;animation:ring 6s infinite 4s}
@keyframes ring{0%,30%{box-shadow:0 0 0 2px #22211F}31%,100%{box-shadow:0 0 0 1px #D8CFC4}}
.btn{background:#22211F;color:#FBF8F2;font-size:8px;font-weight:600;padding:8px 0;border-radius:99px;text-align:center;position:relative;overflow:hidden}
.btn:after{content:"";position:absolute;top:0;left:-50%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:sheen 3s ease-out infinite}
@keyframes sheen{0%{left:-50%}35%,100%{left:130%}}
.notes{font-size:7px;color:#7A746B;line-height:1.6;margin-top:6px}
</style>
<div class="scene">
<div class="nav"><b>Ritual Supply</b><span>Brew guide · Cart (1)</span></div>
<div class="hero">
<div class="gal"><div class="cone"></div><div class="carafe"></div><div class="cup"></div></div>
<div><h1>The Morning Set</h1><div class="price">$128</div><div class="sw"><i></i><i></i><i></i></div><div class="btn">Add to cart — $128</div><div class="notes">Hand-thrown ceramic pour-over set. Free carbon-neutral shipping over $75.</div></div>
</div>
</div>`,

  "clearwater-money": `<style>
.scene{background:#F4F7F6;color:#10201F;padding:13px 15px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#5E7370}
.nav b{color:#0B3B3C;font-size:11px;display:flex;align-items:center;gap:4px}
.nav b i{width:8px;height:10px;border-radius:0 8px 8px 8px;background:#0B3B3C;display:inline-block;transform:rotate(45deg)}
.nav span{background:#FF6B57;color:#fff;padding:4px 9px;border-radius:99px;font-size:7px;font-weight:700}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:12px;align-items:center}
.eye{font-size:7px;letter-spacing:.14em;text-transform:uppercase;color:#0B3B3C;font-weight:700}
h1{margin:4px 0;font-size:clamp(21px,5.6vw,28px);line-height:1.01;letter-spacing:-.035em;font-weight:700}
h1 em{font-style:normal;background:linear-gradient(#B9F5D8,#B9F5D8) no-repeat 0 88%/100% 38%;animation:hi 3s ease-out infinite alternate}
@keyframes hi{to{background-size:100% 62%}}
p{font-size:8px;color:#5E7370;line-height:1.5;margin:5px 0 8px}
.cta{display:inline-block;background:#FF6B57;color:#fff;font-size:8px;font-weight:700;padding:6px 11px;border-radius:99px}
.card{background:#0B3B3C;color:#F4F7F6;border-radius:12px;padding:10px;box-shadow:0 16px 26px rgba(11,59,60,.25);animation:float 7s ease-in-out infinite alternate;position:relative;overflow:hidden}
@keyframes float{to{transform:translateY(-6px)}}
.card small{font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:#B9F5D8;font-weight:700}
.amount{font-size:clamp(19px,5.2vw,26px);font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums;margin:3px 0 2px;font-family:ui-monospace,monospace}
.card svg{width:100%;height:38px;display:block}
.line{fill:none;stroke:#B9F5D8;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:180;stroke-dashoffset:180;animation:draw 3.6s ease-out .3s infinite}
@keyframes draw{0%{stroke-dashoffset:180}45%,100%{stroke-dashoffset:0}}
.mini{display:flex;gap:8px;font-size:7px;color:#9FC9C2;margin-top:4px}
.mini b{display:block;color:#F4F7F6;font-size:9px;font-family:ui-monospace,monospace}
</style>
<div class="scene">
<div class="nav"><b><i></i>Clearwater</b><span>Open an account</span></div>
<div class="hero">
<div><div class="eye">Round-ups, but useful</div><h1>Small change, <em>quietly</em> working.</h1><p>Save automatically with every purchase. 4.6% APY, no monthly fee.</p><div class="cta">Get early access</div></div>
<div class="card"><small>Vault balance</small><div class="amount" id="amt">$0.00</div><svg viewBox="0 0 150 38"><path class="line" d="M2 31 C18 30 26 24 40 25 C56 26 62 17 78 18 C94 19 102 10 118 9 C132 8 140 4 148 2"/></svg><div class="mini"><span>This month<b>+$284</b></span><span>Round-ups<b>128</b></span><span>Goal<b>78%</b></span></div></div>
</div>
<script>
(function(){var el=document.getElementById('amt'),t0=performance.now(),dur=1300;function tick(now){var p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);el.textContent='$'+(12480*e).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);})();
</script>
</div>`,

  "wayline-travel": `<style>
.scene{background:#F1E7D7;color:#14232A;padding:13px 15px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#5B6B70}
.nav b{font-family:Georgia,serif;font-size:12px;color:#0E4D64}
.nav span{background:#F4B942;color:#14232A;padding:4px 9px;border-radius:99px;font-size:7px;font-weight:700}
.hero{display:grid;grid-template-columns:1fr 1.12fr;gap:11px;margin-top:12px;align-items:center}
.eye{font-size:7px;letter-spacing:.14em;text-transform:uppercase;color:#0E4D64;font-weight:700}
h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(26px,7.2vw,38px);line-height:.93;letter-spacing:-.03em;margin:5px 0 0}
p{font-size:8px;color:#41575E;line-height:1.5;margin:6px 0 8px;max-width:90%}
.cta{display:inline-block;background:#F4B942;color:#14232A;font-size:8px;font-weight:700;padding:6px 11px;border-radius:99px}
.map{background:#FFFDF8;border-radius:13px;padding:8px;box-shadow:0 12px 24px rgba(14,77,100,.14);animation:float 7s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-5px)}}
.map svg{display:block;width:100%;height:auto}
.route{fill:none;stroke:#E56B4A;stroke-width:2;stroke-linecap:round;stroke-dasharray:6 5;animation:dash 1.8s linear infinite}
@keyframes dash{to{stroke-dashoffset:-22}}
.pin{animation:pop .6s cubic-bezier(.34,1.56,.64,1) both}
.pin:nth-of-type(2){animation-delay:.25s}.pin:nth-of-type(3){animation-delay:.5s}.pin:nth-of-type(4){animation-delay:.75s}
@keyframes pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}
</style>
<div class="scene">
<div class="nav"><b>Wayline</b><span>Plan my trip</span></div>
<div class="hero">
<div><div class="eye">Small groups · 8 max</div><h1>Go the long way.</h1><p>Rail, coast and slow mornings across Portugal, Spain and Morocco.</p><div class="cta">Find a route →</div></div>
<div class="map"><svg viewBox="0 0 180 120"><rect width="180" height="120" rx="8" fill="#CFE3E8"/><path d="M0 24 C40 16 66 34 96 26 C132 16 154 32 180 22 L180 120 L0 120Z" fill="#EADFCB"/><path d="M128 20 C140 34 136 54 150 66 C160 76 154 96 170 104 L180 108 L180 30Z" fill="#EADFCB"/><path id="route" class="route" d="M26 92 C42 70 52 54 70 58 C90 62 96 36 118 40 C132 42 142 26 156 22"/><circle r="4" fill="#E56B4A"><animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto"><mpath href="#route"/></animateMotion></circle><g class="pin"><circle cx="26" cy="92" r="5" fill="#F4B942" stroke="#FFFDF8" stroke-width="1.5"/><circle cx="26" cy="92" r="1.6" fill="#14232A"/></g><g class="pin"><circle cx="70" cy="58" r="5" fill="#F4B942" stroke="#FFFDF8" stroke-width="1.5"/><circle cx="70" cy="58" r="1.6" fill="#14232A"/></g><g class="pin"><circle cx="118" cy="40" r="5" fill="#F4B942" stroke="#FFFDF8" stroke-width="1.5"/><circle cx="118" cy="40" r="1.6" fill="#14232A"/></g><g class="pin"><circle cx="156" cy="22" r="5" fill="#F4B942" stroke="#FFFDF8" stroke-width="1.5"/><circle cx="156" cy="22" r="1.6" fill="#14232A"/></g></svg></div>
</div>
</div>`,

  "maison-rive": `<style>
.scene{background:#F2EEE8;color:#111111}
.hero{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 52% 58%,#E4C7C1 0%,#B98C87 26%,#6E1F2A 58%,#2A0C11 100%)}
.figure{position:absolute;left:50%;top:54%;width:19%;height:52%;margin-left:-9.5%;margin-top:-26%;border-radius:50% 50% 12% 12%/38% 38% 10% 10%;background:linear-gradient(170deg,#F1DAD3 0%,#C99A8E 45%,#6E1F2A 100%);opacity:.85;box-shadow:0 18px 40px rgba(17,17,17,.3)}
.curtain{position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,#6E1F2A 0 14px,#58151f 14px 24px,#7d2533 24px 40px);box-shadow:0 0 40px rgba(0,0,0,.35)}
.cl{left:0;transform:translateX(-100%);animation:openL 6s cubic-bezier(.77,0,.18,1) infinite}
.cr{right:0;transform:translateX(100%);animation:openR 6s cubic-bezier(.77,0,.18,1) infinite}
@keyframes openL{0%,8%{transform:translateX(0)}34%,100%{transform:translateX(-100%)}}
@keyframes openR{0%,8%{transform:translateX(0)}34%,100%{transform:translateX(100%)}}
.nav{position:absolute;left:0;right:0;top:8%;display:flex;justify-content:space-between;align-items:center;padding:0 6%;font-size:7px;letter-spacing:.16em;text-transform:uppercase;color:#F2EEE8;z-index:3}
.nav b{font-family:Georgia,serif;font-size:10px;letter-spacing:.24em;font-weight:400}
.meta{position:absolute;left:6%;top:42%;font-size:7px;letter-spacing:.2em;text-transform:uppercase;color:#F2EEE8;z-index:2}
h1{position:absolute;left:6%;bottom:13%;margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(28px,7.8vw,40px);line-height:.9;letter-spacing:-.02em;color:#F2EEE8;z-index:2;max-width:62%;animation:rise 1s cubic-bezier(.16,1,.3,1) .5s both}
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.link{position:absolute;right:6%;bottom:13%;font-size:8px;color:#B79A5B;border-bottom:1px solid #B79A5B;padding-bottom:2px;z-index:2}
</style>
<div class="scene">
<div class="hero"><div class="figure"></div></div>
<div class="nav"><span>Collection</span><b>MAISON RIVE</b><span>Journal</span></div>
<div class="meta">Spring / Summer 26</div>
<h1>Cut for the long evening.</h1>
<div class="link">View the 12 looks →</div>
<div class="curtain cl"></div><div class="curtain cr"></div>
</div>`,

  "pulseboard": `<style>
.scene{background:#0F1115;color:#E9ECF2;padding:9px 10px 9px 34px;font-size:7px}
.rail{position:absolute;left:0;top:0;bottom:0;width:26px;background:#0B0D11;border-right:1px solid #262A34;display:flex;flex-direction:column;align-items:center;gap:9px;padding-top:9px}
.rail i{width:12px;height:12px;border-radius:4px;background:#1D212A;display:block;position:relative}
.rail i:first-child{background:#5EEAD4}
.rail i:nth-child(2){background:#5EEAD4;margin-top:14px}
.rail i:nth-child(2):after{content:"";position:absolute;left:-9px;top:3px;width:2px;height:8px;background:#5EEAD4;border-radius:2px}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px}
.top b{font-size:10px;font-weight:600}
.top span{font-family:ui-monospace,monospace;font-size:6px;color:#8D95A5;background:#1D212A;padding:3px 6px;border-radius:5px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.k{background:#171A21;border:1px solid #262A34;border-radius:6px;padding:5px 6px}
.k small{display:block;font-size:5.5px;color:#8D95A5;letter-spacing:.08em;text-transform:uppercase}
.k b{display:block;font-size:11px;font-family:ui-monospace,monospace;font-weight:500;margin:2px 0 1px}
.k em{font-style:normal;font-size:5.5px;color:#5EEAD4}
.k em.dn{color:#FB7185}
.grid{display:grid;grid-template-columns:1.6fr 1fr;gap:5px;margin-top:5px;height:92px}
.panel{background:#171A21;border:1px solid #262A34;border-radius:6px;padding:6px;position:relative;overflow:hidden}
.panel h4{margin:0 0 3px;font-size:6.5px;font-weight:600;color:#E9ECF2}
.line{fill:none;stroke:#5EEAD4;stroke-width:1.5;stroke-linecap:round;stroke-dasharray:190;stroke-dashoffset:190;animation:draw 2.8s ease-out .3s infinite}
@keyframes draw{0%{stroke-dashoffset:190}55%,100%{stroke-dashoffset:0}}
.panel svg{width:100%;height:56px;display:block;overflow:visible}
.donut{width:44px;height:44px;display:block;margin:4px auto 0;transform:rotate(-90deg)}
.donut circle{fill:none;stroke-width:7}
.seg1{stroke:#5EEAD4;stroke-dasharray:46 100;stroke-dashoffset:46;animation:d1 2.4s ease-out .4s infinite}
.seg2{stroke:#A78BFA;stroke-dasharray:38 100;stroke-dashoffset:38;animation:d2 2.4s ease-out .6s infinite}
@keyframes d1{0%{stroke-dashoffset:46}50%,100%{stroke-dashoffset:0}}
@keyframes d2{0%{stroke-dashoffset:38}50%,100%{stroke-dashoffset:0}}
.legend{display:flex;justify-content:center;gap:5px;font-size:5.5px;color:#8D95A5;margin-top:3px}
.legend i{display:inline-block;width:4px;height:4px;border-radius:50%;margin-right:2px}
.live{position:absolute;right:6px;top:7px;width:5px;height:5px;border-radius:50%;background:#5EEAD4;animation:ping 1.8s ease-out infinite}
@keyframes ping{0%{box-shadow:0 0 0 0 rgba(94,234,212,.6)}100%{box-shadow:0 0 0 7px rgba(94,234,212,0)}}
</style>
<div class="scene">
<div class="rail"><i></i><i></i><i></i><i></i></div>
<div class="top"><b>Overview</b><span>Last 30 days ▾</span></div>
<div class="kpis">
<div class="k"><small>MRR</small><b>$84,200</b><em>▲ 8.4%</em></div>
<div class="k"><small>Accounts</small><b>1,284</b><em>▲ 3.1%</em></div>
<div class="k"><small>Churn</small><b>2.1%</b><em class="dn">▼ 0.4%</em></div>
<div class="k"><small>Trial → paid</small><b>18.6%</b><em>▲ 1.2%</em></div>
</div>
<div class="grid">
<div class="panel"><h4>Revenue pulse</h4><svg viewBox="0 0 180 52"><path d="M0 42 C18 40 24 30 38 32 C54 34 60 22 76 24 C92 26 100 14 116 16 C132 18 140 8 156 9 C168 10 174 5 180 4 L180 52 L0 52Z" fill="rgba(94,234,212,.12)"/><path class="line" d="M0 42 C18 40 24 30 38 32 C54 34 60 22 76 24 C92 26 100 14 116 16 C132 18 140 8 156 9 C168 10 174 5 180 4"/></svg></div>
<div class="panel"><h4>Plan mix</h4><div class="live"></div><svg class="donut" viewBox="0 0 40 40"><circle cx="20" cy="20" r="15.9" stroke="#262A34"/><circle class="seg1" cx="20" cy="20" r="15.9"/><circle class="seg2" cx="20" cy="20" r="15.9" stroke-dashoffset="-46"/></svg><div class="legend"><span><i style="background:#5EEAD4"></i>Starter</span><span><i style="background:#A78BFA"></i>Growth</span></div></div>
</div>
</div>`,

  "field-notes-quarterly": `<style>
.scene{background:#F4EFE6;color:#1A1815;padding:10px 16px}
.prog{position:absolute;left:0;top:0;height:2px;background:#B4492A;animation:prog 6s ease-in-out infinite alternate}
@keyframes prog{from{width:4%}to{width:72%}}
.mast{display:flex;justify-content:space-between;align-items:center;font-size:6px;letter-spacing:.16em;text-transform:uppercase;color:#6B6257;border-bottom:1px solid #D8D0C2;padding-bottom:5px}
.mast b{font-family:Georgia,serif;font-size:9px;letter-spacing:.14em;color:#1A1815;font-weight:600}
.tag{text-align:center;margin-top:9px;font-size:6px;letter-spacing:.14em;text-transform:uppercase;color:#B4492A;font-weight:700}
h1{text-align:center;font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:clamp(22px,6vw,30px);line-height:1.02;letter-spacing:-.02em;margin:4px 0}
.hero{height:32px;border-radius:3px;margin:2px 0 9px;background:linear-gradient(100deg,#B4492A 0%,#D99A6C 34%,#4E5A3A 68%,#E7DCCB 100%);background-size:200% 100%;animation:pan 8s ease-in-out infinite alternate}
@keyframes pan{to{background-position:100% 0}}
.body{display:grid;grid-template-columns:1fr 1.05fr;gap:12px;font-family:Georgia,serif;font-size:8px;line-height:1.65;color:#2B2723}
.drop{float:left;font-size:27px;line-height:.78;font-weight:700;color:#B4492A;margin:2px 4px 0 0}
.pull{font-family:Georgia,serif;font-style:italic;font-size:11px;line-height:1.25;border-left:2px solid #B4492A;padding-left:7px;color:#1A1815}
.pull small{display:block;font-style:normal;font-family:ui-monospace,monospace;font-size:5.5px;letter-spacing:.1em;text-transform:uppercase;color:#6B6257;margin-top:3px}
</style>
<div class="scene">
<div class="prog"></div>
<div class="mast"><span>Issue 12</span><b>Field Notes Quarterly</b><span>Subscribe</span></div>
<div class="tag">Essay · Issue 12 · 9 min read</div>
<h1>The Quiet Craft of Looking Twice</h1>
<div class="hero"></div>
<div class="body">
<div><span class="drop">T</span>here is a kind of attention that only arrives on the second look. The first pass names things. The second pass notices how the light falls between them, and what the room is trying not to say.</div>
<div><div class="pull">"Slow looking is not a luxury. It is the first draft of every good decision."<small>From the essay</small></div></div>
</div>
</div>`,

  "velocity-titles": `<style>
.scene{background:#050505;color:#FAFAFA}
.cross{position:absolute;left:0;right:0;top:46%;height:1px;background:#D8FF3E;opacity:.7;animation:snap 5.2s steps(1) infinite}
.crossv{position:absolute;top:0;bottom:0;left:38%;width:1px;background:#D8FF3E;opacity:.5;animation:snapv 5.2s steps(1) infinite}
@keyframes snap{0%{top:30%}22%{top:52%}44%{top:38%}66%{top:60%}88%{top:44%}100%{top:30%}}
@keyframes snapv{0%{left:22%}25%{left:62%}50%{left:34%}75%{left:72%}100%{left:22%}}
.lines{position:absolute;left:6%;top:18%;right:6%}
.mask{overflow:hidden}
.mask span{display:block;font-family:Impact,'Arial Black',sans-serif;font-size:clamp(46px,14vw,70px);line-height:.84;letter-spacing:-.01em;color:#FAFAFA;animation:5.2s cubic-bezier(.76,0,.24,1) infinite}
.m1 span{animation-name:k1}.m2 span{animation-name:k2;color:#D8FF3E}.m3 span{animation-name:k3}
@keyframes k1{0%,4%{transform:translateX(-110%)}12%,72%{transform:translateX(0)}86%,100%{transform:translateX(110%)}}
@keyframes k2{0%,8%{transform:translateY(110%)}18%,72%{transform:translateY(0)}86%,100%{transform:translateY(-110%)}}
@keyframes k3{0%,12%{transform:translateX(110%)}22%,72%{transform:translateX(0)}86%,100%{transform:translateX(-110%)}}
.flash{position:absolute;left:0;right:0;height:6px;background:#FF3B6B;opacity:0;animation:flash 5.2s linear infinite}
@keyframes flash{0%,20%{top:-8px;opacity:0}21%{top:10%;opacity:.9}22%{opacity:0}36%{top:88%;opacity:0}37%{top:70%;opacity:.8}38%,100%{opacity:0}}
.meta{position:absolute;left:6%;right:6%;bottom:8%;display:flex;justify-content:space-between;font-family:ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#C7C9D1;text-transform:uppercase}
.scene:hover .mask span,.scene:hover .flash,.scene:hover .cross,.scene:hover .crossv{animation-play-state:paused}
</style>
<div class="scene">
<div class="cross"></div><div class="crossv"></div><div class="flash"></div>
<div class="lines"><div class="mask m1"><span>MAKE</span></div><div class="mask m2"><span>IT</span></div><div class="mask m3"><span>MOVE</span></div></div>
<div class="meta"><span>Title sequences · Film &amp; streaming</span><span>Reel 2026 — 01:12</span></div>
</div>`,

  "loop-parade": `<style>
.scene{background:#F1EEE6;color:#141414;padding:11px 0}
.head{padding:0 16px;display:flex;justify-content:space-between;align-items:baseline}
.head b{font-size:8px;letter-spacing:.1em;text-transform:uppercase;color:#141414}
.head span{font-family:ui-monospace,monospace;font-size:6px;color:#7A756C;letter-spacing:.08em}
h1{margin:5px 16px 0;font-size:clamp(22px,6vw,30px);line-height:.98;letter-spacing:-.045em;font-weight:800;max-width:70%}
.rows{margin-top:11px;display:flex;flex-direction:column;gap:8px}
.row{overflow:hidden}
.track{display:flex;gap:8px;width:max-content;animation:left 22s linear infinite}
.row.b .track{animation:right 26s linear infinite}
.row:hover .track{animation-play-state:paused}
@keyframes left{to{transform:translateX(calc(-50% - 4px))}}
@keyframes right{from{transform:translateX(calc(-50% - 4px))}to{transform:translateX(0)}}
.card{width:92px;height:56px;border-radius:9px;position:relative;overflow:hidden;flex-shrink:0}
.card b{position:absolute;left:6px;bottom:5px;font-size:7px;color:#fff;font-weight:600;z-index:2}
.c1{background:#FF6B2C}.c2{background:#2E5BFF}.c3{background:#FFE9A8}.c4{background:#D9E4FF}.c5{background:#141414}.c6{background:#FF6B2C}
.card i{position:absolute;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.85);top:10px;left:14px;animation:bob 2.6s ease-in-out infinite}
.card:nth-child(2n) i{background:#FFE9A8;left:44px;animation-duration:3.2s;animation-direction:alternate-reverse}
.card:nth-child(3n) i{border-radius:4px;transform:rotate(20deg);background:#2E5BFF}
.c3 i,.c4 i{background:#FF6B2C}
@keyframes bob{50%{transform:translate(22px,10px) scale(1.25)}}
.card:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(60deg,rgba(255,255,255,.1) 0 2px,transparent 2px 9px)}
</style>
<div class="scene">
<div class="head"><b>Loop Parade</b><span>24 loops · 2024–2026</span></div>
<h1>Small films that never end.</h1>
<div class="rows">
<div class="row a"><div class="track">
<div class="card c1"><i></i><b>Ember</b></div><div class="card c2"><i></i><b>Orbit</b></div><div class="card c3"><i></i><b>Butter</b></div><div class="card c4"><i></i><b>Mist</b></div><div class="card c5"><i></i><b>Noir</b></div><div class="card c6"><i></i><b>Sun</b></div>
<div class="card c1"><i></i><b>Ember</b></div><div class="card c2"><i></i><b>Orbit</b></div><div class="card c3"><i></i><b>Butter</b></div><div class="card c4"><i></i><b>Mist</b></div><div class="card c5"><i></i><b>Noir</b></div><div class="card c6"><i></i><b>Sun</b></div>
</div></div>
<div class="row b"><div class="track">
<div class="card c4"><i></i><b>Wisp</b></div><div class="card c6"><i></i><b>Tangerine</b></div><div class="card c5"><i></i><b>Spotlight</b></div><div class="card c2"><i></i><b>Cobalt</b></div><div class="card c3"><i></i><b>Halo</b></div><div class="card c1"><i></i><b>Pulse</b></div>
<div class="card c4"><i></i><b>Wisp</b></div><div class="card c6"><i></i><b>Tangerine</b></div><div class="card c5"><i></i><b>Spotlight</b></div><div class="card c2"><i></i><b>Cobalt</b></div><div class="card c3"><i></i><b>Halo</b></div><div class="card c1"><i></i><b>Pulse</b></div>
</div></div>
</div>
</div>`,

  "beacon-ops": `<style>
.scene{background:#0B1220;color:#E6F1FF;padding:13px 15px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#A9B7CE}
.nav b{color:#E6F1FF;font-size:10px;display:flex;align-items:center;gap:4px}
.nav b i{width:6px;height:6px;border-radius:50%;background:#FFB020;display:inline-block;animation:ping 1.6s ease-out infinite}
@keyframes ping{0%{box-shadow:0 0 0 0 rgba(255,176,32,.6)}100%{box-shadow:0 0 0 7px rgba(255,176,32,0)}}
.nav span{background:#FFB020;color:#0B1220;padding:4px 9px;border-radius:99px;font-size:7px;font-weight:700}
.hero{display:grid;grid-template-columns:1fr 1.05fr;gap:11px;margin-top:12px;align-items:center}
h1{margin:0;font-size:clamp(19px,5vw,25px);line-height:1.06;letter-spacing:-.035em;font-weight:800}
p{font-size:8px;color:#A9B7CE;line-height:1.5;margin:6px 0 0}
.card{background:#111B2E;border:1px solid #1E293B;border-radius:10px;padding:8px;position:relative;animation:float 7s ease-in-out infinite alternate}
@keyframes float{to{transform:translateY(-5px)}}
.card head{display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:6.5px;color:#A9B7CE;margin-bottom:6px}
.sev{background:rgba(255,176,32,.15);color:#FFB020;padding:2px 5px;border-radius:4px;font-size:6px;font-weight:700}
.ev{position:relative;padding:0 0 6px 13px;font-size:7px;color:#A9B7CE;opacity:.3;animation:ev 8s linear infinite}
.ev:before{content:"";position:absolute;left:2px;top:2px;width:5px;height:5px;border-radius:50%;background:#38BDF8}
.ev:after{content:"";position:absolute;left:4px;top:9px;bottom:-3px;width:1px;background:#1E293B}
.ev:last-child:after{display:none}
.ev b{color:#E6F1FF;display:block;font-weight:600;font-size:7.5px}
.ev small{font-family:ui-monospace,monospace;font-size:5.5px;color:#64748B}
.ev:nth-child(2){animation-delay:1.8s}.ev:nth-child(3){animation-delay:3.6s}.ev:nth-child(4){animation-delay:5.4s}
@keyframes ev{0%,10%{opacity:.3}16%,88%{opacity:1}94%,100%{opacity:.3}}
.toast{position:absolute;right:-4px;bottom:-10px;background:#0F172A;border:1px solid #1E293B;color:#E6F1FF;font-size:6.5px;padding:5px 7px;border-radius:6px;display:flex;align-items:center;gap:4px;animation:toast 8s ease-in-out infinite;box-shadow:0 8px 18px rgba(0,0,0,.35)}
.toast i{width:5px;height:5px;border-radius:50%;background:#34D399;display:inline-block}
@keyframes toast{0%,62%{opacity:0;transform:translateY(8px)}72%,92%{opacity:1;transform:none}100%{opacity:0;transform:translateY(8px)}}
</style>
<div class="scene">
<div class="nav"><b><i></i>Beacon Ops</b><span>Start free</span></div>
<div class="hero">
<div><h1>When it breaks, everyone sees the same truth.</h1><p>Incident timelines, escalation and postmortems for on-call teams.</p></div>
<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span style="font-family:ui-monospace,monospace;font-size:6.5px;color:#A9B7CE">#482 Payments API latency</span><span class="sev">SEV-2</span></div>
<div class="ev"><b>Detected</b><small>09:41</small></div><div class="ev"><b>Acked by Priya</b><small>09:42</small></div><div class="ev"><b>Mitigated</b><small>09:52</small></div><div class="ev"><b>Resolved</b><small>10:04</small></div>
<div class="toast"><i></i>Postmortem drafted automatically</div></div>
</div>
</div>`,

  "atelier-loom": `<style>
.scene{background:#EFE6DA;color:#1D1713;padding:12px 15px}
.ticker{position:absolute;left:0;right:0;top:0;height:20px;background:#3E2A20;color:#FBF7F0;font-size:7px;letter-spacing:.14em;display:flex;align-items:center;overflow:hidden}
.ticker div{display:flex;gap:14px;white-space:nowrap;animation:mar 16s linear infinite}
@keyframes mar{to{transform:translateX(-50%)}}
.nav{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:8px;color:#7A6B5F}
.nav b{font-family:Georgia,serif;font-size:11px;color:#3E2A20;font-weight:600}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:8px;margin-top:9px;align-items:center}
.eye{font-size:6.5px;letter-spacing:.16em;text-transform:uppercase;color:#3E2A20;font-weight:700}
h1{font-family:Georgia,'Times New Roman',serif;font-weight:500;font-size:clamp(24px,6.8vw,34px);line-height:.93;letter-spacing:-.03em;margin:4px 0 5px;color:#3E2A20}
p{font-size:8px;line-height:1.5;color:#5E4E42;margin:0 0 8px;max-width:92%}
.cta{display:inline-block;background:#3E2A20;color:#FBF7F0;font-size:7.5px;font-weight:700;padding:6px 11px;border-radius:99px}
.stage{position:relative;height:128px}
.fan{position:absolute;width:68px;height:92px;border-radius:10px;background:#FBF7F0;border:1px solid #DED2C3;box-shadow:0 10px 20px rgba(62,42,32,.16);overflow:hidden;padding:7px;font-size:7px;display:flex;flex-direction:column;justify-content:space-between}
.fan:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(62,42,32,.07) 0 2px,transparent 2px 5px);pointer-events:none}
.f1{left:2%;top:14px;transform:rotate(-9deg);background:#E7DACB;animation:fan1 .9s cubic-bezier(.16,1,.3,1) both}
.f3{right:2%;top:16px;transform:rotate(9deg);background:#E7DACB;animation:fan3 .9s cubic-bezier(.16,1,.3,1) .18s both}
.f2{left:50%;top:4px;margin-left:-37px;z-index:2;animation:fan2 .9s cubic-bezier(.16,1,.3,1) .09s both;background:#C97B5A}
@keyframes fan1{from{opacity:0;transform:translateY(26px) rotate(0)}to{opacity:1;transform:rotate(-9deg)}}
@keyframes fan2{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes fan3{from{opacity:0;transform:translateY(26px) rotate(0)}to{opacity:1;transform:rotate(9deg)}}
.f2{animation:fan2 .9s cubic-bezier(.16,1,.3,1) .09s both,fade 4.5s ease-in-out 1s infinite alternate}
@keyframes fade{0%{filter:hue-rotate(0)}50%{filter:hue-rotate(50deg) saturate(.75)}100%{filter:hue-rotate(110deg) saturate(.6)}}
.fan b{font-family:ui-monospace,monospace;font-size:6px;letter-spacing:.08em;position:relative;z-index:1}
.sw{position:absolute;left:50%;bottom:-2px;transform:translateX(-50%);display:flex;gap:5px;z-index:3}
.sw i{width:12px;height:12px;border-radius:50%;display:block;border:2px solid #EFE6DA}
.sw i:nth-child(1){background:#EFE6DA}.sw i:nth-child(2){background:#A9B79A}.sw i:nth-child(3){background:#C97B5A}.sw i:nth-child(4){background:#3E2A20}
</style>
<div class="scene">
<div class="ticker"><div><span>MADE TO ORDER IN 10 DAYS</span><span>NATURAL YARNS</span><span>FREE REPAIRS FOR LIFE</span><span>MADE TO ORDER IN 10 DAYS</span><span>NATURAL YARNS</span><span>FREE REPAIRS FOR LIFE</span></div></div>
<div class="nav"><b>Atelier Loom</b><span>Knitwear · Yarns · Cart (0)</span></div>
<div class="hero">
<div><div class="eye">Small-batch knitwear</div><h1>Knit to keep, not to replace.</h1><p>Made to order in natural yarns. Choose a colour, we knit, it ships in ten days.</p><div class="cta">Shop sweaters →</div></div>
<div class="stage"><div class="fan f1"><b>THE EVERYDAY</b></div><div class="fan f2"><b>$190 · SAGE</b></div><div class="fan f3"><b>12-GAUGE</b></div><div class="sw"><i></i><i></i><i></i><i></i></div></div>
</div>
</div>`,
};
