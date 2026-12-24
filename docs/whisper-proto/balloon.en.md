---
title: "Phase 5 prototype — Balloon playback (transcript → animated balloons)"
lang: en
---

<style>
:root{ --ink:#151516; --paper:#f7f7f8; --muted:#6b6b70; --line:#d8d8dc; --accent:#d97706; }.pg-whisper-balloon-en *{box-sizing:border-box}.pg-whisper-balloon-en{margin:0;background:var(--paper);color:var(--ink);
       font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;}.pg-whisper-balloon-en .wrap{max-width:680px;margin:0 auto;padding:20px 16px 32px}.pg-whisper-balloon-en h1{font-size:17px;margin:0 0 4px}.pg-whisper-balloon-en .sub{color:var(--muted);font-size:12.5px;line-height:1.7;margin:0 0 14px}.pg-whisper-balloon-en .stage{background:#fff;border:1px solid var(--line);border-radius:14px;
         padding:18px 14px;min-height:340px;max-height:72vh;overflow-y:auto}.pg-whisper-balloon-en .tracknote{font-size:11.5px;color:var(--muted);margin-top:5px}.pg-whisper-balloon-en .row{display:flex;margin:0 0 12px;opacity:0;transform:translateY(8px);
       transition:opacity .45s ease,transform .45s ease}.pg-whisper-balloon-en .row.show{opacity:1;transform:none}.pg-whisper-balloon-en .row.aged{opacity:.32}.pg-whisper-balloon-en .gapmark.aged{opacity:.32}.pg-whisper-balloon-en .row.right{justify-content:flex-end}.pg-whisper-balloon-en .row.center{justify-content:center}.pg-whisper-balloon-en .bubble{max-width:78%;padding:9px 13px 10px;position:relative;
          background:#fff;border:1.5px solid var(--ink);line-height:1.55;font-size:14.5px}.pg-whisper-balloon-en .row.right .bubble{background:var(--ink);color:var(--paper);border-color:var(--ink)}.pg-whisper-balloon-en .bubble .who{display:block;font-size:11px;color:var(--muted);margin-bottom:2px;font-weight:600}.pg-whisper-balloon-en .row.right .bubble .who{color:#c9c9ce}.pg-whisper-balloon-en .bubble.unknown{border:2px dashed var(--accent)!important;background:#fff!important;color:var(--ink)!important}.pg-whisper-balloon-en .bubble.unknown .who{color:var(--accent)!important}.pg-whisper-balloon-en .gapmark{display:flex;align-items:center;gap:10px;margin:14px 6px;color:var(--muted);
           font-size:12.5px;opacity:0;transition:opacity .4s ease}.pg-whisper-balloon-en .gapmark.show{opacity:1}.pg-whisper-balloon-en .gapmark::before,.pg-whisper-balloon-en .gapmark::after{content:"";flex:1;border-top:1.5px dashed var(--muted)}.pg-whisper-balloon-en .gapmark b{color:var(--accent);font-weight:700}.pg-whisper-balloon-en .bar{display:flex;gap:8px;align-items:center;margin:14px 0 6px;flex-wrap:wrap}.pg-whisper-balloon-en button{font:inherit;font-size:13.5px;padding:7px 16px;border-radius:999px;cursor:pointer;
         border:1.5px solid var(--ink);background:var(--ink);color:var(--paper)}.pg-whisper-balloon-en button.ghost{background:transparent;color:var(--ink)}.pg-whisper-balloon-en .styles{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-whisper-balloon-en .styles .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-whisper-balloon-en .styles button{background:transparent;color:var(--ink);font-size:12.5px;padding:5px 12px}.pg-whisper-balloon-en .styles button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}.pg-whisper-balloon-en .clock{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto}.pg-whisper-balloon-en .track{height:6px;background:var(--line);border-radius:3px;position:relative;margin-top:8px}.pg-whisper-balloon-en .track .fill{position:absolute;left:0;top:0;bottom:0;background:var(--ink);border-radius:3px;width:0%}.pg-whisper-balloon-en .track .gapseg{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#fff 4px 8px);
                 border-radius:3px}.pg-whisper-balloon-en .stage[data-style="speech"] .bubble{border-radius:14px}.pg-whisper-balloon-en .stage[data-style="speech"] .bubble::after{content:"";position:absolute;bottom:-7px;left:22px;
    width:12px;height:12px;background:inherit;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);
    transform:rotate(45deg) skew(12deg,12deg)}.pg-whisper-balloon-en .stage[data-style="speech"] .row.right .bubble::after{left:auto;right:22px}.pg-whisper-balloon-en .stage[data-style="speech"] .row.center .bubble::after{display:none}.pg-whisper-balloon-en .stage[data-style="speech"] .bubble.unknown::after{display:none}.pg-whisper-balloon-en .stage[data-style="thought"] .bubble{border-radius:50%;max-width:64%;
    padding:20px 28px 22px;text-align:center}.pg-whisper-balloon-en .stage[data-style="thought"] .bubble .who{text-align:center}.pg-whisper-balloon-en .stage[data-style="thought"] .bubble::before{content:"";position:absolute;bottom:-12px;left:30px;
    width:9px;height:9px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-whisper-balloon-en .stage[data-style="thought"] .bubble::after{content:"";position:absolute;bottom:-22px;left:22px;
    width:5px;height:5px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-whisper-balloon-en .stage[data-style="thought"] .row.right .bubble::before{left:auto;right:30px}.pg-whisper-balloon-en .stage[data-style="thought"] .row.right .bubble::after{left:auto;right:22px}.pg-whisper-balloon-en .stage[data-style="thought"] .row{margin-bottom:26px}.pg-whisper-balloon-en .stage[data-style="thought"] .bubble.unknown::before,.pg-whisper-balloon-en .stage[data-style="thought"] .bubble.unknown::after{display:none}.pg-whisper-balloon-en .stage[data-style="shout"] .bubble{border:none;background:transparent!important;
    padding:36px 50px 38px;max-width:88%;isolation:isolate}.pg-whisper-balloon-en .stage[data-style="shout"] .row.right .bubble{color:var(--paper)}.pg-whisper-balloon-en .stage[data-style="whisper"] .bubble{border:1.5px dashed var(--muted);border-radius:14px;
    color:var(--muted);font-size:13px;background:#fff}.pg-whisper-balloon-en .stage[data-style="whisper"] .row.right .bubble{background:#fff;color:var(--muted);border-color:var(--muted)}.pg-whisper-balloon-en .stage[data-style="whisper"] .row.right .bubble .who{color:var(--muted)}.pg-whisper-balloon-en .stage[data-style="narration"] .bubble{border-radius:0;border:1.5px solid var(--ink);
    outline:1px solid var(--ink);outline-offset:3px}.pg-whisper-balloon-en .stage[data-style="narration"] .row.right .bubble{background:#fff;color:var(--ink)}.pg-whisper-balloon-en .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}.pg-whisper-balloon-en .stage[data-style="electronic"] .bubble{border:none;background:transparent!important;
    font-family:ui-monospace,Menlo,monospace;
    font-size:13.5px;letter-spacing:.02em;padding:14px 20px 15px;isolation:isolate}.pg-whisper-balloon-en .stage[data-style="electronic"] .row.right .bubble{color:var(--paper)}.pg-whisper-balloon-en .bubsvg{position:absolute;inset:0;width:100%;height:100%;display:none;z-index:-1;overflow:visible}.pg-whisper-balloon-en .bubsvg .shape{fill:#fff;stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}.pg-whisper-balloon-en .row.right .bubsvg .shape{fill:var(--ink)}.pg-whisper-balloon-en .stage[data-style="shout"] .bubsvg{display:block}.pg-whisper-balloon-en .stage[data-style="shout"] .bubsvg .shape-elec{display:none}.pg-whisper-balloon-en .stage[data-style="electronic"] .bubsvg{display:block}.pg-whisper-balloon-en .stage[data-style="electronic"] .bubsvg .shape-burst{display:none}.pg-whisper-balloon-en .bubble.unknown .bubsvg{display:none!important}

  @media (prefers-reduced-motion: reduce){.pg-whisper-balloon-en .row{transition:none}
  }.pg-whisper-balloon-en .sg-head{margin:0 0 18px}.pg-whisper-balloon-en .lockup{display:flex;align-items:center;gap:16px}.pg-whisper-balloon-en .lockup .mark{flex:none;color:#151516}.pg-whisper-balloon-en .lockup .mark svg{height:40px;width:auto;display:block}.pg-whisper-balloon-en .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap;color:#151516}.pg-whisper-balloon-en .lockup .cursor{animation:kfblink 1.1s steps(1) infinite}
  @keyframes kfblink{50%{opacity:0}}.pg-whisper-balloon-en .lockup .typed{color:#8a8a90;font-weight:400}
  @media (prefers-reduced-motion: reduce){.pg-whisper-balloon-en .lockup .cursor{animation:none}}
  @media (max-width:560px){.pg-whisper-balloon-en .lockup .word{white-space:normal}.pg-whisper-balloon-en .lockup{align-items:flex-start}}
</style>

<div class="pg pg-whisper-balloon-en">
<div class="wrap">
<div class="sg-head"><a class="lockup" href="https://taisukey.github.io/" target="_blank" rel="noreferrer" aria-label="Studio Tico — Home" style="color:inherit;text-decoration:none">
          <span class="word">STUDIO&nbsp;TICO <span class="cursor" aria-hidden="true">█</span></span></a></div>
  <h1>Balloon playback — Phase 5 prototype (keifu-balloon)</h1>
  <p class="sub">An expression-layer prototype that reads a meeting transcript in the same shape as keifu-mcp's from_transcript, and plays the utterances back as speech balloons, one by one. "Short meeting" is a fictional sample dataset; "From audio" is real output that went through the whole pipe: synthesized speech, then Whisper, then from_transcript.
  Playback is compressed, but long pauses are never skipped — they appear as markers.
  Balloon styles can be switched mid-playback; they are built only from generic parts of the balloon grammar.</p>
  <p class="sub" id="dataNote"></p>

  <div class="styles" id="dataBar" role="group" aria-label="data">
    <span class="lab">Data:</span>
    <button data-data-btn="short" aria-pressed="false">Short meeting</button>
    <button data-data-btn="whisper" aria-pressed="true">From audio</button>
  </div>

  <div class="styles" id="styleBar" role="group" aria-label="style">
    <span class="lab">Style:</span>
    <button data-style-btn="speech" aria-pressed="true">Speech</button>
    <button data-style-btn="thought" aria-pressed="false">Thought</button>
    <button data-style-btn="shout" aria-pressed="false">Shout</button>
    <button data-style-btn="whisper" aria-pressed="false">Whisper</button>
    <button data-style-btn="narration" aria-pressed="false">Narration</button>
    <button data-style-btn="electronic" aria-pressed="false">Electronic</button>
  </div>

  <div class="stage" id="stage" data-style="speech" style="margin-top:10px"></div>

  <div class="bar">
    <button id="playBtn">▶ Play</button>
    <button id="resetBtn" class="ghost">Restart</button>
    <span class="clock" id="clock">00:00 / 05:37</span>
  </div>
  <div class="track" id="track"><div class="fill" id="fill"></div></div>
  <div class="tracknote" id="tracknote"></div>
  <div class="tracknote">Display rule: each utterance stays for a time set by its length (0.4s + 0.018s per character, minimum 0.5s, maximum 3.0s). Stage rule: the latest 8 entries stay at full strength; older utterances and pause markers fade but remain.</div>
</div>
</div>

<PageScript src="/page-js/whisper-balloon-en.js" />
