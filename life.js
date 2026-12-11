/* Life Studio · веб-версия. Подключается после основного скрипта: <script src="life.js"></script> */
(function(){
var N=32,FIG=[["Глайдер","bob$2bo$3o!"],["Улей","b2o$o2bo$b2o!"],["Буханка","b2o$o2bo$bobo$2bo!"],["Лодка","bo$obo$2o!"],["Ванна","bo$obo$bo!"],["Пруд","b2o$o2bo$o2bo$b2o!"],["Кораблик","2o$obo$b2o!"],["Поглотитель","2o$o$b3o$3bo!"],["Жаба","b3o$3o!"],["Маяк","2o$2o$2b2o$2b2o!"],["Пульсар","2b3o3b3o2$o4bobo4bo$o4bobo4bo$o4bobo4bo$2b3o3b3o2$2b3o3b3o$o4bobo4bo$o4bobo4bo$o4bobo4bo2$2b3o3b3o!"]];
var RULES=[["Рождение","101000010","101010010","Мёртвая клетка ровно с тремя живыми соседями оживает."],["Выживание","000111000","000111000","Живая клетка с двумя или тремя соседями остаётся живой."],["Одиночество","100010000","100000000","Меньше двух соседей: клетка умирает."],["Перенаселение","111110000","111100000","Больше трёх соседей: клетка умирает."]];
var st={S:null,hist:[],gen:0,run:false,snd:true,raf:0,last:0,int:150,fig:-1,ac:null,gn:null};

var css=document.createElement("style");
css.textContent=".ls{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px;align-items:start}@media(max-width:860px){.ls{grid-template-columns:1fr}}"
+".ls canvas{display:block;width:100%;aspect-ratio:1;border:1px solid var(--line);background:#07090d;touch-action:none;cursor:crosshair}"
+".ls-side{display:flex;flex-direction:column;gap:14px;font-size:14px}.ls-row{display:flex;flex-wrap:wrap;gap:8px}"
+".ls button,.ls input[type=number],.ls textarea{font:500 13px/1 var(--sans);color:var(--fg);background:rgba(10,12,16,.6);border:1px solid var(--line);border-radius:99px;padding:9px 15px}"
+".ls button:hover,.ls button.on{border-color:var(--acc);color:var(--acc)}.ls input[type=number]{width:84px;border-radius:8px}"
+".ls input[type=range]{width:100%;accent-color:var(--acc)}.ls label{display:flex;flex-direction:column;gap:6px;color:var(--dim);font-size:13px}"
+".ls b{color:var(--fg);font-weight:500}.ls-stat{color:var(--dim)}.ls textarea{width:100%;height:110px;border-radius:10px;font:13px/1.3 monospace;margin-top:8px}"
+".ls-err{color:#ff7a8a;font-size:13px;min-height:1em}.ls-met{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;border-top:1px solid var(--line);padding-top:12px}.ls-met span{color:var(--dim);font-size:12px;display:block}"
+".ls-rules{margin-top:48px}.ls-rules h3{margin:0 0 20px;font:500 clamp(24px,3vw,36px)/1.1 var(--sans);letter-spacing:-.02em}.ls-rg{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}@media(max-width:860px){.ls-rg{grid-template-columns:repeat(2,1fr)}}"
+".ls-rg>div{border-top:1px solid var(--line);padding-top:14px}.ls-rg b{font-weight:500;font-size:17px}.ls-rg p{margin:12px 0 0;color:var(--dim);font-size:14px}.ls-pair{display:flex;align-items:center;gap:10px;margin-top:14px}"
+".ls-m{display:grid;grid-template-columns:repeat(3,16px);gap:5px;padding:4px}.ls-m i{width:16px;height:16px;border-radius:4px;background:transparent;border:1px dotted rgba(232,232,228,.15)}.ls-m i.a{background:#a8c8ff;border-color:#a8c8ff;box-shadow:0 0 10px rgba(168,200,255,.7)}"
+".ls-src{margin-top:28px;color:var(--dim);font-size:13px}";
document.head.appendChild(css);

function parse(t){
 var L=t.split(/\r?\n/).filter(function(l){return !/^\s*(#|x\s*=)/i.test(l)}),b=L.join(""),pts=[],w=0,h=0,x=0,y=0,n="",i,c;
 if(/[!$]/.test(b)){
  for(i=0;i<b.length;i++){c=b[i];if(c=="!")break;if(/\d/.test(c)){n+=c;continue}
   var k=n?+n:1;n="";
   if(c=="b")x+=k;else if(c=="o"){for(var j=0;j<k;j++)pts.push([x+j,y]);x+=k}else if(c=="$"){y+=k;x=0}else if(!/\s/.test(c))throw"Неизвестный символ «"+c+"»"}
 }else{L.forEach(function(l,r){for(var q=0;q<l.length;q++){var ch=l[q];if(ch=="O"||ch=="o"||ch=="#"||ch=="*")pts.push([q,r]);else if(ch!="."&&ch!=" "&&ch!="\t")throw"Неизвестный символ «"+ch+"»"}})}
 if(!pts.length)throw"В рисунке нет живых клеток";
 pts.forEach(function(p){w=Math.max(w,p[0]+1);h=Math.max(h,p[1]+1)});
 if(w>N||h>N)throw"Рисунок "+w+"×"+h+" не помещается в поле "+N+"×"+N;
 return{pts:pts,w:w,h:h}}

function mini(s){var o="";for(var i=0;i<9;i++)o+='<i'+(s[i]=="1"?' class="a"':'')+'></i>';return'<div class="ls-m">'+o+'</div>'}

window.stopLife=function(){st.run=false;if(st.raf)cancelAnimationFrame(st.raf);st.raf=0};

window.setupLife=function(){
 stopLife();
 var old=document.getElementById("life-cv");if(!old)return;
 var item=old.closest(".item"),cap=item.querySelector("p"),capH=cap?cap.outerHTML:"";
 item.style.gridColumn="1/-1";
 item.innerHTML='<div class="ls"><div><canvas id="life-cv"></canvas></div><div class="ls-side">'
 +'<div class="ls-row"><button data-l="play">Пуск</button><button data-l="step">Шаг</button><button data-l="clear">Очистить</button><button data-l="snd" class="on">Звук: вкл</button></div>'
 +'<div class="ls-stat">Поколение <b id="ls-gen">0</b> · Сейчас на поле <b id="ls-pop">0</b></div>'
 +'<label>Скорость<input type="range" id="ls-spd" min="1" max="10" value="6"></label>'
 +'<label>Число живых клеток (1–1024)<span class="ls-row"><input type="number" id="ls-n" min="1" max="1024" value="200"><button data-l="rand">Случайное поле</button></span></label>'
 +'<label>Фигуры: выбери и нажми на поле<span class="ls-row" id="ls-figs"></span></label>'
 +'<details><summary style="cursor:pointer;color:var(--dim)">Ввести конфигурацию (O и точки или RLE)</summary><textarea id="ls-txt" placeholder=".O.&#10;..O&#10;OOO"></textarea><div class="ls-row" style="margin-top:8px"><button data-l="load">Загрузить на поле</button></div><div class="ls-err" id="ls-err"></div></details>'
 +'<div class="ls-met"><div><span>D₁</span><b id="ls-d1">—</b></div><div><span>D₂</span><b id="ls-d2">—</b></div><div><span>D₃</span><b id="ls-d3">—</b></div><div><span>надрыв N</span><b id="ls-nn">—</b></div></div></div></div>'
 +'<div class="ls-rules"><h3>Одно правило: B3 / S23</h3><div class="ls-rg">'
 +RULES.map(function(r){return'<div><b>'+r[0]+'</b><div class="ls-pair">'+mini(r[1])+'<span style="color:var(--dim)">→</span>'+mini(r[2])+'</div><p>'+r[3]+'</p></div>'}).join("")
 +'</div><div class="ls-src">Джон Конвей, 1970 · популяризовано Мартином Гарднером, Scientific American · все клетки обновляются одновременно</div></div>'+capH;

 var cv=document.getElementById("life-cv"),ctx=cv.getContext("2d"),ui=item,drag=false,brush=1,cell=10,dpr=Math.min(2,window.devicePixelRatio||1);
 st.S=new Uint8Array(N*N);st.gen=0;st.hist=[st.S.slice()];st.fig=-1;
 function $(id){return document.getElementById(id)}
 function pop(){var c=0;for(var i=0;i<st.S.length;i++)c+=st.S[i];return c}
 function dk(a,b){var u=0,d=0;for(var i=0;i<a.length;i++){if(a[i]||b[i]){u++;if(a[i]!=b[i])d++}}return u?d/u:0}
 function metrics(){var h=st.hist,D=[1,2,3].map(function(k){return h[k]?dk(st.S,h[k]):null});
  [1,2,3].forEach(function(k){$("ls-d"+k).textContent=D[k-1]===null?"—":D[k-1].toFixed(3)});
  $("ls-nn").textContent=(D[0]===null||D[1]===null||D[2]===null)?"—":(D[0]*Math.min(D[1],D[2])).toFixed(3)}
 function draw(){var s=cv.clientWidth;cv.width=cv.height=Math.floor(s*dpr);cell=cv.width/N;
  ctx.fillStyle="#07090d";ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle="rgba(232,232,228,.1)";
  for(var j=0;j<N;j++)for(var i=0;i<N;i++)ctx.fillRect((i+.5)*cell-1,(j+.5)*cell-1,2,2);
  ctx.fillStyle="#a8c8ff";ctx.shadowColor="rgba(168,200,255,.8)";ctx.shadowBlur=cell*.6;
  var g=cell*.16;for(j=0;j<N;j++)for(i=0;i<N;i++)if(st.S[j*N+i]){ctx.beginPath();ctx.roundRect?ctx.roundRect(i*cell+g,j*cell+g,cell-2*g,cell-2*g,cell*.2):ctx.rect(i*cell+g,j*cell+g,cell-2*g,cell-2*g);ctx.fill()}
  ctx.shadowBlur=0;$("ls-gen").textContent=st.gen;$("ls-pop").textContent=pop();metrics()}
 function reset(){st.gen=0;st.hist=[st.S.slice()];draw()}
 function edit(){st.hist[0]=st.S.slice();draw()}
 function step(){var S=st.S,T=new Uint8Array(N*N),b=[];
  for(var j=0;j<N;j++)for(var i=0;i<N;i++){var n=0;for(var dj=-1;dj<2;dj++)for(var di=-1;di<2;di++){if(di||dj)n+=S[((j+dj+N)%N)*N+(i+di+N)%N]}
   var a=S[j*N+i],v=a?(n==2||n==3?1:0):(n==3?1:0);T[j*N+i]=v;if(v&&!a)b.push([i,j])}
  st.S=T;st.gen++;st.hist.unshift(T.slice());if(st.hist.length>4)st.hist.pop();draw();blip(b)}
 function ac(){if(!st.ac){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;st.ac=new A();st.gn=st.ac.createGain();st.gn.gain.value=.6;st.gn.connect(st.ac.destination)}if(st.ac.state=="suspended")st.ac.resume()}
 function blip(b){if(!st.snd||!st.ac)return;var t=st.ac.currentTime;b.slice(0,10).forEach(function(p,k){var o=st.ac.createOscillator(),g=st.ac.createGain(),sc=[0,3,5,7,10][(p[0]+2*p[1])%5],f=220*Math.pow(2,(sc+12*(p[1]>N/2?2:1))/12);
  o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t+k*.02);g.gain.linearRampToValueAtTime(.12,t+k*.02+.012);g.gain.exponentialRampToValueAtTime(.0001,t+k*.02+.5);o.connect(g);g.connect(st.gn);o.start(t+k*.02);o.stop(t+k*.02+.6)})}
 function loop(ts){if(!st.run)return;if(ts-st.last>=st.int){st.last=ts;step()}st.raf=requestAnimationFrame(loop)}
 function setRun(r){st.run=r;ui.querySelector('[data-l="play"]').textContent=r?"Пауза":"Пуск";if(r){st.last=performance.now();st.raf=requestAnimationFrame(loop)}}
 function stamp(pts,w,h,cx,cy){var x0=cx-Math.floor(w/2),y0=cy-Math.floor(h/2);pts.forEach(function(p){st.S[((y0+p[1]+N)%N)*N+(x0+p[0]+N)%N]=1});edit()}
 function pos(e){var r=cv.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*N),Math.floor((e.clientY-r.top)/r.height*N)]}
 function paint(e){var p=pos(e);if(p[0]<0||p[1]<0||p[0]>=N||p[1]>=N)return;st.S[p[1]*N+p[0]]=brush;edit()}

 var fb=$("ls-figs");
 fb.innerHTML='<button data-f="-1" class="on">Рисовать</button>'+FIG.map(function(f,i){return'<button data-f="'+i+'">'+f[0]+'</button>'}).join("");
 fb.addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(!b)return;st.fig=+b.dataset.f;fb.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)})});
 $("ls-spd").oninput=function(){st.int=Math.round(700/Math.pow(1.5,+this.value-1)+30)};$("ls-spd").oninput.call($("ls-spd"));
 ui.querySelector('[data-l="play"]').onclick=function(){ac();if(!st.run&&!pop()){var n=Math.max(1,Math.min(1024,+$("ls-n").value||200)),a=[],i;for(i=0;i<N*N;i++)a.push(i);for(i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}st.S=new Uint8Array(N*N);for(i=0;i<n;i++)st.S[a[i]]=1;reset()}setRun(!st.run)};
 ui.querySelector('[data-l="step"]').onclick=function(){ac();step()};
 ui.querySelector('[data-l="clear"]').onclick=function(){setRun(false);st.S=new Uint8Array(N*N);reset()};
 ui.querySelector('[data-l="snd"]').onclick=function(){st.snd=!st.snd;this.textContent=st.snd?"Звук: вкл":"Звук: выкл";this.classList.toggle("on",st.snd)};
 ui.querySelector('[data-l="rand"]').onclick=function(){setRun(false);var n=Math.max(1,Math.min(1024,+$("ls-n").value||1)),a=[],i;$("ls-n").value=n;for(i=0;i<N*N;i++)a.push(i);for(i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}st.S=new Uint8Array(N*N);for(i=0;i<n;i++)st.S[a[i]]=1;reset()};
 ui.querySelector('[data-l="load"]').onclick=function(){try{var r=parse($("ls-txt").value);setRun(false);st.S=new Uint8Array(N*N);stamp(r.pts,r.w,r.h,Math.floor(N/2),Math.floor(N/2));reset();$("ls-err").textContent=""}catch(x){$("ls-err").textContent=String(x)}};
 cv.addEventListener("pointerdown",function(e){ac();var p=pos(e);
  if(st.fig>=0){var r=parse(FIG[st.fig][1]);stamp(r.pts,r.w,r.h,p[0],p[1]);e.preventDefault();return}
  drag=true;brush=st.S[p[1]*N+p[0]]?0:1;paint(e);e.preventDefault()});
 cv.addEventListener("pointermove",function(e){if(drag)paint(e)});
 window.addEventListener("pointerup",function(){drag=false});
 var onR=function(){if(!cv.isConnected){window.removeEventListener("resize",onR);return}draw()};window.addEventListener("resize",onR);
 draw()};

if(/^#(mixed|life)$/.test(location.hash)&&typeof route==="function")route();
})();
