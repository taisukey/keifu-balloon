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
"1","00:00:01.000 --> 00:00:06.000","<v Sato>Good morning. Today we will check the installation of the new temperature sensors.</v>","",
"2","00:00:07.000 --> 00:00:13.000","<v Takahashi>Hello. I placed the gateway next to the distribution board on the third floor.</v>","",
"3","00:00:14.000 --> 00:00:16.000","<v Ito>Yes.</v>","",
"4","00:00:17.000 --> 00:00:24.000","<v Sato>How is the battery life? With the previous model it ran out in half a year, and replacing it was hard work.</v>","",
"5","00:05:24.000 --> 00:05:31.000","Sorry, my connection had dropped. About an hour of readings from the third floor is missing.","",
"6","00:05:32.000 --> 00:05:37.000","<v Takahashi>No problem. The sensor kept that part on its side, and it all arrived together afterwards.</v>",""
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
["Tanaka",0,4,"Good morning. Let's start our morning check-in — fifteen minutes, as usual."],
["Sasaki",1,6,"Morning. Yesterday I fixed the wording on the order screen and sent it out for review."],
["Sasaki",1,5,"Today I'll fix the sort order on the list screen. It should be done by noon."],
["Suzuki",1,7,"Good morning. We had three enquiries yesterday; two are answered. I'll reply to the last one this morning."],
["Takagi",1,4,"Morning. Yesterday I was setting up the new laptop."],
["Takagi",25,8,"Sorry, screen sharing took a while. Today I'll finish the setup and prepare tomorrow's meeting notes."],
["Tanaka",1,5,"Is anything blocking anyone?"],
["Suzuki",1,6,"Could someone check my reply draft? It only takes about five minutes."],
["Sasaki",1,3,"I'll take a look, and ping you when it's done."],
["Tanaka",1,4,"Thank you. Let's have a good day, everyone."]
];
var TURNS_UNDECIDED = [
["Takano",0,6,"Let's settle the date for next month's all-hands. We have three candidates."],
["Tamura",2,5,"I'd prefer the first week. The end of the month is closing time and busy."],
["Okada",2,5,"The second week clashes with my business trip. How about the third?"],
["Takano",45,4,"Hmm… the third week depends on whether we can book the room."],
["Tamura",2,6,"We could reserve the room first and decide afterwards."],
["Okada",120,5,"Sorry, I was thinking. Shouldn't we first agree on what this meeting is for?"],
["Takano",3,6,"It's a review of the first half and sharing plans for the second. That hasn't changed."],
["Tamura",2,4,"So it comes down to the first week or the third."],
["Okada",75,6,"…Either works for me, honestly. Please decide by everyone else's schedule."],
["Takano",2,5,"That won't settle it. Let's narrow it to two candidates today and take it away."],
["Tamura",1,3,"Understood."],
["Okada",1,4,"We'll continue at the same time next week."]
];

var TURNS_SUPPORT = [
["Sato",0,5,"Thank you for calling. This is Sato from support."],
["Murakami",1,6,"Hello — the rice cooker that arrived yesterday won't turn on."],
["Sato",1,5,"I'm sorry for the trouble. May I ask for the model number?"],
["Murakami",2,4,"Let me see, it's on the bottom. It's the RC-10."],
["Sato",1,6,"Thank you. I'll check the stock and your warranty — one moment, please."],
["Sato",35,7,"Thank you for waiting. You're within warranty, so we'll replace it free of charge. We'll collect it tomorrow."],
["Murakami",1,4,"That's a relief. I've kept the box."],
["Sato",1,6,"Please put it back in the original box. The driver will bring the return label."],
["Murakami",1,3,"Understood. Thank you."],
["Sato",1,5,"The new one arrives the day after tomorrow. Is there anything else I can help with?"],
["Murakami",1,3,"No, that's all. Thank you very much."]
];

var TURNS_INTERVIEW = [
["Nakamura",0,5,"Thank you for coming in today. Could you start by introducing yourself?"],
["Hayashi",1,8,"My name is Hayashi. For five years I handled stock control at a retail store. I like working with numbers, and I ran the monthly stocktake."],
["Kobayashi",1,5,"What made you apply to our company?"],
["Hayashi",20,7,"You build your tools by listening to the people on the floor. I felt my experience could be useful here."],
["Nakamura",1,5,"If you had to name one strength and one weakness?"],
["Hayashi",1,7,"My strength is planning ahead. My weakness is that I sometimes think too long before I start."],
["Kobayashi",1,4,"How do you deal with that weakness?"],
["Hayashi",1,6,"I start small and fix things as I go. Lately I make a point of moving my hands sooner."],
["Nakamura",1,4,"Thank you. Do you have any questions for us?"],
["Hayashi",1,5,"Could you tell me the size of the team I'd join, and what a typical day looks like?"]
];

