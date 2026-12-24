try{var m=localStorage.getItem("keifu-mode");if(m!=="light"&&m!=="dark")m="system";document.documentElement.setAttribute("data-mode",m);}catch(e){document.documentElement.setAttribute("data-mode","system");}

(function () {
  var KEY = "keifu-mode", ORDER = ["system", "light", "dark"];
  var btn = document.getElementById("modeBtn");
  if (!btn) return;
  function apply(m) {
    document.documentElement.setAttribute("data-mode", m);
    btn.textContent = "mode: " + m;
  }
  var cur = "system";
  try { cur = localStorage.getItem(KEY) || "system"; } catch (e) {}
  if (ORDER.indexOf(cur) < 0) cur = "system";
  apply(cur);
  btn.addEventListener("click", function () {
    cur = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
    try { localStorage.setItem(KEY, cur); } catch (e) {}
    apply(cur);
  });
})();

"use strict";
function parseTime(s){
  var main = s.split(".")[0];
  var parts = main.split(":");
  var v = 0;
  for (var i=0;i<parts.length;i++) v = v*60 + parseInt(parts[i],10);
  return v;
}
function parseVTT(text){
  var blocks = text.replace(/\r/g,"").split(/\n\n+/), out = [];
  blocks.forEach(function(b){
    var lines = b.split("\n").filter(function(x){return x.trim()!=="";});
    var ti = -1;
    for (var i=0;i<lines.length;i++) if (lines[i].indexOf("-->")>=0){ ti=i; break; }
    if (ti<0) return;
    var parts = lines[ti].split("-->");
    var start = parseTime(parts[0].trim()), end = parseTime(parts[1].trim().split(" ")[0]);
    var body = lines.slice(ti+1).join(" ");
    var speaker = null;
    var m = body.match(/<v\s+([^>]+)>([\s\S]*?)<\/v>/);
    if (m){ speaker = m[1]; body = m[2]; }
    out.push({start:start, end:end, speaker:speaker, text:body.trim()});
  });
  return out;
}


var VTT = [
"WEBVTT","",
"1","00:00:01.000 --> 00:00:06.000","<v Sato>Buongiorno. Oggi verifichiamo l'installazione dei nuovi sensori di temperatura.</v>","",
"2","00:00:07.000 --> 00:00:13.000","<v Takahashi>Buongiorno. Ho posizionato il gateway accanto al quadro elettrico, al terzo piano.</v>","",
"3","00:00:14.000 --> 00:00:16.000","<v Ito>Sì.</v>","",
"4","00:00:17.000 --> 00:00:24.000","<v Sato>Quanto dura la batteria? Con il modello precedente si esauriva in sei mesi, e sostituirla era un lavoro faticoso.</v>","",
"5","00:05:24.000 --> 00:05:31.000","Scusate, la connessione mi era caduta. Manca circa un'ora di letture del terzo piano.","",
"6","00:05:32.000 --> 00:05:37.000","<v Takahashi>Va bene. Il sensore ha conservato quella parte, ed è arrivata tutta insieme in seguito.</v>",""
].join("\n");


