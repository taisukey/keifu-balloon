"use strict";
/* ============ 短い会議：見本 VTT（keifu-mcp examples/sample-meeting.vtt と同じ架空データ） ============ */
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

/* ============ 長い会議：架空の実形データ（プロジェクト定例、4人） ============
   [話者, 前の発話からの間（秒）, 発話の長さ（秒）, 本文]
   発話の長さは極端にばらつかせてある：相づち2〜5字、通常の応答、
   報告と説明の長文2件。間は 40秒／3分／12分 の3種。[不明] は話者 null で2件。 */
var LONG_TURNS = [
["佐藤",0,8,"では、定例を始めます。今日は配送ドック改修の進捗確認と、来週の立入検査に向けた宿題の整理が中心です。"],
["高橋",2,2,"はい。"],
["伊藤",1,3,"お願いします。"],
["渡辺",2,22,"現況を報告します。ドック側の基礎工事は先週金曜に完了し、検査も一回で通りました。シャッターの部材は月曜に入荷済みで、取付は水曜から金曜の三日間を見ています。一方で、搬入路の舗装は雨の影響で二日遅れており、養生期間を考えると当初の計画より三日ほど後ろ倒しになります。警備室の移設については、配線工事の業者が来週しか空いておらず、こちらも調整中です。資材置き場の仮設フェンスは設置済みで、通行証の発行も昨日までに全員分そろっています。全体としては、月末の引き渡し目標に対して予備日が二日残っている計算で、致命的な遅れではありませんが、これ以上の天候悪化があると厳しくなります。"],
["佐藤",3,6,"ありがとう。搬入口のシャッター工事は予定どおりですか。"],
["渡辺",2,5,"はい、来週火曜に完了予定です。"],
["高橋",40,14,"すみません、少し遅れました。フォークリフトの点検記録を確認したのですが、先月分のサイン漏れが二件ありました。"],
["伊藤",1,2,"了解です。"],
["渡辺",1,3,"助かります。"],
["佐藤",2,5,"サイン漏れは誰の分ですか。"],
["高橋",1,8,"夜勤の担当者分です。本人に今日中に確認してもらいます。"],
["佐藤",180,7,"休憩を挟みました。再開します。次は立入検査の立会い範囲です。伊藤さん、お願いします。"],
["伊藤",2,26,"検査の立会い範囲について説明します。今回の立入検査では、まず搬入口まわりの安全設備、具体的にはインターホン、非常停止ボタン、誘導灯の三点が重点的に見られます。次に、シャッターの開閉動作と障害物センサーの反応が実際に動かして確認されます。書類側では、点検記録の原本と、工事中の写真記録、それと警備室移設に伴う配線図の最新版が必要です。写真記録については、先月分の一部に日付の入っていないものが混ざっているので、検査までに撮り直すか、撮影日時を証明できる形で補足資料を付ける必要があります。当日は私と渡辺さんで対応し、佐藤さんには全体の進行をお願いしたいと考えています。質疑はその場で答えられる範囲で答え、持ち帰りになった項目は翌営業日までに回答する段取りです。"],
["渡辺",2,3,"なるほど。"],
["佐藤",1,4,"質問はありますか。"],
[null,2,6,"その件は先週の資料の三ページ目に載っています。"],
["高橋",1,2,"はい。"],
["佐藤",1,3,"では次に進みます。"],
["渡辺",1,2,"一点だけ。"],
["佐藤",1,2,"どうぞ。"],
["渡辺",1,6,"警備室の鍵の受け渡しは当日で良いですか。"],
["伊藤",1,4,"当日で大丈夫です。"],
["佐藤",720,7,"お待たせしました。先方の担当者が到着したので、最後の確認に入ります。"],
["高橋",2,12,"先方からは、引き渡し日の候補を二つ出してほしいと依頼がありました。"],
["渡辺",2,18,"候補日は、予備日を残すなら二十六日と二十八日が現実的だと思います。二十六日は舗装の養生明け直後なので、余裕を見るなら二十八日が無難です。"],
["佐藤",2,5,"では両方出しましょう。"],
[null,3,6,"二十八日だと警備の手配が間に合うか微妙です。"],
["伊藤",1,6,"警備会社には今日中に確認します。"],
["高橋",2,3,"お願いします。"],
["佐藤",2,9,"他に懸念はありますか。なければ次回日程を決めます。"],
["渡辺",1,6,"次回は検査の前日が良いと思います。"],
["伊藤",1,3,"賛成です。"],
["高橋",1,3,"私も大丈夫です。"],
["佐藤",2,6,"では前日の午前十時からで確定します。"],
["渡辺",2,5,"資料は前々日までに共有します。"],
["佐藤",1,4,"ありがとうございます。"],
["伊藤",2,7,"写真の撮り直しは私が担当します。"],
["高橋",1,5,"点検記録のサインも今日中に揃えます。"],
["渡辺",2,3,"了解です。"],
["佐藤",2,6,"では、本日は以上です。お疲れさまでした。"]
];
function buildLong(){
  var out = [], t = 0;
  LONG_TURNS.forEach(function(r){
    t += r[1];
    var start = t; t += r[2];
    out.push({start:start, end:t, speaker:r[0], text:r[3]});
  });
  return out;
}

