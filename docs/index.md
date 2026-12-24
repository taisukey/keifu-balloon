---
title: "Phase 5 試作 — 吹き出し再生（文字起こし → アニメ吹き出し）"
lang: ja
---

<style>
:root{ --ink:#151516; --paper:#f7f7f8; --muted:#6b6b70; --line:#d8d8dc; --accent:#d97706; }.pg-index *{box-sizing:border-box}.pg-index{margin:0;background:var(--paper);color:var(--ink);
       font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;}.pg-index .wrap{max-width:680px;margin:0 auto;padding:20px 16px 32px}.pg-index h1{font-size:17px;margin:0 0 4px}.pg-index .sub{color:var(--muted);font-size:12.5px;line-height:1.7;margin:0 0 14px}.pg-index .stage{background:#fff;border:1px solid var(--line);border-radius:14px;
         padding:18px 14px;min-height:340px;max-height:72vh;overflow-y:auto}.pg-index .tracknote{font-size:11.5px;color:var(--muted);margin-top:5px}.pg-index .row{display:flex;margin:0 0 12px;opacity:0;transform:translateY(8px);
       transition:opacity .45s ease,transform .45s ease}.pg-index .row.show{opacity:1;transform:none}.pg-index .row.aged{opacity:.32}.pg-index .gapmark.aged{opacity:.32}.pg-index .row.right{justify-content:flex-end}.pg-index .row.center{justify-content:center}.pg-index .bubble{max-width:78%;padding:9px 13px 10px;position:relative;
          background:#fff;border:1.5px solid var(--ink);line-height:1.55;font-size:14.5px}.pg-index .row.right .bubble{background:var(--ink);color:var(--paper);border-color:var(--ink)}.pg-index .bubble .who{display:block;font-size:11px;color:var(--muted);margin-bottom:2px;font-weight:600}.pg-index .row.right .bubble .who{color:#c9c9ce}.pg-index .bubble.unknown{border:2px dashed var(--accent)!important;background:#fff!important;color:var(--ink)!important}.pg-index .bubble.unknown .who{color:var(--accent)!important}.pg-index .gapmark{display:flex;align-items:center;gap:10px;margin:14px 6px;color:var(--muted);
           font-size:12.5px;opacity:0;transition:opacity .4s ease}.pg-index .gapmark.show{opacity:1}.pg-index .gapmark::before,.pg-index .gapmark::after{content:"";flex:1;border-top:1.5px dashed var(--muted)}.pg-index .gapmark b{color:var(--accent);font-weight:700}.pg-index .bar{display:flex;gap:8px;align-items:center;margin:14px 0 6px;flex-wrap:wrap}.pg-index button{font:inherit;font-size:13.5px;padding:7px 16px;border-radius:999px;cursor:pointer;
         border:1.5px solid var(--ink);background:var(--ink);color:var(--paper)}.pg-index button.ghost{background:transparent;color:var(--ink)}.pg-index .styles{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-index .styles .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-index .styles button{background:transparent;color:var(--ink);font-size:12.5px;padding:5px 12px}.pg-index .styles button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}.pg-index .styles select{font:inherit;font-size:12.5px;padding:5px 10px;border-radius:999px;border:1.5px solid var(--ink);background:var(--paper);color:var(--ink);max-width:100%;cursor:pointer}.pg-index .clock{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto}.pg-index .track{height:6px;background:var(--line);border-radius:3px;position:relative;margin-top:8px}.pg-index .track .fill{position:absolute;left:0;top:0;bottom:0;background:var(--ink);border-radius:3px;width:0%}.pg-index .track .gapseg{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#fff 4px 8px);
                 border-radius:3px}.pg-index .stage[data-style="speech"] .bubble{border-radius:14px}.pg-index .stage[data-style="speech"] .bubble::after{content:"";position:absolute;bottom:-7px;left:22px;
    width:12px;height:12px;background:inherit;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);
    transform:rotate(45deg) skew(12deg,12deg)}.pg-index .stage[data-style="speech"] .row.right .bubble::after{left:auto;right:22px}.pg-index .stage[data-style="speech"] .row.center .bubble::after{display:none}.pg-index .stage[data-style="speech"] .bubble.unknown::after{display:none}.pg-index .stage[data-style="thought"] .bubble{border-radius:50%;max-width:64%;
    padding:20px 28px 22px;text-align:center}.pg-index .stage[data-style="thought"] .bubble .who{text-align:center}.pg-index .stage[data-style="thought"] .bubble::before{content:"";position:absolute;bottom:-12px;left:30px;
    width:9px;height:9px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-index .stage[data-style="thought"] .bubble::after{content:"";position:absolute;bottom:-22px;left:22px;
    width:5px;height:5px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-index .stage[data-style="thought"] .row.right .bubble::before{left:auto;right:30px}.pg-index .stage[data-style="thought"] .row.right .bubble::after{left:auto;right:22px}.pg-index .stage[data-style="thought"] .row{margin-bottom:26px}.pg-index .stage[data-style="thought"] .bubble.unknown::before,.pg-index .stage[data-style="thought"] .bubble.unknown::after{display:none}.pg-index .stage[data-style="shout"] .bubble{border:none;background:transparent!important;
    padding:36px 50px 38px;max-width:88%;isolation:isolate}.pg-index .stage[data-style="shout"] .row.right .bubble{color:var(--paper)}.pg-index .stage[data-style="whisper"] .bubble{border:1.5px dashed var(--muted);border-radius:14px;
    color:var(--muted);font-size:13px;background:#fff}.pg-index .stage[data-style="whisper"] .row.right .bubble{background:#fff;color:var(--muted);border-color:var(--muted)}.pg-index .stage[data-style="whisper"] .row.right .bubble .who{color:var(--muted)}.pg-index .stage[data-style="narration"] .bubble{border-radius:0;border:1.5px solid var(--ink);
    outline:1px solid var(--ink);outline-offset:3px}.pg-index .stage[data-style="narration"] .row.right .bubble{background:#fff;color:var(--ink)}.pg-index .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}.pg-index .stage[data-style="electronic"] .bubble{border:none;background:transparent!important;
    font-family:ui-monospace,Menlo,monospace;
    font-size:13.5px;letter-spacing:.02em;padding:14px 20px 15px;isolation:isolate}.pg-index .stage[data-style="electronic"] .row.right .bubble{color:var(--paper)}.pg-index .bubsvg{position:absolute;inset:0;width:100%;height:100%;display:none;z-index:-1;overflow:visible}.pg-index .bubsvg .shape{fill:#fff;stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}.pg-index .row.right .bubsvg .shape{fill:var(--ink)}.pg-index .stage[data-style="shout"] .bubsvg{display:block}.pg-index .stage[data-style="shout"] .bubsvg .shape-elec{display:none}.pg-index .stage[data-style="electronic"] .bubsvg{display:block}.pg-index .stage[data-style="electronic"] .bubsvg .shape-burst{display:none}.pg-index .bubble.unknown .bubsvg{display:none!important}

  @media (prefers-reduced-motion: reduce){.pg-index .row{transition:none}
  }.pg-index .sg-head{margin:0 0 18px}.pg-index .lockup{display:flex;align-items:center;gap:16px}.pg-index .lockup .mark{flex:none;color:#151516}.pg-index .lockup .mark svg{height:40px;width:auto;display:block}.pg-index .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap;color:#151516}.pg-index .lockup .cursor{animation:kfblink 1.1s steps(1) infinite}
  @keyframes kfblink{50%{opacity:0}}.pg-index .lockup .typed{color:#8a8a90;font-weight:400}
  @media (prefers-reduced-motion: reduce){.pg-index .lockup .cursor{animation:none}}
  @media (max-width:560px){.pg-index .lockup .word{white-space:normal}.pg-index .lockup{align-items:flex-start}}.pg-index .toprow{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px}.pg-index .sg-lang{font-size:13px;margin:0;color:var(--muted)}.pg-index .sg-lang a{color:inherit}.pg-index #modeBtn{font:inherit;font-size:12.5px;padding:5px 12px;border-radius:999px;cursor:pointer;
    border:1.5px solid var(--ink);background:transparent;color:var(--ink)}.pg-index .navlinks{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-index .navlinks .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-index .navlinks a{font-size:12.5px;padding:5px 12px;border-radius:999px;border:1.5px solid var(--ink);
    color:var(--ink);text-decoration:none}.pg-index .navlinks a:hover{background:var(--ink);color:var(--paper)}.pg-index footer.st-foot{font-size:13px;line-height:22px;color:var(--muted);
    margin-top:44px;border-top:1px solid var(--line);padding-top:10px}.pg-index footer.st-foot .ficons{display:inline-flex;align-items:center}.pg-index footer.st-foot .ficons a{color:inherit;opacity:.6;line-height:0;margin-right:15px}.pg-index footer.st-foot .ficons a:last-child{margin-right:0}.pg-index footer.st-foot .ficons a:hover{opacity:1;background:none}.pg-index footer.st-foot .ficons svg{width:17px;height:17px;display:block}.pg-index footer.st-foot .frow{display:flex;align-items:center;margin-top:9px}.pg-index footer.st-foot .frow:first-child{margin-top:56px}.pg-index footer.st-foot .frow .mark{flex:none;color:inherit;margin-right:12px}.pg-index footer.st-foot .frow .mark svg{height:26px;width:auto;display:block}.pg-index footer.st-foot .ckglyph{flex:none;margin-right:12px;display:inline-flex;opacity:.6}.pg-index footer.st-foot .ckglyph svg{width:17px;height:17px;display:block}.pg-index footer.st-foot .muted{opacity:.65}.pg-index footer.st-foot .muted{opacity:.75}.pg-index textarea{width:100%;min-height:170px;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;
    line-height:1.6;padding:10px 12px;border:1px solid var(--line);border-radius:10px;
    background:#fff;color:var(--ink);margin:10px 0 0}.pg-index .pgmsg{color:#b3261e;font-size:12.5px;min-height:1.2em;margin:6px 0 0}html[data-mode="dark"]{--ink:#ececf0;--paper:#151516;--muted:#9a9aa0;--line:#3c3c42;color-scheme:dark}html[data-mode="dark"] .stage{background:#1e1e21}html[data-mode="dark"] .bubble{background:#26262b}html[data-mode="dark"] .stage[data-style="whisper"] .bubble{background:#26262b}html[data-mode="dark"] .stage[data-style="narration"] .row.right .bubble{background:#26262b;color:var(--ink)}html[data-mode="dark"] .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}html[data-mode="dark"] .bubble.unknown{background:#26262b!important}html[data-mode="dark"] .bubsvg .shape{fill:#26262b}html[data-mode="dark"] .row.right .bubsvg .shape{fill:var(--ink)}html[data-mode="dark"] .lockup .mark{color:#ececf0}html[data-mode="dark"] .lockup .word{color:#ececf0}html[data-mode="dark"] .track .gapseg{background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#1e1e21 4px 8px)}html[data-mode="dark"] textarea{background:#1e1e21;color:var(--ink);border-color:var(--line)}html[data-mode="dark"] .pgmsg{color:#ff9d94}
  @media (prefers-color-scheme:dark){html[data-mode="system"]{--ink:#ececf0;--paper:#151516;--muted:#9a9aa0;--line:#3c3c42;color-scheme:dark}html[data-mode="system"] .stage{background:#1e1e21}html[data-mode="system"] .bubble{background:#26262b}html[data-mode="system"] .stage[data-style="whisper"] .bubble{background:#26262b}html[data-mode="system"] .stage[data-style="narration"] .row.right .bubble{background:#26262b;color:var(--ink)}html[data-mode="system"] .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}html[data-mode="system"] .bubble.unknown{background:#26262b!important}html[data-mode="system"] .bubsvg .shape{fill:#26262b}html[data-mode="system"] .row.right .bubsvg .shape{fill:var(--ink)}html[data-mode="system"] .lockup .mark{color:#ececf0}html[data-mode="system"] .lockup .word{color:#ececf0}html[data-mode="system"] .track .gapseg{background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#1e1e21 4px 8px)}html[data-mode="system"] textarea{background:#1e1e21;color:var(--ink);border-color:var(--line)}html[data-mode="system"] .pgmsg{color:#ff9d94}
  }
</style>

<div class="pg pg-index">
<div class="wrap">
<div class="sg-head"><a class="lockup" href="https://taisukey.github.io/" target="_blank" rel="noreferrer" aria-label="Studio Tico — Home" style="color:inherit;text-decoration:none">
          <span class="word">STUDIO&nbsp;TICO <span class="cursor" aria-hidden="true">█</span></span></a></div>
  <div class="toprow"><p class="sg-lang"><b>日本語</b> · <a href="index.en.html">English</a> · <a href="./">keifu-balloon</a></p><button type="button" id="modeBtn">mode: system</button></div>
  <h1>吹き出し再生 — Phase 5 試作（keifu-balloon）</h1>
  <p class="sub">会議の文字起こしを keifu-mcp の from_transcript と同じ形に読み、
  発話を吹き出しとして順に再生する表現層の試作です。見本はすべて架空の会話です。仕事・暮らし・物語のジャンルから選べます。
  時間は圧縮再生ですが、長い「間」は飛ばさず印として見せます。
  吹き出しのスタイルは再生中でも切り替えられます（スタイルは吹き出し文法の汎用部品だけで作っています）。</p>
  <p class="sub" id="dataNote"></p>
  <div class="navlinks vp-raw"><span class="lab">見本：</span><a href="sample-standup.html">朝のスタンドアップ</a><a href="sample-family.html">家族のビデオ通話</a><a href="playground.html">プレイグラウンド</a><a href="whisper-proto/balloon.html">音声からの再生</a></div>

  <div class="styles" id="dataBar" role="group" aria-label="データ切替">
    <span class="lab">データ：</span>
    <select id="dataSel" aria-label="データ切替">
      <optgroup label="仕事">
        <option value="short" selected>短い会議</option>
        <option value="long">長い会議</option>
        <option value="standup">朝のスタンドアップ</option>
        <option value="undecided">決まらない会議</option>
        <option value="support">電話の問い合わせ対応</option>
        <option value="interview">面接の自己紹介</option>
      </optgroup>
      <optgroup label="暮らし">
        <option value="family">家族のビデオ通話</option>
        <option value="dinner">夕飯の献立会議</option>
        <option value="hospital">病院の受付</option>
        <option value="moving">引っ越しの見積もり電話</option>
      </optgroup>
      <optgroup label="物語">
        <option value="folktale">昔話の語り</option>
        <option value="detective">探偵と助手の推理</option>
      </optgroup>
    </select>
  </div>

  <div class="styles" id="styleBar" role="group" aria-label="吹き出しスタイル">
    <span class="lab">スタイル：</span>
    <button data-style-btn="speech" aria-pressed="true">発話</button>
    <button data-style-btn="thought" aria-pressed="false">思考</button>
    <button data-style-btn="shout" aria-pressed="false">叫び</button>
    <button data-style-btn="whisper" aria-pressed="false">ささやき</button>
    <button data-style-btn="narration" aria-pressed="false">ナレーション</button>
    <button data-style-btn="electronic" aria-pressed="false">電波</button>
  </div>

  <div class="stage" id="stage" data-style="speech" style="margin-top:10px"></div>

  <div class="bar">
    <button id="playBtn">▶ 再生</button>
    <button id="resetBtn" class="ghost">最初から</button>
    <span class="clock" id="clock">00:00 / 05:37</span>
  </div>
  <div class="track" id="track"><div class="fill" id="fill"></div></div>
  <div class="tracknote" id="tracknote"></div>
  <div class="tracknote">表示時間の規則：1発話の表示は文字数で決めます（0.4秒 ＋ 1文字あたり0.018秒、下限0.5秒・上限3.0秒）。長い発話ほど長く読めますが、上限で頭打ちにします。
  舞台の規則：直近8件を濃く表示し、それより前の発話と間の印は薄くして残します（消しません）。</div>

  
</div>
</div>

<PageScript src="/page-js/index.js" />