var TURNS_FAMILY = [
["Haru",0,5,"Hello, can you see me? I heard you're coming over this weekend."],
["Miki",1,5,"We can see you. We'll arrive around eleven on Saturday — let's have lunch together."],
["Sora",1,3,"Grandma, are the tomatoes in your garden red yet?"],
["Haru",1,6,"They are. I'll save some for you. Is the train change all right?"],
["Miki",65,6,"Sorry, I stepped away — the kettle was boiling. Only one change, it's fine."],
["Sora",1,4,"I'm bringing my board game. I'll play it with you, Grandma."],
["Haru",1,5,"Lovely. Then I'll make custard pudding for our snack."],
["Miki",1,5,"We'll take the four o'clock train back on Sunday. No need to see us off at the station."],
["Haru",1,4,"All right. Travel safe, all of you."],
["Sora",1,2,"Okay, bye-bye!"],
["Miki",1,3,"See you Saturday. Bye for now."]
];

var TURNS_DINNER = [
["Sachiko",0,4,"What shall we have for dinner tonight? There's chicken and cabbage in the fridge."],
["Yui",1,3,"Curry! Not yesterday's leftovers, a fresh one."],
["Kenji",1,4,"We had curry last week too. How about a hot pot?"],
["Sachiko",1,4,"We're out of napa cabbage for a hot pot. Shall I go and buy some?"],
["Yui",1,3,"It's cold, so hot pot. Curry tomorrow."],
["Kenji",40,5,"I checked the fridge. There's half a cabbage at the back, and tofu as well."],
["Sachiko",1,4,"Then it's a hot pot tonight. Udon noodles to finish."],
["Yui",1,2,"Yay!"],
["Kenji",1,4,"Miso or soy sauce for the broth?"],
["Sachiko",1,3,"Miso today. Yui, wipe the table for me."],
["Yui",1,2,"Okay!"]
];

var TURNS_HOSPITAL = [
["Reception",0,4,"Good morning. May I have the name on your appointment?"],
["Ota",1,4,"It's Ota, for ten o'clock. I'm afraid I forgot my insurance card."],
["Reception",1,5,"That's all right. We'll take today as self-pay, and settle it next time you bring the card."],
["Ota",1,3,"Thank you. It's my knee today."],
["Reception",1,6,"One moment, please. I'll check the appointment list and the queue."],
["Reception",30,6,"Thank you for waiting. We'll call you around ten twenty. Please fill in this questionnaire."],
["Ota",1,3,"Of course. Do you have a pen?"],
["Reception",1,3,"Please use this one, and hand the form back when you're done."],
["Ota",1,2,"Thank you."],
["Reception",1,4,"Please take a seat. We'll call your name."]
];

var TURNS_MOVING = [
["Ishikawa",0,5,"Thank you for calling Ishikawa Moving. How can I help?"],
["Mori",1,5,"I'd like to move on the fifteenth of next month, from a two-bedroom flat to a house."],
["Ishikawa",1,5,"Certainly. Let me ask about your belongings. Any large furniture?"],
["Mori",1,6,"A fridge and a washing machine, two beds and three bookshelves. About forty boxes, I think."],
["Ishikawa",1,6,"Understood. One two-tonne truck and a crew of three should do it. Let me check the truck schedule."],
["Ishikawa",25,7,"Thank you for waiting. The morning slot on the fifteenth is free. The estimate is 128,000 yen, tax included."],
["Mori",1,4,"That's more than I expected. Would a weekday be cheaper?"],
["Ishikawa",1,6,"Thursday the thirteenth would be 105,000 yen. The afternoon slot takes another 5,000 off."],
["Mori",1,4,"The afternoon slot, please. Can you supply boxes?"],
["Ishikawa",1,5,"We deliver twenty boxes free. Extra boxes are 110 yen each."],
["Mori",1,3,"Then I'll book the afternoon of the thirteenth."],
["Ishikawa",1,5,"Thank you. We'll call tomorrow to confirm."]
];