function buildTurns(turns){
  var out = [], t = 0;
  turns.forEach(function(r){
    t += r[1];
    var start = t; t += r[2];
    out.push({start:start, end:t, speaker:r[0], text:r[3]});
  });
  return out;
}
var TURNS = [
["Tanaka",0,4,"Buongiorno. Cominciamo il nostro punto del mattino — quindici minuti, come sempre."],
["Sasaki",1,6,"Buongiorno. Ieri ho sistemato il testo della schermata d'ordine e l'ho mandato in revisione."],
["Sasaki",1,5,"Oggi sistemo l'ordinamento della schermata elenco. Dovrebbe essere pronto per mezzogiorno."],
["Suzuki",1,7,"Buongiorno. Ieri abbiamo ricevuto tre richieste; a due ho già risposto. Rispondo all'ultima stamattina."],
["Takagi",1,4,"Buongiorno. Ieri stavo configurando il nuovo portatile."],
["Takagi",25,8,"Scusate, la condivisione dello schermo ha richiesto un po' di tempo. Oggi finisco la configurazione e preparo gli appunti per la riunione di domani."],
["Tanaka",1,5,"C'è qualcosa che blocca qualcuno?"],
["Suzuki",1,6,"Qualcuno può dare un'occhiata alla bozza della mia risposta? Bastano circa cinque minuti."],
["Sasaki",1,3,"La guardo io, e ti avviso quando ho finito."],
["Tanaka",1,4,"Grazie. Buona giornata a tutti."]
];
var DATASETS = {
  short: { label:"Riunione breve", cues: parseVTT(VTT),
           note:"Riunione breve: 3 persone, 6 interventi, una pausa di 5 minuti, una riga senza oratore." },
  standup: { label:"Punto del mattino", cues: buildTurns(TURNS),
             note:"Punto del mattino: 4 persone, 10 interventi, con una pausa di 25 secondi mentre si condivide lo schermo." }
};
/* ============ 再生スケジュール（圧縮） ============
   表示時間は「文字数」で決める：0.4秒 ＋ 1文字あたり0.018秒、下限0.5秒・上限3.0秒。
   （旧版は実時間×SPEED だったが、長い会議では実時間と文字数がずれるため、
    読む時間に寄せた規則へ統一した。短い会議の全長は旧版とほぼ同じになる。）
   間：3秒以下は 0.3 秒の小休止、3秒超は「間の印」を出す（10秒超は 1.5 秒、それ以外は 0.7 秒見せる。飛ばさない）。 */
var GAP_LONG = 10, KEEP_FRESH = 8;
function charDur(text){ return Math.min(3.0, Math.max(0.5, 0.4 + text.length * 0.018)); }
function buildSteps(cues){
  var steps = [];
  cues.forEach(function(c, i){
    if (i>0){
      var g = c.start - cues[i-1].end;
      if (g > 3) steps.push({type:"gap", gapSec:g, dur: g>GAP_LONG ? 1.5 : 0.7});
      else steps.push({type:"gap", gapSec:g, dur:0.3});
    }
    steps.push({type:"cue", cue:c, dur:charDur(c.text)});
  });
  return steps;
}

var stage = document.getElementById("stage");
var clockEl = document.getElementById("clock");
var fillEl = document.getElementById("fill");
var trackEl = document.getElementById("track");
var dataNoteEl = document.getElementById("dataNote");
var tracknoteEl = document.getElementById("tracknote");

var cur = null; /* {key, cues, steps, total, speakers, totalPlay} */
function fmt(s){ var m=Math.floor(s/60), ss=Math.floor(s%60); return (m<10?"0":"")+m+":"+(ss<10?"0":"")+ss; }
function gapLabel(gapSec){
  if (gapSec >= 60){
    var m = Math.floor(gapSec/60), s = gapSec % 60;
    return m + " min" + (s ? " " + s + " s" : "") + " di silenzio";
  }
  return gapSec + " secondi di silenzio";
}
function loadData(key){
  var d = DATASETS[key];
  var speakers = [];
  d.cues.forEach(function(c){ if (c.speaker && speakers.indexOf(c.speaker)<0) speakers.push(c.speaker); });
  var steps = buildSteps(d.cues);
  cur = { key:key, cues:d.cues, steps:steps, speakers:speakers,
          total: d.cues.length ? d.cues[d.cues.length-1].end : 0,
          totalPlay: steps.reduce(function(a,s){return a+s.dur;},0) };
  /* 進捗バー：全ての間（3秒超）を斜線区間として実時間軸へ置く */
  trackEl.querySelectorAll(".gapseg").forEach(function(e){ e.remove(); });
  d.cues.forEach(function(c, i){
    if (i===0) return;
    var g = c.start - d.cues[i-1].end;
    if (g > 3){
      var seg = document.createElement("div");
      seg.className = "gapseg";
      seg.style.left = (d.cues[i-1].end/cur.total*100)+"%";
      seg.style.width = (g/cur.total*100)+"%";
      trackEl.insertBefore(seg, fillEl);
    }
  });
  var gaps = [];
  d.cues.forEach(function(c, i){ if (i>0){ var g=c.start-d.cues[i-1].end; if (g>3) gaps.push(g); } });
  dataNoteEl.textContent = d.note;
  tracknoteEl.textContent = "La barra è l'asse del tempo reale; i tratti tratteggiati sono i silenzi (" +
    (gaps.length ? gaps.map(gapLabel).join(", ") : "nessuno") +
    " su " + fmt(cur.total) + " in totale). La riproduzione è compressa, ma le pause non vengono mai saltate: ognuna appare come un segno. La riproduzione completa dura circa " +
    Math.round(cur.totalPlay) + " secondi.";
  var dsel = document.getElementById("dataSel");
  if (dsel && dsel.value !== key) dsel.value = key;
  reset();
}

