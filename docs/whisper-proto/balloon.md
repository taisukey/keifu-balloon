---
title: "Phase 5 試作 — 吹き出し再生（文字起こし → アニメ吹き出し）"
lang: ja
---

<style>
:root{ --ink:#151516; --paper:#f7f7f8; --muted:#6b6b70; --line:#d8d8dc; --accent:#d97706; }.pg-whisper-balloon *{box-sizing:border-box}.pg-whisper-balloon{margin:0;background:var(--paper);color:var(--ink);
       font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;}.pg-whisper-balloon .wrap{max-width:680px;margin:0 auto;padding:20px 16px 32px}.pg-whisper-balloon h1{font-size:17px;margin:0 0 4px}.pg-whisper-balloon .sub{color:var(--muted);font-size:12.5px;line-height:1.7;margin:0 0 14px}.pg-whisper-balloon .stage{background:#fff;border:1px solid var(--line);border-radius:14px;
         padding:18px 14px;min-height:340px;max-height:72vh;overflow-y:auto}.pg-whisper-balloon .tracknote{font-size:11.5px;color:var(--muted);margin-top:5px}.pg-whisper-balloon .row{display:flex;margin:0 0 12px;opacity:0;transform:translateY(8px);
       transition:opacity .45s ease,transform .45s ease}.pg-whisper-balloon .row.show{opacity:1;transform:none}.pg-whisper-balloon .row.aged{opacity:.32}.pg-whisper-balloon .gapmark.aged{opacity:.32}.pg-whisper-balloon .row.right{justify-content:flex-end}.pg-whisper-balloon .row.center{justify-content:center}.pg-whisper-balloon .bubble{max-width:78%;padding:9px 13px 10px;position:relative;
          background:#fff;border:1.5px solid var(--ink);line-height:1.55;font-size:14.5px}.pg-whisper-balloon .row.right .bubble{background:var(--ink);color:var(--paper);border-color:var(--ink)}.pg-whisper-balloon .bubble .who{display:block;font-size:11px;color:var(--muted);margin-bottom:2px;font-weight:600}.pg-whisper-balloon .row.right .bubble .who{color:#c9c9ce}.pg-whisper-balloon .bubble.unknown{border:2px dashed var(--accent)!important;background:#fff!important;color:var(--ink)!important}.pg-whisper-balloon .bubble.unknown .who{color:var(--accent)!important}.pg-whisper-balloon .gapmark{display:flex;align-items:center;gap:10px;margin:14px 6px;color:var(--muted);
           font-size:12.5px;opacity:0;transition:opacity .4s ease}.pg-whisper-balloon .gapmark.show{opacity:1}.pg-whisper-balloon .gapmark::before,.pg-whisper-balloon .gapmark::after{content:"";flex:1;border-top:1.5px dashed var(--muted)}.pg-whisper-balloon .gapmark b{color:var(--accent);font-weight:700}.pg-whisper-balloon .bar{display:flex;gap:8px;align-items:center;margin:14px 0 6px;flex-wrap:wrap}.pg-whisper-balloon button{font:inherit;font-size:13.5px;padding:7px 16px;border-radius:999px;cursor:pointer;
         border:1.5px solid var(--ink);background:var(--ink);color:var(--paper)}.pg-whisper-balloon button.ghost{background:transparent;color:var(--ink)}.pg-whisper-balloon .styles{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-whisper-balloon .styles .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-whisper-balloon .styles button{background:transparent;color:var(--ink);font-size:12.5px;padding:5px 12px}.pg-whisper-balloon .styles button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}.pg-whisper-balloon .clock{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto}.pg-whisper-balloon .track{height:6px;background:var(--line);border-radius:3px;position:relative;margin-top:8px}.pg-whisper-balloon .track .fill{position:absolute;left:0;top:0;bottom:0;background:var(--ink);border-radius:3px;width:0%}.pg-whisper-balloon .track .gapseg{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#fff 4px 8px);
                 border-radius:3px}.pg-whisper-balloon .stage[data-style="speech"] .bubble{border-radius:14px}.pg-whisper-balloon .stage[data-style="speech"] .bubble::after{content:"";position:absolute;bottom:-7px;left:22px;
    width:12px;height:12px;background:inherit;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);
    transform:rotate(45deg) skew(12deg,12deg)}.pg-whisper-balloon .stage[data-style="speech"] .row.right .bubble::after{left:auto;right:22px}.pg-whisper-balloon .stage[data-style="speech"] .row.center .bubble::after{display:none}.pg-whisper-balloon .stage[data-style="speech"] .bubble.unknown::after{display:none}.pg-whisper-balloon .stage[data-style="thought"] .bubble{border-radius:50%;max-width:64%;
    padding:20px 28px 22px;text-align:center}.pg-whisper-balloon .stage[data-style="thought"] .bubble .who{text-align:center}.pg-whisper-balloon .stage[data-style="thought"] .bubble::before{content:"";position:absolute;bottom:-12px;left:30px;
    width:9px;height:9px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-whisper-balloon .stage[data-style="thought"] .bubble::after{content:"";position:absolute;bottom:-22px;left:22px;
    width:5px;height:5px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-whisper-balloon .stage[data-style="thought"] .row.right .bubble::before{left:auto;right:30px}.pg-whisper-balloon .stage[data-style="thought"] .row.right .bubble::after{left:auto;right:22px}.pg-whisper-balloon .stage[data-style="thought"] .row{margin-bottom:26px}.pg-whisper-balloon .stage[data-style="thought"] .bubble.unknown::before,.pg-whisper-balloon .stage[data-style="thought"] .bubble.unknown::after{display:none}.pg-whisper-balloon .stage[data-style="shout"] .bubble{border:none;background:transparent!important;
    padding:36px 50px 38px;max-width:88%;isolation:isolate}.pg-whisper-balloon .stage[data-style="shout"] .row.right .bubble{color:var(--paper)}.pg-whisper-balloon .stage[data-style="whisper"] .bubble{border:1.5px dashed var(--muted);border-radius:14px;
    color:var(--muted);font-size:13px;background:#fff}.pg-whisper-balloon .stage[data-style="whisper"] .row.right .bubble{background:#fff;color:var(--muted);border-color:var(--muted)}.pg-whisper-balloon .stage[data-style="whisper"] .row.right .bubble .who{color:var(--muted)}.pg-whisper-balloon .stage[data-style="narration"] .bubble{border-radius:0;border:1.5px solid var(--ink);
    outline:1px solid var(--ink);outline-offset:3px}.pg-whisper-balloon .stage[data-style="narration"] .row.right .bubble{background:#fff;color:var(--ink)}.pg-whisper-balloon .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}.pg-whisper-balloon .stage[data-style="electronic"] .bubble{border:none;background:transparent!important;
    font-family:ui-monospace,Menlo,monospace;
    font-size:13.5px;letter-spacing:.02em;padding:14px 20px 15px;isolation:isolate}.pg-whisper-balloon .stage[data-style="electronic"] .row.right .bubble{color:var(--paper)}.pg-whisper-balloon .bubsvg{position:absolute;inset:0;width:100%;height:100%;display:none;z-index:-1;overflow:visible}.pg-whisper-balloon .bubsvg .shape{fill:#fff;stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}.pg-whisper-balloon .row.right .bubsvg .shape{fill:var(--ink)}.pg-whisper-balloon .stage[data-style="shout"] .bubsvg{display:block}.pg-whisper-balloon .stage[data-style="shout"] .bubsvg .shape-elec{display:none}.pg-whisper-balloon .stage[data-style="electronic"] .bubsvg{display:block}.pg-whisper-balloon .stage[data-style="electronic"] .bubsvg .shape-burst{display:none}.pg-whisper-balloon .bubble.unknown .bubsvg{display:none!important}

  @media (prefers-reduced-motion: reduce){.pg-whisper-balloon .row{transition:none}
  }.pg-whisper-balloon .sg-head{margin:0 0 18px}.pg-whisper-balloon .lockup{display:flex;align-items:center;gap:16px}.pg-whisper-balloon .lockup .mark{flex:none;color:#151516}.pg-whisper-balloon .lockup .mark svg{height:40px;width:auto;display:block}.pg-whisper-balloon .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap;color:#151516}.pg-whisper-balloon .lockup .cursor{animation:kfblink 1.1s steps(1) infinite}
  @keyframes kfblink{50%{opacity:0}}.pg-whisper-balloon .lockup .typed{color:#8a8a90;font-weight:400}
  @media (prefers-reduced-motion: reduce){.pg-whisper-balloon .lockup .cursor{animation:none}}
  @media (max-width:560px){.pg-whisper-balloon .lockup .word{white-space:normal}.pg-whisper-balloon .lockup{align-items:flex-start}}
</style>

<div class="pg pg-whisper-balloon">
<div class="wrap">
<div class="sg-head"><a class="lockup" href="https://taisukey.github.io/" target="_blank" rel="noreferrer" aria-label="Studio Tico — Home" style="color:inherit;text-decoration:none"><span class="mark"><svg xmlns="http://www.w3.org/2000/svg" viewBox="291 201 99 86.5" aria-hidden="true" focusable="false"><defs><clipPath id="stcut-h"><rect x="270" y="190" width="150" height="95.02"/></clipPath></defs><g clip-path="url(#stcut-h)"><path fill-rule="nonzero" fill="currentColor" d="M 334.40625 270.980469 L 343.476562 270.980469 C 344.984375 277.402344 349.578125 282.621094 355.605469 285.019531 L 322.277344 285.019531 C 328.300781 282.621094 332.898438 277.402344 334.40625 270.980469 M 320.886719 266.375 C 320.886719 269.703125 318.191406 272.394531 314.867188 272.394531 C 311.542969 272.394531 308.847656 269.703125 308.847656 266.375 C 308.847656 263.050781 311.542969 260.355469 314.867188 260.355469 C 318.191406 260.355469 320.886719 263.050781 320.886719 266.375 M 300.660156 249.429688 C 299.726562 244.527344 300.664062 242.066406 302.910156 240.667969 C 303.792969 240.117188 304.828125 239.855469 306.035156 239.566406 C 306.105469 239.59375 306.203125 239.601562 306.339844 239.582031 L 329.96875 236.414062 C 330.410156 236.355469 330.996094 236.019531 331.273438 235.667969 L 338.53125 226.476562 C 338.808594 226.125 338.667969 225.839844 338.222656 225.839844 L 323.332031 225.839844 C 324.003906 224.882812 324.691406 223.90625 325.433594 222.917969 C 326.5625 221.402344 328.082031 220.492188 329.816406 220.488281 L 358.558594 220.488281 C 368.214844 220.523438 371.171875 226.96875 371.195312 237.328125 C 371.195312 240.214844 370.914062 243.34375 370.015625 247.554688 C 367.835938 246.746094 365.476562 246.300781 363.015625 246.300781 C 353.597656 246.300781 345.695312 252.789062 343.53125 261.542969 L 334.351562 261.542969 C 332.1875 252.789062 324.285156 246.300781 314.867188 246.300781 C 309.664062 246.300781 304.925781 248.277344 301.359375 251.523438 C 300.972656 250.4375 300.699219 249.628906 300.660156 249.429688 M 357 266.375 C 357 263.050781 359.691406 260.355469 363.015625 260.355469 C 366.339844 260.355469 369.035156 263.050781 369.035156 266.375 C 369.035156 269.703125 366.339844 272.394531 363.015625 272.394531 C 359.691406 272.394531 357 269.703125 357 266.375 M 370.433594 285.019531 C 377.84375 282.070312 383.09375 274.84375 383.09375 266.375 C 383.09375 260.851562 380.859375 255.847656 377.25 252.21875 C 378.128906 246.296875 378.488281 241.113281 378.488281 237.328125 C 378.507812 228.71875 376.554688 220.667969 370.808594 216.390625 C 371.277344 215.488281 371.898438 214.5625 372.648438 213.699219 C 373.976562 212.15625 375.6875 210.820312 377.546875 210.089844 C 378.21875 211.382812 379.460938 212.363281 381.007812 212.625 C 383.628906 213.074219 386.117188 211.316406 386.5625 208.695312 C 387.011719 206.074219 385.25 203.585938 382.628906 203.140625 C 380.011719 202.691406 377.523438 204.453125 377.074219 207.074219 C 376.996094 207.542969 376.988281 208.007812 377.042969 208.457031 C 374.808594 209.304688 372.859375 210.847656 371.355469 212.585938 C 370.566406 213.507812 369.898438 214.476562 369.371094 215.449219 C 366.863281 214.007812 363.746094 213.1875 359.894531 213.195312 L 331.851562 213.195312 C 321.890625 213.183594 318.296875 218.101562 314.457031 224.890625 C 312.269531 228.820312 307.359375 233.039062 303.855469 233.707031 C 297.574219 234.832031 293.371094 239.828125 293.359375 247.703125 C 293.359375 252.109375 294.722656 256.03125 296.125 259.175781 C 295.265625 261.410156 294.789062 263.835938 294.789062 266.375 C 294.789062 274.84375 300.035156 282.070312 307.449219 285.019531 L 244.023438 285.019531 L 244.023438 335.980469 L 416.726562 335.980469 L 416.726562 285.019531 Z M 370.433594 285.019531"/></g></svg>
          </span>
          <span class="word">STUDIO&nbsp;TICO <span class="cursor" aria-hidden="true">█</span><span class="typed" aria-hidden="true"> makes small things better.</span></span></a></div>
  <h1>吹き出し再生 — Phase 5 試作（keifu-balloon）</h1>
  <p class="sub">会議の文字起こしを keifu-mcp の from_transcript と同じ形に読み、
  発話を吹き出しとして順に再生する表現層の試作です。「短い会議」「長い会議」は架空の見本データ、「音声起こし」は合成音声→Whisper→from_transcript を実際に通した結果です。
  時間は圧縮再生ですが、長い「間」は飛ばさず印として見せます。
  吹き出しのスタイルは再生中でも切り替えられます（スタイルは吹き出し文法の汎用部品だけで作っています）。</p>
  <p class="sub" id="dataNote"></p>

  <div class="styles" id="dataBar" role="group" aria-label="データ切替">
    <span class="lab">データ：</span>
    <button data-data-btn="short" aria-pressed="true">短い会議</button>
    <button data-data-btn="long" aria-pressed="false">長い会議</button>
    <button data-data-btn="whisper" aria-pressed="false">音声起こし</button>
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

<PageScript src="/page-js/whisper-balloon.js" />