var TURNS_FOLKTALE = [
["Narrator",0,7,"Long ago, in a village at the foot of the mountains, there lived an old charcoal maker and his wife."],
["Old man",1,5,"Wife, something strange happened in the mountains today."],
["Old woman",1,3,"Oh my. What happened?"],
["Old man",1,7,"I freed a fox cub from a trap, and it turned and bowed to me three times."],
["Narrator",1,6,"That night, there came a knocking at the door. Tap, tap, tap."],
["Old woman",30,4,"…Who could that be, at this time of night?"],
["Old man",1,4,"Let's open it. They must be freezing."],
["Narrator",1,7,"Outside the door stood a little girl, covered in snow and shivering."],
["Old woman",1,5,"Oh, come in, come in. Warm yourself by the fire."],
["Old man",1,5,"What's your name, little one?"],
["Narrator",1,8,"The girl said only 'Kon', and smiled. And so their life together began."],
["Narrator",2,5,"The story continues tomorrow. Good night."]
];

var TURNS_DETECTIVE = [
["Shirai",0,5,"Sir, the warehouse door was locked from the inside last night. A locked room."],
["Kuroda",1,5,"And the windows? The shutters and the latches?"],
["Shirai",1,5,"The windows were latched too. But the mesh on the vent was coming loose."],
["Kuroda",1,6,"How wide is the vent? Not wide enough for a person, surely."],
["Shirai",1,4,"About thirty centimetres. No adult could pass."],
["Kuroda",60,5,"…No. What passes through isn't a person. It's a string. The latch can be worked from outside with a string."],
["Shirai",1,4,"A string? How?"],
["Kuroda",1,7,"Loop it over the latch knob and pull it through the vent. Draw the string out afterwards, and nothing remains."],
["Shirai",1,5,"Then the culprit is someone who could get behind the warehouse."],
["Kuroda",1,6,"Exactly. Did you photograph the footprints at the back before the rain washed them away?"],
["Shirai",1,3,"Yes, all of them."]
];

var DATASETS = {
  short: { label:"Short meeting", cues: parseVTT(VTT),
           note:"Short meeting: 3 people, 6 utterances, one 5-minute pause, one line with no speaker." },
  standup: { label:"Morning standup", cues: buildTurns(TURNS),
             note:"Morning standup: 4 people, 10 utterances, with one 25-second pause while a screen is shared." },
  undecided: { label:"The undecided meeting", cues: buildTurns(TURNS_UNDECIDED),
               note:"The undecided meeting: 3 people, 12 utterances, with silences of 45 seconds, 2 minutes and 75 seconds. Nothing is decided." },
  support: { label:"Support call", cues: buildTurns(TURNS_SUPPORT),
             note:"Support call: 2 people, 11 utterances, with one 35-second pause while the agent checks." },
  interview: { label:"Job interview", cues: buildTurns(TURNS_INTERVIEW),
               note:"Job interview: 3 people, 10 utterances, with one 20-second pause while the candidate thinks." },
  family: { label:"Family video call", cues: buildTurns(TURNS_FAMILY),
            note:"Family video call: 3 people, 11 utterances, with one pause of 1 minute 5 seconds while the kettle boils." },
  dinner: { label:"Deciding dinner", cues: buildTurns(TURNS_DINNER),
            note:"Deciding dinner: 3 people, 11 utterances, with one 40-second pause while someone checks the fridge." },
  hospital: { label:"Hospital reception", cues: buildTurns(TURNS_HOSPITAL),
              note:"Hospital reception: 2 people, 10 utterances, with one 30-second pause while the desk checks the queue." },
  moving: { label:"Moving quote call", cues: buildTurns(TURNS_MOVING),
            note:"Moving quote call: 2 people, 12 utterances. Quotes of 128,000 and 105,000 yen, with one 25-second pause to check the truck schedule." },
  folktale: { label:"A folktale", cues: buildTurns(TURNS_FOLKTALE),
              note:"A folktale: 3 voices, 12 utterances, with one 30-second pause after the knock at the door." },
  detective: { label:"The detective and the assistant", cues: buildTurns(TURNS_DETECTIVE),
               note:"The detective and the assistant: 2 people, 11 utterances, with one 60-second silence while the detective thinks." }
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
  tracknoteEl.textContent = "The bar is the real time axis; the hatched spans are silences (" +
    (gaps.length ? gaps.map(gapLabel).join(", ") : "none") +
    " of " + fmt(cur.total) + " in total). Playback is compressed, but pauses are never skipped — each one appears as a marker. Full playback takes about " +
    Math.round(cur.totalPlay) + " seconds.";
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
function setBtn(){ playBtn.textContent = playing ? "❚❚ Pause" : (stepIdx>=cur.steps.length ? "↺ Replay" : "▶ Play"); }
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