function sideOf(c){
  if (!c.speaker) return "center";
  var idx = cur.speakers.indexOf(c.speaker);
  return idx % 2 === 1 ? "right" : "left";
}
/* shout（破裂形）／electronic（角落とし）の下地 SVG。実ストローク。
   形は吹き出しの実寸（px）から JS で生成する：トゲの谷の深さは大きさによらず
   12px 一定に保ち、CSS の余白（縦36px・横50px）が必ず上回る＝字は常に安全域の中。
   （viewBox を引き伸ばす方式だと、背の高い吹き出しで谷が深くなり字に掛かるため） */
var BUBSVG = '<svg class="bubsvg" preserveAspectRatio="none" aria-hidden="true">'
  + '<polygon class="shape shape-burst" points=""/>'
  + '<polygon class="shape shape-elec" points=""/>'
  + '</svg>';
function burstPoints(w, h){
  var D = 12, step = 46, pts = [];
  function edge(x0,y0,x1,y1,nx,ny){
    var len = Math.hypot(x1-x0, y1-y0), n = Math.max(2, Math.round(len/step));
    for (var i=0;i<n;i++){
      var t = i/n; pts.push((x0+(x1-x0)*t).toFixed(1) + "," + (y0+(y1-y0)*t).toFixed(1));
      var tm = (i+0.5)/n; pts.push((x0+(x1-x0)*tm+nx*D).toFixed(1) + "," + (y0+(y1-y0)*tm+ny*D).toFixed(1));
    }
  }
  edge(0,0,w,0,0,1); edge(w,0,w,h,-1,0); edge(w,h,0,h,0,-1); edge(0,h,0,0,1,0);
  return pts.join(" ");
}
function elecPoints(w, h){
  var C = 16;
  return C+",0 "+w+",0 "+w+","+(h-C)+" "+(w-C)+","+h+" 0,"+h+" 0,"+C;
}
function shapeBubble(b){
  var svg = b.querySelector(".bubsvg");
  if (!svg) return;
  var w = b.offsetWidth, h = b.offsetHeight;
  if (!w || !h) return;
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  svg.querySelector(".shape-burst").setAttribute("points", burstPoints(w, h));
  svg.querySelector(".shape-elec").setAttribute("points", elecPoints(w, h));
}
function shapeAll(){ stage.querySelectorAll(".bubble").forEach(shapeBubble); }
/* 舞台の管理：直近 KEEP_FRESH 件より前を薄くする（間の印も数える） */
function ageOld(){
  var kids = stage.children;
  for (var i=0;i<kids.length;i++){
    kids[i].classList.toggle("aged", i < kids.length - KEEP_FRESH);
  }
}
function addBubble(c){
  var row = document.createElement("div");
  row.className = "row " + sideOf(c);
  var b = document.createElement("div");
  b.className = "bubble" + (c.speaker ? "" : " unknown");
  b.insertAdjacentHTML("afterbegin", BUBSVG);
  var who = document.createElement("span");
  who.className = "who";
  who.textContent = c.speaker ? c.speaker : "[sconosciuto]";
  b.appendChild(who);
  b.appendChild(document.createTextNode(c.text));
  row.appendChild(b);
  stage.appendChild(row);
  shapeBubble(b);
  ageOld();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ row.classList.add("show"); }); });
  return row;
}
function addGapMark(gapSec){
  var el = document.createElement("div");
  el.className = "gapmark";
  el.innerHTML = "<b>" + gapLabel(gapSec) + "</b>";
  stage.appendChild(el);
  ageOld();
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ el.classList.add("show"); }); });
  return el;
}

