/** Mini live previews for prompts 1-13. Each scene is a self-contained HTML fragment. */
export const SCENES_A: Record<string, string> = {
  "tidal-title": `<style>
.scene{background:#F2EDE3;color:#12110F}
.eyebrow{position:absolute;left:5%;top:9%;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#1F4D46;font-weight:700}
.line{position:absolute;left:5%;width:94%;overflow:hidden;font-family:Georgia,'Times New Roman',serif;font-size:clamp(36px,10.4vw,54px);line-height:.88;letter-spacing:-.04em}
.line>span{display:block;transform:translateY(112%);animation:rise .9s cubic-bezier(.16,1,.3,1) forwards}
.l1{top:23%}.l2{top:38.5%}.l3{top:54%}
.l2>span{animation-delay:.09s}.l3>span{animation-delay:.18s}
@keyframes rise{to{transform:translateY(0)}}
.pill{position:absolute;right:6%;top:34%;background:#E2603F;color:#fff;font-size:10px;font-weight:700;padding:7px 12px;border-radius:99px;animation:fade .7s ease-out .55s both}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.waves{position:absolute;left:0;bottom:0;width:100%;height:23%}
.w1{animation:drift 7s ease-in-out infinite alternate}
.w2{animation:drift 11s ease-in-out infinite alternate-reverse}
@keyframes drift{from{transform:translateX(-3%)}to{transform:translateX(3%)}}
</style>
<div class="scene">
<div class="eyebrow">Est. 2011 · Coastal architecture</div>
<div class="line l1"><span>Tides</span></div>
<div class="line l2"><span>that build</span></div>
<div class="line l3"><span>slowly.</span></div>
<div class="pill">Start a project →</div>
<svg class="waves" viewBox="0 0 360 70" preserveAspectRatio="none"><path class="w1" fill="#D9D2C4" d="M-20 34 C40 4 100 62 160 34 C220 6 280 60 380 30 L380 80 L-20 80Z"/><path class="w2" fill="#1F4D46" opacity=".88" d="M-20 46 C50 20 110 72 170 46 C230 20 300 68 380 44 L380 80 L-20 80Z"/></svg>
</div>`,

  "lantern-hero": `<style>
.scene{background:#0B0B0D;color:#F5E9D6}
.glow{position:absolute;left:var(--x,72%);top:var(--y,40%);width:330px;height:330px;margin:-165px 0 0 -165px;border-radius:50%;background:radial-gradient(circle,rgba(242,166,90,.4),rgba(242,166,90,.12) 42%,transparent 68%);animation:pulse 4.5s ease-in-out infinite alternate;pointer-events:none}
@keyframes pulse{from{transform:scale(1)}to{transform:scale(1.05)}}
.top{position:absolute;left:6%;right:6%;top:7%;display:flex;justify-content:space-between;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#F2A65A}
.copy{position:absolute;left:6%;top:21%;bottom:8%;display:flex;flex-direction:column;align-items:flex-start}
h1{margin:0;font-family:Georgia,'Times New Roman',serif;font-size:clamp(30px,8vw,44px);line-height:.92;font-weight:500;letter-spacing:-.02em}
p{margin:9px 0 0;width:88%;max-width:190px;font-size:10px;line-height:1.55;color:#C9B9A0}
.cta{margin-top:auto;background:#F2A65A;color:#0B0B0D;font-size:10px;font-weight:700;padding:8px 13px;border-radius:99px;line-height:1.2}
.card{position:absolute;right:6%;top:27%;width:34%;background:#1B1B20;border:1px solid #6B4A2F;border-radius:12px;padding:12px;transform:rotate(-4deg);box-shadow:0 18px 40px rgba(0,0,0,.45);animation:lift 1s cubic-bezier(.16,1,.3,1) both}
@keyframes lift{from{opacity:0;transform:translateY(18px) rotate(-1deg)}to{opacity:1;transform:translateY(0) rotate(-4deg)}}
.card b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#F2A65A;margin-bottom:8px}
.row{display:flex;justify-content:space-between;font-size:10px;padding:5px 0;border-bottom:1px solid rgba(107,74,47,.5);color:#F5E9D6}
.row:last-child{border:0}
</style>
<div class="scene">
<div class="glow" id="glow"></div>
<div class="top"><span>Ember &amp; Rye</span><span>Open till midnight</span></div>
<div class="copy"><h1>Baked<br>after dark.</h1>
<p>Slow sourdough, wood-fired pastries and one warm light left on for the walk home.</p>
<div class="cta">Pre-order →</div></div>
<div class="card"><b>Tonight's menu</b><div class="row"><span>Country loaf</span><span>$9</span></div><div class="row"><span>Miso rye</span><span>$11</span></div><div class="row"><span>Burnt honey bun</span><span>$6</span></div></div>
<script>
var g=document.getElementById('glow');window.addEventListener('pointermove',function(e){g.style.setProperty('--x',e.clientX+'px');g.style.setProperty('--y',e.clientY+'px');});
</script>
</div>`,

  "sundial-studio": `<style>
.scene{background:#EDE8DD;color:#1A1916;padding:14px 18px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.1em;text-transform:uppercase}
.nav b{font-family:Georgia,serif;font-size:15px;letter-spacing:0}
.nav span{background:#1A1916;color:#EDE8DD;padding:5px 10px;border-radius:99px;font-size:9px}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:14px;margin-top:14px;align-items:center}
h1{margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(28px,7.4vw,38px);line-height:.96;letter-spacing:-.02em}
.meta{font-family:ui-monospace,monospace;font-size:9px;color:#6B6257;margin-top:8px;letter-spacing:.06em}
.frame{position:relative;aspect-ratio:4/3;border:2px solid #1A1916;border-radius:6px;overflow:hidden;background:linear-gradient(160deg,#B9CBD3 0%,#CFC7B9 48%,#8A8375 73%,#2A2823 100%);background-size:130% 130%;animation:drift 8s ease-in-out infinite alternate}
@keyframes drift{from{background-position:0% 0%}to{background-position:30% 20%}}
.tc{position:absolute;left:8px;bottom:7px;font-family:ui-monospace,monospace;font-size:9px;background:rgba(26,25,22,.78);color:#F7F3EB;padding:3px 6px;border-radius:4px;letter-spacing:.06em}
.reel{position:absolute;left:18px;right:18px;bottom:12px;display:flex;gap:8px}
.reel div{flex:1;height:30px;border-radius:5px;background:linear-gradient(135deg,#CFC7B9,#B8894A)}
.reel div:nth-child(2){background:linear-gradient(135deg,#B9CBD3,#1A1916)}
.reel div:nth-child(3){background:linear-gradient(135deg,#B8894A,#EDE8DD)}
</style>
<div class="scene">
<div class="nav"><b>Sundial</b><span>Commission a film</span></div>
<div class="hero">
<div><h1>Space,<br>filmed<br>slowly.</h1><div class="meta">ARCHITECTURE / LIGHT / 24FPS</div></div>
<div class="frame"><div class="tc" id="tc">00:00:00:00</div></div>
</div>
<div class="reel"><div></div><div></div><div></div></div>
<script>
var f=0,el=document.getElementById('tc');setInterval(function(){f++;var s=Math.floor(f/24),p=function(n){return String(n).padStart(2,'0')};el.textContent='00:00:'+p(s%60)+':'+p(f%24);},42);
</script>
</div>`,

  "moss-mercury": `<style>
.scene{background:#FBF6EA;color:#2E4B3A}
.ticker{position:absolute;left:0;right:0;top:0;height:24px;background:#2E4B3A;color:#FBF6EA;font-size:9px;letter-spacing:.14em;display:flex;align-items:center;overflow:hidden}
.ticker div{display:flex;gap:18px;white-space:nowrap;animation:mar 16s linear infinite}
@keyframes mar{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.nav{position:absolute;left:6%;right:6%;top:34px;display:flex;justify-content:space-between;font-size:10px;font-weight:700}
.nav span{background:#E4572E;color:#fff;padding:5px 10px;border-radius:99px;font-size:9px}
h1{position:absolute;left:6%;top:26%;margin:0;font-size:clamp(30px,8.6vw,44px);line-height:.94;letter-spacing:-.035em;font-weight:800;max-width:62%}
p{position:absolute;left:6%;top:62%;margin:0;font-size:10px;width:44%;color:#162019;line-height:1.5}
.cta{position:absolute;left:6%;bottom:12%;background:#E4572E;color:#fff;font-size:10px;font-weight:700;padding:8px 14px;border-radius:99px}
.plant{position:absolute;right:9%;bottom:10%;width:30%;height:62%}
.leaf{position:absolute;bottom:36%;left:42%;width:38px;height:58px;border-radius:100% 0 100% 0;background:#6FA36B;transform-origin:bottom center;animation:sway 5.5s ease-in-out infinite alternate}
.leaf:nth-child(2){transform-origin:bottom center;animation-duration:6.4s;animation-delay:.3s;background:#2E4B3A;left:30%;bottom:33%;transform:rotate(-18deg)}
.leaf:nth-child(3){animation-duration:7s;animation-delay:.6s;left:20%;bottom:30%;background:#8FBF86;transform:rotate(-32deg)}
@keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
.pot{position:absolute;left:28%;bottom:6%;width:46%;height:28%;background:#E4572E;border-radius:8px 8px 18px 18px}
.badge{position:absolute;right:-4%;top:4%;width:46px;height:46px;border-radius:50%;background:#F3E8B5;border:1.5px solid #2E4B3A;font-size:7px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;line-height:1.15;animation:spin 18s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
</style>
<div class="scene">
<div class="ticker"><div><span>FREE DELIVERY OVER $60</span><span>POT MATCHING INCLUDED</span><span>PLANTS THAT SURVIVE REAL LIFE</span><span>FREE DELIVERY OVER $60</span><span>POT MATCHING INCLUDED</span><span>PLANTS THAT SURVIVE REAL LIFE</span></div></div>
<div class="nav"><span style="background:none;color:#2E4B3A;padding:0;font-size:11px">Moss &amp; Mercury</span><span>Choose a plant</span></div>
<h1>A little wild, delivered.</h1>
<p>Easy plants, matched pots and a care card that tells you the truth.</p>
<div class="cta">Build my box →</div>
<div class="plant"><div class="leaf"></div><div class="leaf"></div><div class="leaf"></div><div class="pot"></div><div class="badge">14-DAY PROMISE</div></div>
</div>`,

  "signal-garden": `<style>
.scene{background:#0E1F1A;color:#B8F2D0;padding:14px 16px}
h2{margin:0;font-size:clamp(18px,4.6vw,24px);letter-spacing:-.03em;font-weight:700;color:#F4F1E8}
.sub{font-size:9px;color:#8FA9A1;margin-top:3px}
.grid{display:grid;grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:7px;margin-top:12px;height:140px}
.c{background:#1A2E28;border:1px solid #2A413A;border-radius:9px;padding:8px;overflow:hidden;position:relative}
.big{grid-row:span 2;display:flex;flex-direction:column;justify-content:space-between}
.num{font-family:ui-monospace,monospace;font-size:17px;color:#C7F464;font-weight:600}
.big svg{width:100%;height:56px;overflow:visible}
.line{fill:none;stroke:#C7F464;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:220;stroke-dashoffset:220;animation:draw 2.6s ease-out .3s infinite}
@keyframes draw{0%{stroke-dashoffset:220}55%,100%{stroke-dashoffset:0}}
.dot{position:absolute;right:9px;top:9px;width:6px;height:6px;border-radius:50%;background:#C7F464;animation:ping 1.8s ease-out infinite}
@keyframes ping{0%{box-shadow:0 0 0 0 rgba(199,244,100,.6)}100%{box-shadow:0 0 0 9px rgba(199,244,100,0)}}
.c b{display:block;font-size:10px;color:#F4F1E8;margin-bottom:3px}
.c small{font-size:8px;color:#8FA9A1;line-height:1.35;display:block}
.bars{display:flex;align-items:flex-end;gap:4px;height:34px;margin-top:6px}
.bars i{flex:1;background:#C7F464;border-radius:2px;transform-origin:bottom;animation:grow 2.8s ease-in-out infinite}
.bars i:nth-child(1){height:38%;animation-delay:0s}.bars i:nth-child(2){height:70%;animation-delay:.2s}.bars i:nth-child(3){height:52%;animation-delay:.4s}.bars i:nth-child(4){height:92%;animation-delay:.6s}
@keyframes grow{0%,100%{transform:scaleY(.55)}45%{transform:scaleY(1)}}
</style>
<div class="scene">
<h2>Watch your product breathe.</h2><div class="sub">Live pulse · alerts that explain · cohorts</div>
<div class="grid">
<div class="c big"><div><div class="num">$48,291</div><small>Live pulse</small></div><svg viewBox="0 0 160 50"><path class="line" d="M2 40 C20 36 26 22 42 26 C58 30 64 12 82 18 C100 24 108 8 124 12 C138 15 148 5 158 4"/></svg><div class="dot"></div></div>
<div class="c"><b>Alerts</b><small>Every spike comes with a reason and a suggested owner.</small></div>
<div class="c"><b>Funnels</b><div class="bars"><i></i><i></i><i></i><i></i></div></div>
<div class="c"><b>Cohorts</b><small>Retention 64%<br>week four</small></div>
<div class="c"><b>Annotations</b><small>Maya: "This launched the spike."</small></div>
</div>
</div>`,

  "three-lanterns": `<style>
.scene{background:#FAF7F0;color:#111110;padding:13px 16px}
.head{display:flex;justify-content:space-between;align-items:flex-start}
h2{margin:0;font-size:clamp(18px,4.5vw,23px);letter-spacing:-.03em;line-height:1.02;font-weight:700;max-width:55%}
.toggle{display:flex;align-items:center;gap:6px;font-size:8px;color:#6F6A60;background:#fff;border:1px solid #E5DED2;border-radius:99px;padding:3px 6px}
.knob{width:38px;height:20px;border-radius:99px;background:#111110;position:relative}
.knob i{position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#FFB347;animation:slide 2.4s cubic-bezier(.22,1,.36,1) infinite alternate}
@keyframes slide{0%,25%{transform:translateX(0)}75%,100%{transform:translateX(18px)}}
.cards{display:grid;grid-template-columns:1fr 1.08fr 1fr;gap:7px;margin-top:14px;height:118px}
.card{border:1px solid #E5DED2;border-radius:10px;padding:9px;background:#fff;display:flex;flex-direction:column;justify-content:space-between}
.card.mid{background:#4B2E4F;color:#FAF7F0;border-color:#4B2E4F;transform:translateY(-5px);position:relative;overflow:hidden}
.card.mid:before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,#FFB347,#fff,#FFB347);background-size:200% 100%;animation:shimmer 2.6s linear infinite}
@keyframes shimmer{to{background-position:-200% 0}}
.card small{font-size:8px;text-transform:uppercase;letter-spacing:.1em;opacity:.65}
.price{font-size:20px;font-weight:700;letter-spacing:-.03em}
.price em{font-size:8px;font-weight:400;font-style:normal;opacity:.7}
.lines{display:flex;flex-direction:column;gap:3px}
.lines span{height:3px;border-radius:2px;background:#E5DED2;display:block}
.card.mid .lines span{background:rgba(250,247,240,.25)}
.btn{height:20px;border-radius:99px;background:#FFB347;color:#111110;font-size:8px;font-weight:700;display:flex;align-items:center;justify-content:center}
.card.mid .btn{background:#FAF7F0}
</style>
<div class="scene">
<div class="head"><h2>Pick the lantern that fits.</h2><div class="toggle"><span>Monthly</span><div class="knob"><i></i></div><span>Yearly</span></div></div>
<div class="cards">
<div class="card"><div><small>Solo</small><div class="price">$12<em>/mo</em></div></div><div class="lines"><span></span><span style="width:70%"></span></div><div class="btn">Start Solo</div></div>
<div class="card mid"><div><small>Studio</small><div class="price">$29<em>/mo</em></div></div><div class="lines"><span></span><span style="width:80%"></span><span style="width:55%"></span></div><div class="btn">Pick Studio</div></div>
<div class="card"><div><small>House</small><div class="price">$68<em>/mo</em></div></div><div class="lines"><span></span><span style="width:60%"></span></div><div class="btn">Go House</div></div>
</div>
</div>`,

  "afterglow-cta": `<style>
.scene{background:#0A0A0C;color:#FFF7ED;display:flex;align-items:center;justify-content:center;text-align:center}
.blob{position:absolute;width:190px;height:190px;border-radius:50%;filter:blur(34px);opacity:.42}
.b1{background:#FF7A45;left:6%;top:4%;animation:orbit1 14s ease-in-out infinite alternate}
.b2{background:#8B5CF6;right:8%;top:10%;animation:orbit2 18s ease-in-out infinite alternate}
.b3{background:#22D3EE;left:38%;bottom:-22%;animation:orbit3 22s ease-in-out infinite alternate}
@keyframes orbit1{to{transform:translate(46px,30px) scale(1.18)}}
@keyframes orbit2{to{transform:translate(-40px,42px) scale(.86)}}
@keyframes orbit3{to{transform:translate(26px,-42px) scale(1.12)}}
.big{position:absolute;left:0;right:0;top:12%;font-size:19vw;font-weight:800;line-height:.8;color:transparent;-webkit-text-stroke:1px rgba(255,247,237,.16);letter-spacing:-.04em;animation:drift 10s ease-in-out infinite alternate}
@keyframes drift{to{transform:translateX(-14px)}}
.content{position:relative;z-index:1;padding:0 16px}
.eye{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:#A7A29A;margin-bottom:6px}
h2{margin:0;font-size:clamp(30px,8.4vw,44px);line-height:.92;letter-spacing:-.04em;font-weight:800;animation:rise .9s cubic-bezier(.16,1,.3,1) both}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:7px;margin-top:12px;background:#FF7A45;color:#0A0A0C;font-size:10px;font-weight:700;padding:9px 16px;border-radius:99px;animation:rise .9s cubic-bezier(.16,1,.3,1) .18s both}
.btn:after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);animation:sheen 3.2s ease-out infinite}
@keyframes sheen{0%{left:-60%}30%,100%{left:130%}}
.note{font-size:8px;color:#A7A29A;margin-top:8px}
.note i{display:inline-block;width:5px;height:5px;border-radius:50%;background:#22D3EE;margin-right:4px}
</style>
<div class="scene">
<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
<div class="big">GLOW</div>
<div class="content"><div class="eye">One slot open for Q1</div><h2>Make it<br>glow.</h2><div class="btn">Start a project →</div><div class="note"><i></i>Replies within one working day</div></div>
</div>`,

  "constellation-footer": `<style>
.scene{background:#0C0D11;color:#F2F0EA}
canvas{position:absolute;inset:0;width:100%;height:100%}
.top{position:absolute;left:7%;right:7%;top:10%;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
h3{margin:0;font-size:clamp(16px,4.4vw,22px);line-height:1.08;letter-spacing:-.02em;font-weight:700;max-width:58%}
.top small{font-size:8px;color:#9CB8FF;border-bottom:1px solid #9CB8FF;padding-bottom:2px;white-space:nowrap}
.cols{position:absolute;left:7%;top:39%;display:flex;gap:18px;font-size:8px;color:#6A6F82;line-height:1.9;text-transform:uppercase;letter-spacing:.1em}
.cols b{display:block;color:#F2F0EA;font-size:7px;letter-spacing:.16em;margin-bottom:2px}
.word{position:absolute;left:0;right:0;bottom:-.19em;text-align:center;font-size:27vw;line-height:.75;font-weight:800;letter-spacing:-.06em;color:#F2F0EA;user-select:none}
.word span{display:inline-block;animation:float 2.8s ease-in-out infinite alternate}
.word span:nth-child(2){animation-delay:.2s}.word span:nth-child(3){animation-delay:.4s}.word span:nth-child(4){animation-delay:.6s}.word span:nth-child(5){animation-delay:.8s}
@keyframes float{to{transform:translateY(-4px);color:#9CB8FF}}
</style>
<div class="scene">
<canvas id="stars"></canvas>
<div class="top"><h3>Let's make something that moves.</h3><small>hello@orbit.studio</small></div>
<div class="cols"><div><b>Studio</b>Work<br>About<br>Journal</div><div><b>Services</b>Motion<br>3D<br>Sound</div><div><b>Elsewhere</b>Instagram<br>Vimeo<br>Behance</div></div>
<div class="word"><span>O</span><span>R</span><span>B</span><span>I</span><span>T</span></div>
<script>
(function(){var c=document.getElementById('stars'),x=c.getContext('2d'),W=0,H=0,d=[];function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;}size();for(var i=0;i<42;i++)d.push({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0009,vy:(Math.random()-.5)*.0009});window.addEventListener('resize',size);function loop(){x.clearRect(0,0,W,H);var paused=document.documentElement.classList.contains('paused');for(var i=0;i<d.length;i++){var p=d[i];if(!paused){p.x=(p.x+p.vx+1)%1;p.y=(p.y+p.vy+1)%1;}var px=p.x*W,py=p.y*H;x.fillStyle='rgba(242,240,234,.75)';x.beginPath();x.arc(px,py,1.1,0,7);x.fill();for(var j=i+1;j<d.length;j++){var q=d[j],dx=p.x*W-q.x*W,dy=p.y*H-q.y*H,dist=Math.sqrt(dx*dx+dy*dy);if(dist<64){x.strokeStyle='rgba(156,184,255,'+(1-dist/64)*.38+')';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(q.x*W,q.y*H);x.stroke();}}}requestAnimationFrame(loop);}loop();})();
</script>
</div>`,

  "northstar-console": `<style>
.scene{background:#F5F6F8;color:#0F172A;padding:12px 14px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:9px;color:#475569}
.nav b{color:#0F172A;font-size:11px;display:flex;align-items:center;gap:5px}
.nav b i{width:8px;height:8px;border-radius:2px;background:#2F5BFF;transform:rotate(45deg);display:inline-block}
.nav span{background:#2F5BFF;color:#fff;padding:5px 9px;border-radius:99px;font-size:8px;font-weight:600}
.hero{display:grid;grid-template-columns:1fr 1.05fr;gap:12px;margin-top:12px;align-items:center}
h1{margin:0;font-size:clamp(19px,5vw,26px);line-height:1.04;letter-spacing:-.035em;font-weight:700}
p{font-size:8px;color:#475569;line-height:1.5;margin:5px 0 8px}
.cta{display:inline-block;background:#2F5BFF;color:#fff;font-size:8px;font-weight:600;padding:6px 11px;border-radius:99px}
.win{background:#fff;border:1px solid #E2E8F0;border-radius:11px;padding:8px;box-shadow:0 16px 30px rgba(15,23,42,.12);animation:float 6s ease-in-out infinite alternate;position:relative}
@keyframes float{to{transform:translateY(-6px)}}
.bar{display:flex;gap:3px;margin-bottom:7px}.bar i{width:5px;height:5px;border-radius:50%;background:#E2E8F0}
.chips{display:flex;gap:4px;margin-bottom:6px}
.chips span{flex:1;background:#F5F6F8;border:1px solid #E2E8F0;border-radius:6px;padding:4px 5px;font-size:7px;color:#475569}
.chips b{display:block;font-size:10px;color:#0F172A}
.win svg{width:100%;height:42px;display:block}
.line{fill:none;stroke:#2F5BFF;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:180;stroke-dashoffset:180;animation:draw 3s ease-out .3s infinite}
@keyframes draw{0%{stroke-dashoffset:180}45%,100%{stroke-dashoffset:0}}
.area{fill:#DCE8FF;opacity:.7;animation:fadein 1s ease-out .8s both}
@keyframes fadein{from{opacity:0}to{opacity:.7}}
.toast{position:absolute;right:-4px;bottom:-8px;background:#0F172A;color:#fff;font-size:7px;padding:5px 8px;border-radius:7px;box-shadow:0 8px 18px rgba(15,23,42,.25);animation:toast 5.6s ease-in-out infinite}
.toast b{color:#12B76A;margin-right:3px}
@keyframes toast{0%,12%{opacity:0;transform:translateX(14px)}22%,72%{opacity:1;transform:none}84%,100%{opacity:0;transform:translateX(14px)}}
</style>
<div class="scene">
<div class="nav"><b><i></i>Northstar</b><span>Book a demo</span></div>
<div class="hero">
<div><h1>Every moving part, on one calm screen.</h1><p>Live inventory, exception alerts and Monday-ready reports.</p><div class="cta">Book a demo</div></div>
<div class="win"><div class="bar"><i></i><i></i><i></i></div><div class="chips"><span>Orders<b>2,481</b></span><span>On time<b>98.2%</b></span><span>Open<b>3</b></span></div><svg viewBox="0 0 160 44"><path class="area" d="M0 36 C20 34 28 26 44 28 C60 30 68 16 86 20 C104 24 112 10 128 12 C142 13 150 6 160 4 L160 44 L0 44Z"/><path class="line" d="M0 36 C20 34 28 26 44 28 C60 30 68 16 86 20 C104 24 112 10 128 12 C142 13 150 6 160 4"/></svg><div class="toast"><b>●</b>Route B cleared 4 min early</div></div>
</div>
</div>`,

  "murmur-ai": `<style>
.scene{background:#07070A;color:#F4F4F8;text-align:center;display:flex;flex-direction:column;align-items:center;padding:12px 16px}
.orb{position:relative;width:98px;height:98px;border-radius:50%;overflow:hidden;background:#111119;box-shadow:0 0 46px rgba(139,92,246,.35);animation:breathe 4s ease-in-out infinite}
@keyframes breathe{50%{transform:scale(1.035)}}
.orb i{position:absolute;width:74px;height:74px;border-radius:50%;filter:blur(17px);opacity:.9}
.o1{background:#8B5CF6;left:-14px;top:-6px;animation:spin1 9s linear infinite}
@keyframes spin1{to{transform:rotate(360deg) translateX(20px) rotate(-360deg)}}
.o2{background:#22D3EE;right:-16px;top:16px;animation:spin2 11s linear infinite}
@keyframes spin2{to{transform:rotate(-360deg) translateX(18px) rotate(360deg)}}
.o3{background:#FB7185;left:20px;bottom:-18px;animation:spin1 13s linear infinite reverse}
.wave{display:flex;align-items:center;gap:3px;height:22px;margin-top:-12px;position:relative;z-index:1}
.wave i{width:3px;height:16px;border-radius:3px;background:#22D3EE;animation:eq .9s ease-in-out infinite}
.wave i:nth-child(2n){background:#8B5CF6;animation-delay:.14s}
.wave i:nth-child(3n){animation-delay:.28s;background:#FB7185}
.wave i:nth-child(4n){animation-delay:.4s}
@keyframes eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1.1)}}
h1{margin:8px 0 3px;font-size:clamp(24px,6.6vw,32px);letter-spacing:-.035em;line-height:1;font-weight:700}
.sub{font-size:8px;color:#9A98A8;max-width:74%}
.chips{display:flex;gap:4px;margin-top:9px;flex-wrap:wrap;justify-content:center}
.chips span{font-size:7px;border:1px solid #262631;background:#16161D;border-radius:99px;padding:4px 7px;color:#F4F4F8}
.chips span:first-child{background:#22D3EE;border-color:#22D3EE;color:#07070A;font-weight:700}
.caption{font-family:ui-monospace,monospace;font-size:7px;color:#22D3EE;margin-top:8px;letter-spacing:.02em}
</style>
<div class="scene">
<div class="orb"><i class="o1"></i><i class="o2"></i><i class="o3"></i></div>
<div class="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
<h1>It hears the room.</h1>
<div class="sub">Murmur joins your calls and turns talk into decisions.</div>
<div class="chips"><span>● Listening</span><span>Summarise</span><span>Find objection</span></div>
<div class="caption">&gt; Maya: "Let's ship the smaller scope first."</div>
</div>`,

  "quillstack-ai": `<style>
.scene{background:#F7F3EA;color:#1C1B18;padding:13px 15px}
.nav{display:flex;justify-content:space-between;align-items:center;font-size:8px;color:#6F6B60}
.nav b{font-family:Georgia,serif;font-size:12px;color:#1C1B18}
.nav span{background:#FFE066;color:#1C1B18;padding:4px 8px;border-radius:99px;font-weight:700;font-size:8px}
.hero{display:grid;grid-template-columns:1fr 1.06fr;gap:12px;margin-top:13px;align-items:center}
h1{margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(24px,6.4vw,33px);line-height:.98;letter-spacing:-.03em}
p{font-size:8px;color:#6F6B60;line-height:1.5;margin:6px 0 0}
.demo{background:#fff;border:1px solid #E4DDCE;border-radius:11px;padding:9px;box-shadow:0 12px 24px rgba(28,27,24,.08)}
.src{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:7px}
.src span{font-family:ui-monospace,monospace;font-size:7px;background:#F7F3EA;border:1px solid #E4DDCE;border-radius:6px;padding:3px 5px;color:#5B5BD6;animation:pop .5s cubic-bezier(.34,1.56,.64,1) both}
.src span:nth-child(2){animation-delay:.3s}.src span:nth-child(3){animation-delay:.6s}
@keyframes pop{from{opacity:0;transform:translateY(-6px) rotate(-2deg)}to{opacity:1;transform:none}}
.sum{font-size:8px;line-height:1.6;color:#1C1B18}
.hl{background:linear-gradient(#FFE066,#FFE066) no-repeat 0 0/0% 100%;animation:hi 5.5s ease-out infinite}
.hl.h2{animation-delay:1.1s}
@keyframes hi{0%,10%{background-size:0% 100%}30%,85%{background-size:100% 100%}100%{background-size:100% 100%}}
.cite{display:inline-block;margin-top:6px;font-family:ui-monospace,monospace;font-size:7px;background:#5B5BD6;color:#fff;padding:3px 6px;border-radius:5px;animation:pop .4s ease-out 2s both}
</style>
<div class="scene">
<div class="nav"><b>Quillstack</b><span>Start free</span></div>
<div class="hero">
<div><h1>Read less.<br>Know more.</h1><p>Drop in your sources. Ask in plain words. Get a cited answer.</p></div>
<div class="demo"><div class="src"><span>report.pdf</span><span>interview.md</span><span>market.docx</span></div><div class="sum">Sales grew <span class="hl">18% in Q3</span>, led by <span class="hl h2">repeat customers</span> in the coastal region, while churn fell for the second quarter in a row.</div><div class="cite">[3 sources]</div></div>
</div>
</div>`,

  "paper-tiger": `<style>
.scene{background:#EDE9DF;color:#0D0D0D}
.top{position:absolute;left:5%;right:5%;top:7%;display:flex;justify-content:space-between;font-size:9px;font-weight:700;letter-spacing:.04em;z-index:3}
.top i{width:6px;height:6px;border-radius:50%;background:#FF4D1F;display:inline-block;margin-right:4px}
h1{position:absolute;left:5%;top:19%;margin:0;font-family:Impact,'Arial Narrow',sans-serif;font-size:clamp(40px,13.6vw,68px);line-height:.82;letter-spacing:-.005em;font-weight:400;z-index:2}
.sub{position:absolute;left:5%;bottom:20%;font-size:8px;color:#3A3835;max-width:44%;margin:0;line-height:1.45}
.strip{position:absolute;left:0;right:0;bottom:0;height:26px;background:#FF4D1F;color:#EDE9DF;font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.12em;display:flex;align-items:center;overflow:hidden}
.strip div{display:flex;gap:16px;white-space:nowrap;animation:mar 12s linear infinite}
@keyframes mar{to{transform:translateX(-50%)}}
.float{position:absolute;right:9%;top:34%;width:31%;aspect-ratio:1.25;border-radius:9px;background:linear-gradient(135deg,#2D5BFF,#C9B8FF 55%,#FF4D1F);box-shadow:0 14px 28px rgba(13,13,13,.28);z-index:2;transition:transform .1s linear;display:flex;align-items:flex-end;padding:7px}
.float b{font-family:ui-monospace,monospace;font-weight:500;font-size:7px;color:#fff;letter-spacing:.08em;text-transform:uppercase}
</style>
<div class="scene">
<div class="top"><span>PAPER TIGER®</span><span><i></i>2 slots open</span></div>
<h1>WE MAKE<br>BRANDS<br>HARD TO<br>IGNORE.</h1>
<p class="sub">Independent studio. Strategy, identity, digital, motion.</p>
<div class="float" id="fc"><b>01 / Kestrel Coffee</b></div>
<div class="strip"><div><span>STRATEGY</span><span>IDENTITY</span><span>DIGITAL</span><span>MOTION</span><span>STRATEGY</span><span>IDENTITY</span><span>DIGITAL</span><span>MOTION</span></div></div>
<script>
(function(){var c=document.getElementById('fc'),tx=0,ty=0,cx=0,cy=0,bx=0,by=0;window.addEventListener('pointermove',function(e){tx=e.clientX-c.offsetWidth/2;ty=e.clientY-c.offsetHeight/2;});function loop(){if(!document.documentElement.classList.contains('paused')){cx+=(tx-cx)*.1;cy+=(ty-cy)*.1;var rx=Math.max(-8,Math.min(8,(tx-bx)*.15));c.style.transform='translate('+(cx-bx)+'px,'+(cy-by)+'px) rotate('+rx+'deg)';bx=tx;by=ty;}requestAnimationFrame(loop);}loop();})();
</script>
</div>`,

  "noor-farouk": `<style>
.scene{background:#F6F3EE;color:#171717}
.rail{position:absolute;left:14px;top:14px;bottom:14px;width:14px;font-family:ui-monospace,monospace;font-size:6px;letter-spacing:.22em;text-transform:uppercase;writing-mode:vertical-rl;color:#6C655C}
.head{position:absolute;left:40px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline}
.head b{font-size:10px;letter-spacing:.02em}
.head span{font-family:ui-monospace,monospace;font-size:7px;color:#C96A4B;text-transform:uppercase;letter-spacing:.1em}
h1{position:absolute;left:40px;top:21%;margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(25px,6.8vw,34px);line-height:1;letter-spacing:-.03em;max-width:66%}
h1 em{font-style:italic;color:#C96A4B}
.track{position:absolute;left:40px;top:52%;display:flex;gap:9px;width:max-content;animation:slide 11s ease-in-out infinite alternate}
@keyframes slide{from{transform:translateX(0)}to{transform:translateX(-86px)}}
.card{width:92px;height:84px;border-radius:9px;position:relative;overflow:hidden;box-shadow:0 8px 18px rgba(23,23,23,.12)}
.card:nth-child(1){background:linear-gradient(150deg,#5C6650,#D8A13A)}
.card:nth-child(2){background:linear-gradient(150deg,#C96A4B,#E3D9CB)}
.card:nth-child(3){background:linear-gradient(150deg,#171717,#5C6650)}
.card:nth-child(4){background:linear-gradient(150deg,#D8A13A,#F6F3EE)}
.card b{position:absolute;left:7px;bottom:6px;font-family:Georgia,serif;font-weight:400;font-size:9px;color:#F6F3EE}
.card:nth-child(4) b{color:#171717}
.hint{position:absolute;left:40px;bottom:9%;font-family:ui-monospace,monospace;font-size:7px;color:#6C655C;letter-spacing:.08em}
.hint i{display:inline-block;width:24px;height:1px;background:#C96A4B;vertical-align:middle;margin-left:5px;transform-origin:left;animation:line 2.2s ease-in-out infinite}
@keyframes line{0%,100%{transform:scaleX(.3)}50%{transform:scaleX(1)}}
</style>
<div class="scene">
<div class="rail">NOOR FAROUK · BRAND &amp; EDITORIAL · CAIRO / LISBON</div>
<div class="head"><b>Noor Farouk</b><span>Selected work 2026</span></div>
<h1>Design that <em>reads</em> like a sentence you remember.</h1>
<div class="track"><div class="card"><b>Kestrel Coffee</b></div><div class="card"><b>Vela Journal</b></div><div class="card"><b>Atlas Press</b></div><div class="card"><b>Nile Type</b></div></div>
<div class="hint">Scroll to explore<i></i></div>
</div>`,
};
