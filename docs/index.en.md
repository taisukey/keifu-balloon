---
title: "Balloon playback — transcript to animated balloons (keifu-balloon)"
lang: en
---

<style>
:root{ --ink:#151516; --paper:#f7f7f8; --muted:#6b6b70; --line:#d8d8dc; --accent:#d97706; }.pg-index-en *{box-sizing:border-box}.pg-index-en{margin:0;background:var(--paper);color:var(--ink);
       font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;}.pg-index-en .wrap{max-width:680px;margin:0 auto;padding:20px 16px 32px}.pg-index-en h1{font-size:17px;margin:0 0 4px}.pg-index-en .sub{color:var(--muted);font-size:12.5px;line-height:1.7;margin:0 0 14px}.pg-index-en .stage{background:#fff;border:1px solid var(--line);border-radius:14px;
         padding:18px 14px;min-height:340px;max-height:72vh;overflow-y:auto}.pg-index-en .tracknote{font-size:11.5px;color:var(--muted);margin-top:5px}.pg-index-en .row{display:flex;margin:0 0 12px;opacity:0;transform:translateY(8px);
       transition:opacity .45s ease,transform .45s ease}.pg-index-en .row.show{opacity:1;transform:none}.pg-index-en .row.aged{opacity:.32}.pg-index-en .gapmark.aged{opacity:.32}.pg-index-en .row.right{justify-content:flex-end}.pg-index-en .row.center{justify-content:center}.pg-index-en .bubble{max-width:78%;padding:9px 13px 10px;position:relative;
          background:#fff;border:1.5px solid var(--ink);line-height:1.55;font-size:14.5px}.pg-index-en .row.right .bubble{background:var(--ink);color:var(--paper);border-color:var(--ink)}.pg-index-en .bubble .who{display:block;font-size:11px;color:var(--muted);margin-bottom:2px;font-weight:600}.pg-index-en .row.right .bubble .who{color:#c9c9ce}.pg-index-en .bubble.unknown{border:2px dashed var(--accent)!important;background:#fff!important;color:var(--ink)!important}.pg-index-en .bubble.unknown .who{color:var(--accent)!important}.pg-index-en .gapmark{display:flex;align-items:center;gap:10px;margin:14px 6px;color:var(--muted);
           font-size:12.5px;opacity:0;transition:opacity .4s ease}.pg-index-en .gapmark.show{opacity:1}.pg-index-en .gapmark::before,.pg-index-en .gapmark::after{content:"";flex:1;border-top:1.5px dashed var(--muted)}.pg-index-en .gapmark b{color:var(--accent);font-weight:700}.pg-index-en .bar{display:flex;gap:8px;align-items:center;margin:14px 0 6px;flex-wrap:wrap}.pg-index-en button{font:inherit;font-size:13.5px;padding:7px 16px;border-radius:999px;cursor:pointer;
         border:1.5px solid var(--ink);background:var(--ink);color:var(--paper)}.pg-index-en button.ghost{background:transparent;color:var(--ink)}.pg-index-en .styles{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-index-en .styles .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-index-en .styles button{background:transparent;color:var(--ink);font-size:12.5px;padding:5px 12px}.pg-index-en .styles button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}.pg-index-en .styles select{font:inherit;font-size:12.5px;padding:5px 10px;border-radius:999px;border:1.5px solid var(--ink);background:var(--paper);color:var(--ink);max-width:100%;cursor:pointer}.pg-index-en .clock{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto}.pg-index-en .track{height:6px;background:var(--line);border-radius:3px;position:relative;margin-top:8px}.pg-index-en .track .fill{position:absolute;left:0;top:0;bottom:0;background:var(--ink);border-radius:3px;width:0%}.pg-index-en .track .gapseg{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#fff 4px 8px);
                 border-radius:3px}.pg-index-en .stage[data-style="speech"] .bubble{border-radius:14px}.pg-index-en .stage[data-style="speech"] .bubble::after{content:"";position:absolute;bottom:-7px;left:22px;
    width:12px;height:12px;background:inherit;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);
    transform:rotate(45deg) skew(12deg,12deg)}.pg-index-en .stage[data-style="speech"] .row.right .bubble::after{left:auto;right:22px}.pg-index-en .stage[data-style="speech"] .row.center .bubble::after{display:none}.pg-index-en .stage[data-style="speech"] .bubble.unknown::after{display:none}.pg-index-en .stage[data-style="thought"] .bubble{border-radius:50%;max-width:64%;
    padding:20px 28px 22px;text-align:center}.pg-index-en .stage[data-style="thought"] .bubble .who{text-align:center}.pg-index-en .stage[data-style="thought"] .bubble::before{content:"";position:absolute;bottom:-12px;left:30px;
    width:9px;height:9px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-index-en .stage[data-style="thought"] .bubble::after{content:"";position:absolute;bottom:-22px;left:22px;
    width:5px;height:5px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-index-en .stage[data-style="thought"] .row.right .bubble::before{left:auto;right:30px}.pg-index-en .stage[data-style="thought"] .row.right .bubble::after{left:auto;right:22px}.pg-index-en .stage[data-style="thought"] .row{margin-bottom:26px}.pg-index-en .stage[data-style="thought"] .bubble.unknown::before,.pg-index-en .stage[data-style="thought"] .bubble.unknown::after{display:none}.pg-index-en .stage[data-style="shout"] .bubble{border:none;background:transparent!important;
    padding:36px 50px 38px;max-width:88%;isolation:isolate}.pg-index-en .stage[data-style="shout"] .row.right .bubble{color:var(--paper)}.pg-index-en .stage[data-style="whisper"] .bubble{border:1.5px dashed var(--muted);border-radius:14px;
    color:var(--muted);font-size:13px;background:#fff}.pg-index-en .stage[data-style="whisper"] .row.right .bubble{background:#fff;color:var(--muted);border-color:var(--muted)}.pg-index-en .stage[data-style="whisper"] .row.right .bubble .who{color:var(--muted)}.pg-index-en .stage[data-style="narration"] .bubble{border-radius:0;border:1.5px solid var(--ink);
    outline:1px solid var(--ink);outline-offset:3px}.pg-index-en .stage[data-style="narration"] .row.right .bubble{background:#fff;color:var(--ink)}.pg-index-en .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}.pg-index-en .stage[data-style="electronic"] .bubble{border:none;background:transparent!important;
    font-family:ui-monospace,Menlo,monospace;
    font-size:13.5px;letter-spacing:.02em;padding:14px 20px 15px;isolation:isolate}.pg-index-en .stage[data-style="electronic"] .row.right .bubble{color:var(--paper)}.pg-index-en .bubsvg{position:absolute;inset:0;width:100%;height:100%;display:none;z-index:-1;overflow:visible}.pg-index-en .bubsvg .shape{fill:#fff;stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}.pg-index-en .row.right .bubsvg .shape{fill:var(--ink)}.pg-index-en .stage[data-style="shout"] .bubsvg{display:block}.pg-index-en .stage[data-style="shout"] .bubsvg .shape-elec{display:none}.pg-index-en .stage[data-style="electronic"] .bubsvg{display:block}.pg-index-en .stage[data-style="electronic"] .bubsvg .shape-burst{display:none}.pg-index-en .bubble.unknown .bubsvg{display:none!important}

  @media (prefers-reduced-motion: reduce){.pg-index-en .row{transition:none}
  }.pg-index-en .sg-head{margin:0 0 18px}.pg-index-en .lockup{display:flex;align-items:center;gap:16px}.pg-index-en .lockup .mark{flex:none;color:#151516}.pg-index-en .lockup .mark svg{height:40px;width:auto;display:block}.pg-index-en .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap;color:#151516}.pg-index-en .lockup .cursor{animation:kfblink 1.1s steps(1) infinite}
  @keyframes kfblink{50%{opacity:0}}.pg-index-en .lockup .typed{color:#8a8a90;font-weight:400}
  @media (prefers-reduced-motion: reduce){.pg-index-en .lockup .cursor{animation:none}}
  @media (max-width:560px){.pg-index-en .lockup .word{white-space:normal}.pg-index-en .lockup{align-items:flex-start}}.pg-index-en .toprow{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px}.pg-index-en .sg-lang{font-size:13px;margin:0;color:var(--muted)}.pg-index-en .sg-lang a{color:inherit}.pg-index-en #modeBtn{font:inherit;font-size:12.5px;padding:5px 12px;border-radius:999px;cursor:pointer;
    border:1.5px solid var(--ink);background:transparent;color:var(--ink)}.pg-index-en .navlinks{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-index-en .navlinks .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-index-en .navlinks a{font-size:12.5px;padding:5px 12px;border-radius:999px;border:1.5px solid var(--ink);
    color:var(--ink);text-decoration:none}.pg-index-en .navlinks a:hover{background:var(--ink);color:var(--paper)}.pg-index-en footer.st-foot{font-size:13px;line-height:22px;color:var(--muted);
    margin-top:44px;border-top:1px solid var(--line);padding-top:10px}.pg-index-en footer.st-foot .ficons{display:inline-flex;align-items:center}.pg-index-en footer.st-foot .ficons a{color:inherit;opacity:.6;line-height:0;margin-right:15px}.pg-index-en footer.st-foot .ficons a:last-child{margin-right:0}.pg-index-en footer.st-foot .ficons a:hover{opacity:1;background:none}.pg-index-en footer.st-foot .ficons svg{width:17px;height:17px;display:block}.pg-index-en footer.st-foot .frow{display:flex;align-items:center;margin-top:9px}.pg-index-en footer.st-foot .frow:first-child{margin-top:56px}.pg-index-en footer.st-foot .frow .mark{flex:none;color:inherit;margin-right:12px}.pg-index-en footer.st-foot .frow .mark svg{height:26px;width:auto;display:block}.pg-index-en footer.st-foot .ckglyph{flex:none;margin-right:12px;display:inline-flex;opacity:.6}.pg-index-en footer.st-foot .ckglyph svg{width:17px;height:17px;display:block}.pg-index-en footer.st-foot .muted{opacity:.65}.pg-index-en footer.st-foot .muted{opacity:.75}.pg-index-en textarea{width:100%;min-height:170px;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;
    line-height:1.6;padding:10px 12px;border:1px solid var(--line);border-radius:10px;
    background:#fff;color:var(--ink);margin:10px 0 0}.pg-index-en .pgmsg{color:#b3261e;font-size:12.5px;min-height:1.2em;margin:6px 0 0}html[data-mode="dark"]{--ink:#ececf0;--paper:#151516;--muted:#9a9aa0;--line:#3c3c42;color-scheme:dark}html[data-mode="dark"] .stage{background:#1e1e21}html[data-mode="dark"] .bubble{background:#26262b}html[data-mode="dark"] .stage[data-style="whisper"] .bubble{background:#26262b}html[data-mode="dark"] .stage[data-style="narration"] .row.right .bubble{background:#26262b;color:var(--ink)}html[data-mode="dark"] .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}html[data-mode="dark"] .bubble.unknown{background:#26262b!important}html[data-mode="dark"] .bubsvg .shape{fill:#26262b}html[data-mode="dark"] .row.right .bubsvg .shape{fill:var(--ink)}html[data-mode="dark"] .lockup .mark{color:#ececf0}html[data-mode="dark"] .lockup .word{color:#ececf0}html[data-mode="dark"] .track .gapseg{background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#1e1e21 4px 8px)}html[data-mode="dark"] textarea{background:#1e1e21;color:var(--ink);border-color:var(--line)}html[data-mode="dark"] .pgmsg{color:#ff9d94}
  @media (prefers-color-scheme:dark){html[data-mode="system"]{--ink:#ececf0;--paper:#151516;--muted:#9a9aa0;--line:#3c3c42;color-scheme:dark}html[data-mode="system"] .stage{background:#1e1e21}html[data-mode="system"] .bubble{background:#26262b}html[data-mode="system"] .stage[data-style="whisper"] .bubble{background:#26262b}html[data-mode="system"] .stage[data-style="narration"] .row.right .bubble{background:#26262b;color:var(--ink)}html[data-mode="system"] .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}html[data-mode="system"] .bubble.unknown{background:#26262b!important}html[data-mode="system"] .bubsvg .shape{fill:#26262b}html[data-mode="system"] .row.right .bubsvg .shape{fill:var(--ink)}html[data-mode="system"] .lockup .mark{color:#ececf0}html[data-mode="system"] .lockup .word{color:#ececf0}html[data-mode="system"] .track .gapseg{background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#1e1e21 4px 8px)}html[data-mode="system"] textarea{background:#1e1e21;color:var(--ink);border-color:var(--line)}html[data-mode="system"] .pgmsg{color:#ff9d94}
  }
</style>

<div class="pg pg-index-en">
<div class="wrap">
<div class="sg-head"><a class="lockup" href="https://taisukey.github.io/" target="_blank" rel="noreferrer" aria-label="Studio Tico — Home" style="color:inherit;text-decoration:none">
          <span class="word">STUDIO&nbsp;TICO <span class="cursor" aria-hidden="true">█</span></span></a></div>
  <div class="toprow"><p class="sg-lang"><a href="index.html">日本語</a> · <b>English</b> · <a href="./">keifu-balloon</a></p><button type="button" id="modeBtn">mode: system</button></div>
  <h1>Balloon playback — a prototype (keifu-balloon)</h1>
  <p class="sub">An expression-layer prototype that reads a meeting transcript in the same shape as keifu-mcp's from_transcript, and plays the utterances back as speech balloons, one by one. All samples are fictional conversations, spanning genres from work, everyday life and stories.</p>
  <p class="sub">Playback is compressed, but long pauses are never skipped — they appear as markers. Balloon styles can be switched mid-playback; they are built only from generic balloon parts.</p>
  <p class="sub" id="dataNote"></p>
  <div class="styles" id="dataBar" role="group" aria-label="data">
    <span class="lab">Data:</span>
    <select id="dataSel" aria-label="data">
      <optgroup label="Work">
        <option value="short" selected>Short meeting</option>
        <option value="standup">Morning standup</option>
        <option value="undecided">The undecided meeting</option>
        <option value="support">Support call</option>
        <option value="interview">Job interview</option>
      </optgroup>
      <optgroup label="Everyday">
        <option value="family">Family video call</option>
        <option value="dinner">Deciding dinner</option>
        <option value="hospital">Hospital reception</option>
        <option value="moving">Moving quote call</option>
      </optgroup>
      <optgroup label="Stories">
        <option value="folktale">A folktale</option>
        <option value="detective">The detective and the assistant</option>
      </optgroup>
    </select>
  </div>
  <div class="styles" id="styleBar" role="group" aria-label="style"><span class="lab">Style:</span><button data-style-btn="speech" aria-pressed="true">Speech</button><button data-style-btn="thought" aria-pressed="false">Thought</button><button data-style-btn="shout" aria-pressed="false">Shout</button><button data-style-btn="whisper" aria-pressed="false">Whisper</button><button data-style-btn="narration" aria-pressed="false">Narration</button><button data-style-btn="electronic" aria-pressed="false">Electronic</button></div>
  <div class="stage" id="stage" data-style="speech" style="margin-top:10px"></div>
  <div class="bar">
    <button id="playBtn">▶</button>
    <button id="resetBtn" class="ghost">Restart</button>
    <span class="clock" id="clock">00:00 / 00:00</span>
  </div>
  <div class="track" id="track"><div class="fill" id="fill"></div></div>
  <div class="tracknote" id="tracknote"></div>
  <div class="tracknote">Display rule: each utterance stays for a time set by its length (0.4s + 0.018s per character, minimum 0.5s, maximum 3.0s). Stage rule: the latest 8 entries stay at full strength; older utterances and pause markers fade but remain.</div>

  <div class="navlinks vp-raw"><span class="lab">Samples:</span><a href="sample-standup.en.html">Morning standup</a><a href="sample-family.en.html">Family video call</a><a href="playground.en.html">Playground</a><a href="whisper-proto/balloon.en.html">From audio</a></div>
  
</div>
</div>

<PageScript src="/page-js/index-en.js" />
