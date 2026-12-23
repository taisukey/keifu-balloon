"use strict";
/* ============ Short meeting: sample VTT (the same fictional data as keifu-mcp examples/sample-meeting.vtt) ============ */
var VTT = [
"WEBVTT","",
"1","00:00:01.000 --> 00:00:05.000","<v Aoki>Let us start with the delivery schedule for the spring parts order.</v>","",
"2","00:00:06.000 --> 00:00:11.000","<v Bennet>The pistons arrive on the twelfth, the crankshafts a week later.</v>","",
"3","00:00:12.000 --> 00:00:18.000","<v Carla>Then the assembly bench is free from the fifteenth onward.</v>","",
"4","00:00:19.000 --> 00:00:24.000","<v Aoki>Good. Let us check the warehouse count before we commit.</v>","",
"5","00:05:24.000 --> 00:05:30.000","Sorry, the call dropped on my side for a while.","",
"6","00:05:31.000 --> 00:05:37.000","<v Bennet>No problem. The count came back while you were away: all present.</v>",""
].join("\n");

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

var WHISPER_CUES = [{"start": 0.0, "end": 3.74, "speaker": "Harper", "text": "Good morning, let us begin by going over the shipping schedule for next week."}, {"start": 4.73, "end": 5.37, "speaker": "Novak", "text": "Good morning."}, {"start": 6.34, "end": 7.3, "speaker": "Reyes", "text": "Ready when you are."}, {"start": 8.14, "end": 11.42, "speaker": "Harper", "text": "First, Novak, could you bring us up to date on the inventory?"}, {"start": 12.63, "end": 31.77, "speaker": "Novak", "text": "Of course, we had 320 pistons in stock at the end of last week, and this week we shipped 180 of them, so 140 are left. The crankshafts are due in next Monday, and the quantity is 200, I am told. If the delivery slips, we will have to move the assembly line schedule back by a day."}, {"start": 32.66, "end": 33.14, "speaker": "Reyes", "text": "Understood."}, {"start": 34.37, "end": 36.43, "speaker": "Harper", "text": "Thank you. Next, the inspection."}, {"start": 42.79, "end": 46.17, "speaker": "Reyes", "text": "On the inspection, the client contact person wrote to us on Friday."}, {"start": 47.32, "end": 48.26, "speaker": "Harper", "text": "Was there any problem?"}, {"start": 49.31, "end": 52.75, "speaker": "Reyes", "text": "No, they only asked us to change the format of the document slightly."}, {"start": 53.81, "end": 56.25, "speaker": "Novak", "text": "Got it, I will fix the form on my side."}, {"start": 57.28, "end": 61.02, "speaker": "Harper", "text": "That is everything for today. Let us meet again on Wednesday at 10 in the morning."}, {"start": 62.04, "end": 63.68, "speaker": "Novak", "text": "Sounds good. Thank you."}, {"start": 64.54, "end": 65.74, "speaker": "Reyes", "text": "Thanks, everyone."}];

var DATASETS = {
  short: { label:"Short meeting", cues: parseVTT(VTT),
           note:"Short meeting: 3 people, 6 utterances, one 5-minute pause, one line with no speaker." },
  whisper: { label:"From audio", cues: WHISPER_CUES,
           note:"From audio: a meeting in synthesized speech (3 people, 14 utterances, about 66 seconds), transcribed with faster-whisper (small) and converted with from_transcript — real output of the whole pipe. Speaker names were attached by matching word-level timestamps against the generation script, as a stand-in for diarization (Whisper itself does not output speakers). It contains a real 6-second silence." }
};

/* ============ Playback schedule (compressed) ============
   Display time is set by character count: 0.4s + 0.018s per character, minimum 0.5s, maximum 3.0s.
   (The old version used real time x SPEED, but in long meetings real time and character count drift apart,
    so the rule was unified around reading time. The short meeting's total length is about the same as before.)
   Gaps: 3s or less becomes a 0.3s micro-pause; over 3s shows a pause marker (1.5s if over 10s, otherwise 0.7s. Never skipped). */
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
  gapSec = Math.round(gapSec*10)/10;
  if (gapSec >= 60){
    var m = Math.floor(gapSec/60), s = Math.round((gapSec % 60)*10)/10;
    return m + " min" + (s ? " " + s + " s" : "") + " of silence";
  }
  return gapSec + " seconds of silence";
}
function loadData(key){
  var d = DATASETS[key];
  var speakers = [];
  d.cues.forEach(function(c){ if (c.speaker && speakers.indexOf(c.speaker)<0) speakers.push(c.speaker); });
  var steps = buildSteps(d.cues);
  cur = { key:key, cues:d.cues, steps:steps, speakers:speakers,
          total: d.cues.length ? d.cues[d.cues.length-1].end : 0,
          totalPlay: steps.reduce(function(a,s){return a+s.dur;},0) };
  /* Progress bar: every gap (over 3s) is placed on the real time axis as a hatched span */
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
  tracknoteEl.textContent = "The bar is the real time axis; the hatched spans are silences (" +
    (gaps.length ? gaps.map(gapLabel).join(", ") : "none") +
    " of " + fmt(cur.total) + " in total). Playback is compressed, but pauses are never skipped — each one appears as a marker. Full playback takes about " +
    Math.round(cur.totalPlay) + " seconds.";
  document.querySelectorAll("[data-data-btn]").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-data-btn")===key ? "true" : "false");
  });
  reset();
}

function sideOf(c){
  if (!c.speaker) return "center";
  var idx = cur.speakers.indexOf(c.speaker);
  return idx % 2 === 1 ? "right" : "left";
}
/* Underlay SVG for shout (burst) / electronic (corner-cut). A real stroke.
   The shape is generated in JS from the bubble's real size (px): the spike valley depth is held at
   12px regardless of size, and the CSS padding (36px vertical, 50px horizontal) always exceeds it,
   so the text stays inside the safe area.
   (Stretching a viewBox instead would deepen the valleys on tall bubbles until they touched the text.) */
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
/* Stage management: fade everything older than the latest KEEP_FRESH entries (pause markers count too) */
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
  who.textContent = c.speaker ? c.speaker : "[unknown]";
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

/* Style switching: just change the stage's data-style. Applies to every balloon at once (even mid-playback) */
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
document.getElementById("dataBar").addEventListener("click", function(e){
  var b = e.target.closest("[data-data-btn]");
  if (b && b.getAttribute("data-data-btn") !== cur.key) loadData(b.getAttribute("data-data-btn"));
});

var timer = null, stepIdx = 0, playing = false;
var playBtn = document.getElementById("playBtn");
function setBtn(){ playBtn.textContent = playing ? "❚❚ Pause" : (stepIdx>=cur.steps.length ? "↺ Replay" : "▶ Play"); }
function advance(){
  if (stepIdx >= cur.steps.length){ playing=false; setBtn(); return; }
  var s = cur.steps[stepIdx++];
  if (s.type === "cue"){ addBubble(s.cue); }
  else if (s.gapSec > 3){ addGapMark(s.gapSec); }
  /* Clock and bar advance on the real time axis */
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

loadData("whisper");

/* Hooks for verification / screenshots (not used in normal operation) */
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
/* With prefers-reduced-motion there is no autoplay (there never is). Motion is removed in CSS. */