var WHISPER_CUES = [{"start": 0.0, "end": 4.84, "speaker": "田中", "text": "おはようございます では来週の出荷スケジュールの確認を始めます"}, {"start": 5.0, "end": 6.92, "speaker": "鈴木", "text": "おはようございます"}, {"start": 8.96, "end": 9.38, "speaker": "佐藤", "text": "お願いします"}, {"start": 9.54, "end": 13.52, "speaker": "田中", "text": "まず鈴木さんから財庫の状況を教えてください"}, {"start": 14.44, "end": 38.98, "speaker": "鈴木", "text": "はいビストンの財庫は先週の時点で320個ありましたが今週の出荷で180個を使いましたので残りは140個ですクランクシャフトは来週の月曜日に入荷予定で数量は200本と聞いていますもし入荷が遅れる場合は組立ラインの日程をついたちずらす必要があります"}, {"start": 40.05, "end": 40.87, "speaker": "佐藤", "text": "了解です"}, {"start": 42.02, "end": 45.08, "speaker": "田中", "text": "ありがとうございます 次に検査の件です"}, {"start": 51.09, "end": 56.33, "speaker": "佐藤", "text": "検査については先鋒の担当者から金曜日に連絡がありました"}, {"start": 56.96, "end": 59.1, "speaker": "田中", "text": "何か問題がありましたか"}, {"start": 59.22, "end": 63.72, "speaker": "佐藤", "text": "いえ処理の形式を少し変えてほしいという依頼でした"}, {"start": 64.72, "end": 68.54, "speaker": "鈴木", "text": "承知しました様式は私の方で直しておきます"}, {"start": 69.46, "end": 75.36, "speaker": "田中", "text": "では今日の確認は以上です 次回は水曜日の午前10時に集まりましょう"}, {"start": 75.58, "end": 78.1, "speaker": "鈴木", "text": "はいよろしくお願いします"}, {"start": 78.95, "end": 80.37, "speaker": "佐藤", "text": "お疲れさまでした"}];

var DATASETS = {
  short: { label:"短い会議", cues: parseVTT(VTT),
           note:"短い会議：3人、6発話、5分の間1つ、発言者不明1行。" },
  long:  { label:"長い会議", cues: buildLong(),
           note:"長い会議：4人、40発話。相づちの短文から約330字の長文まで、長さの違う発話を混ぜてあります。間は40秒／3分／12分の3つ、発言者不明2行。" },
  whisper: { label:"音声起こし", cues: WHISPER_CUES,
           note:"音声起こし：合成音声の会議（3人、14発話、約81秒）を faster-whisper (small) で起こし、from_transcript で変換した実データ。話者名は話者分離の代替として生成時の台本から時刻照合で付けたもの（Whisper 自身は話者を出しません）。途中に本物の6秒の沈黙があります。" }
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
  gapSec = Math.round(gapSec*10)/10;
  if (gapSec >= 60){
    var m = Math.floor(gapSec/60), s = Math.round((gapSec % 60)*10)/10;
    return m + "分" + (s ? s + "秒" : "") + "の沈黙";
  }
  return gapSec + "秒の沈黙";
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
  tracknoteEl.textContent = "バーは実時間軸です。斜線の区間が沈黙（" +
    (gaps.length ? gaps.map(gapLabel).join("、") : "なし") +
    "／全 " + fmt(cur.total) + "）。再生は圧縮していますが、間は飛ばさず印で見せます。再生の全長は約 " +
    Math.round(cur.totalPlay) + " 秒です。";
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
  who.textContent = c.speaker ? c.speaker : "[不明]";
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
  el.innerHTML = "間に <b>" + gapLabel(gapSec) + "</b>";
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
document.getElementById("dataBar").addEventListener("click", function(e){
  var b = e.target.closest("[data-data-btn]");
  if (b && b.getAttribute("data-data-btn") !== cur.key) loadData(b.getAttribute("data-data-btn"));
});

var timer = null, stepIdx = 0, playing = false;
var playBtn = document.getElementById("playBtn");
function setBtn(){ playBtn.textContent = playing ? "❚❚ 止める" : (stepIdx>=cur.steps.length ? "↺ もう一度" : "▶ 再生"); }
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