/* スタイル切替：stage の data-style を変えるだけ。全吹き出しへ即時に効く（再生中も可） */
function setStyle(name){
  stage.setAttribute("data-style", name);
  document.querySelectorAll("[data-style-btn]").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-style-btn")===name ? "true" : "false");
  });
  shapeAll();
  stage.scrollTop = stage.scrollHeight;
}
window.addEventListener("resize", shapeAll);
document.getElementById("styleBar").addEventListener("click", function(e){
  var b = e.target.closest("[data-style-btn]");
  if (b) setStyle(b.getAttribute("data-style-btn"));
});
document.getElementById("dataSel").addEventListener("change", function(e){
  if (e.target.value !== cur.key) loadData(e.target.value);
});

var timer = null, stepIdx = 0, playing = false;
var playBtn = document.getElementById("playBtn");
function setBtn(){ playBtn.textContent = playing ? "❚❚ Pausa" : (stepIdx>=cur.steps.length ? "↺ Da capo" : "▶ Riproduci"); }
function advance(){
  if (stepIdx >= cur.steps.length){ playing=false; setBtn(); return; }
  var s = cur.steps[stepIdx++];
  if (s.type === "cue"){ addBubble(s.cue); }
  else if (s.gapSec > 3){ addGapMark(s.gapSec); }
  /* 時計とバーは実時間軸で進める */
  var rt = (s.type==="cue") ? s.cue.end :
    (stepIdx<cur.steps.length && cur.steps[stepIdx].cue ? cur.steps[stepIdx].cue.start : parseFloat(clockEl.dataset.rt||"0"));
  clockEl.dataset.rt = rt;
  clockEl.textContent = fmt(rt) + " / " + fmt(cur.total);
  fillEl.style.width = (rt/cur.total*100) + "%";
  stage.scrollTop = stage.scrollHeight;
  timer = setTimeout(advance, s.dur*1000);
}
function play(){
  if (playing){ clearTimeout(timer); playing=false; setBtn(); return; }
  if (stepIdx >= cur.steps.length) reset();
  playing = true; setBtn(); advance();
}
function reset(){
  clearTimeout(timer); playing=false; stepIdx=0;
  stage.innerHTML=""; fillEl.style.width="0%";
  clockEl.dataset.rt = 0;
  clockEl.textContent = "00:00 / " + fmt(cur.total); setBtn();
}
playBtn.addEventListener("click", play);
document.getElementById("resetBtn").addEventListener("click", reset);

loadData("short");

/* 検証・スクリーンショット用の口（通常利用では使わない） */
window.__proto = {
  get cues(){ return cur.cues; },
  get steps(){ return cur.steps; },
  get totalPlay(){ return cur.totalPlay; },
  get dataKey(){ return cur.key; },
  setStyle: setStyle,
  setData: function(key){ loadData(key); },
  showUpTo: function(n){ reset(); var c=0;
    for (var i=0;i<cur.steps.length && c<n;i++){ var s=cur.steps[i];
      if (s.type==="cue"){ addBubble(s.cue); c++; }
      else if (s.gapSec>3 && c<n){ addGapMark(s.gapSec); } }
    stage.querySelectorAll(".row,.gapmark").forEach(function(e){e.classList.add("show");});
    var last = null; cur.cues.forEach(function(cc,i){ if (i<n) last = cc; });
    if (last){ clockEl.dataset.rt = last.end; clockEl.textContent = fmt(last.end) + " / " + fmt(cur.total);
      fillEl.style.width = (last.end/cur.total*100) + "%"; }
    stage.scrollTop = stage.scrollHeight;
  },
  showCue: function(idx){ reset(); addBubble(cur.cues[idx]);
    stage.querySelectorAll(".row").forEach(function(e){e.classList.add("show");}); },
  showGapAt: function(k){ reset(); var seen=0;
    for (var i=0;i<cur.steps.length;i++){ var s=cur.steps[i];
      if (s.type==="cue"){ addBubble(s.cue); }
      else if (s.gapSec>3){ seen++; addGapMark(s.gapSec); if (seen>=k) break; } }
    stage.querySelectorAll(".row,.gapmark").forEach(function(e){e.classList.add("show");});
    stage.scrollTop = stage.scrollHeight;
  },
  longestIdx: function(){ var bi=0; cur.cues.forEach(function(c,i){ if (c.text.length>cur.cues[bi].text.length) bi=i; }); return bi; },
  showEnd: function(){ this.showUpTo(cur.cues.length); }
};
/* prefers-reduced-motion の時は自動再生しない（元々しない）。動きは CSS で消える。 */
