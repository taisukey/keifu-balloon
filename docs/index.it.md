---
title: "Riproduzione a fumetti — dalla trascrizione ai fumetti animati (keifu-balloon)"
lang: it
---

<style>
:root{ --ink:#151516; --paper:#f7f7f8; --muted:#6b6b70; --line:#d8d8dc; --accent:#d97706; }.pg-index-it *{box-sizing:border-box}.pg-index-it{margin:0;background:var(--paper);color:var(--ink);
       font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;}.pg-index-it .wrap{max-width:680px;margin:0 auto;padding:20px 16px 32px}.pg-index-it h1{font-size:17px;margin:0 0 4px}.pg-index-it .sub{color:var(--muted);font-size:12.5px;line-height:1.7;margin:0 0 14px}.pg-index-it .stage{background:#fff;border:1px solid var(--line);border-radius:14px;
         padding:18px 14px;min-height:340px;max-height:72vh;overflow-y:auto}.pg-index-it .tracknote{font-size:11.5px;color:var(--muted);margin-top:5px}.pg-index-it .row{display:flex;margin:0 0 12px;opacity:0;transform:translateY(8px);
       transition:opacity .45s ease,transform .45s ease}.pg-index-it .row.show{opacity:1;transform:none}.pg-index-it .row.aged{opacity:.32}.pg-index-it .gapmark.aged{opacity:.32}.pg-index-it .row.right{justify-content:flex-end}.pg-index-it .row.center{justify-content:center}.pg-index-it .bubble{max-width:78%;padding:9px 13px 10px;position:relative;
          background:#fff;border:1.5px solid var(--ink);line-height:1.55;font-size:14.5px}.pg-index-it .row.right .bubble{background:var(--ink);color:var(--paper);border-color:var(--ink)}.pg-index-it .bubble .who{display:block;font-size:11px;color:var(--muted);margin-bottom:2px;font-weight:600}.pg-index-it .row.right .bubble .who{color:#c9c9ce}.pg-index-it .bubble.unknown{border:2px dashed var(--accent)!important;background:#fff!important;color:var(--ink)!important}.pg-index-it .bubble.unknown .who{color:var(--accent)!important}.pg-index-it .gapmark{display:flex;align-items:center;gap:10px;margin:14px 6px;color:var(--muted);
           font-size:12.5px;opacity:0;transition:opacity .4s ease}.pg-index-it .gapmark.show{opacity:1}.pg-index-it .gapmark::before,.pg-index-it .gapmark::after{content:"";flex:1;border-top:1.5px dashed var(--muted)}.pg-index-it .gapmark b{color:var(--accent);font-weight:700}.pg-index-it .bar{display:flex;gap:8px;align-items:center;margin:14px 0 6px;flex-wrap:wrap}.pg-index-it button{font:inherit;font-size:13.5px;padding:7px 16px;border-radius:999px;cursor:pointer;
         border:1.5px solid var(--ink);background:var(--ink);color:var(--paper)}.pg-index-it button.ghost{background:transparent;color:var(--ink)}.pg-index-it .styles{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-index-it .styles .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-index-it .styles button{background:transparent;color:var(--ink);font-size:12.5px;padding:5px 12px}.pg-index-it .styles button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}.pg-index-it .styles select{font:inherit;font-size:12.5px;padding:5px 10px;border-radius:999px;border:1.5px solid var(--ink);background:var(--paper);color:var(--ink);max-width:100%;cursor:pointer}.pg-index-it .clock{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;margin-left:auto}.pg-index-it .track{height:6px;background:var(--line);border-radius:3px;position:relative;margin-top:8px}.pg-index-it .track .fill{position:absolute;left:0;top:0;bottom:0;background:var(--ink);border-radius:3px;width:0%}.pg-index-it .track .gapseg{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#fff 4px 8px);
                 border-radius:3px}.pg-index-it .stage[data-style="speech"] .bubble{border-radius:14px}.pg-index-it .stage[data-style="speech"] .bubble::after{content:"";position:absolute;bottom:-7px;left:22px;
    width:12px;height:12px;background:inherit;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);
    transform:rotate(45deg) skew(12deg,12deg)}.pg-index-it .stage[data-style="speech"] .row.right .bubble::after{left:auto;right:22px}.pg-index-it .stage[data-style="speech"] .row.center .bubble::after{display:none}.pg-index-it .stage[data-style="speech"] .bubble.unknown::after{display:none}.pg-index-it .stage[data-style="thought"] .bubble{border-radius:50%;max-width:64%;
    padding:20px 28px 22px;text-align:center}.pg-index-it .stage[data-style="thought"] .bubble .who{text-align:center}.pg-index-it .stage[data-style="thought"] .bubble::before{content:"";position:absolute;bottom:-12px;left:30px;
    width:9px;height:9px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-index-it .stage[data-style="thought"] .bubble::after{content:"";position:absolute;bottom:-22px;left:22px;
    width:5px;height:5px;border-radius:50%;background:inherit;border:1.5px solid var(--ink)}.pg-index-it .stage[data-style="thought"] .row.right .bubble::before{left:auto;right:30px}.pg-index-it .stage[data-style="thought"] .row.right .bubble::after{left:auto;right:22px}.pg-index-it .stage[data-style="thought"] .row{margin-bottom:26px}.pg-index-it .stage[data-style="thought"] .bubble.unknown::before,.pg-index-it .stage[data-style="thought"] .bubble.unknown::after{display:none}.pg-index-it .stage[data-style="shout"] .bubble{border:none;background:transparent!important;
    padding:36px 50px 38px;max-width:88%;isolation:isolate}.pg-index-it .stage[data-style="shout"] .row.right .bubble{color:var(--paper)}.pg-index-it .stage[data-style="whisper"] .bubble{border:1.5px dashed var(--muted);border-radius:14px;
    color:var(--muted);font-size:13px;background:#fff}.pg-index-it .stage[data-style="whisper"] .row.right .bubble{background:#fff;color:var(--muted);border-color:var(--muted)}.pg-index-it .stage[data-style="whisper"] .row.right .bubble .who{color:var(--muted)}.pg-index-it .stage[data-style="narration"] .bubble{border-radius:0;border:1.5px solid var(--ink);
    outline:1px solid var(--ink);outline-offset:3px}.pg-index-it .stage[data-style="narration"] .row.right .bubble{background:#fff;color:var(--ink)}.pg-index-it .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}.pg-index-it .stage[data-style="electronic"] .bubble{border:none;background:transparent!important;
    font-family:ui-monospace,Menlo,monospace;
    font-size:13.5px;letter-spacing:.02em;padding:14px 20px 15px;isolation:isolate}.pg-index-it .stage[data-style="electronic"] .row.right .bubble{color:var(--paper)}.pg-index-it .bubsvg{position:absolute;inset:0;width:100%;height:100%;display:none;z-index:-1;overflow:visible}.pg-index-it .bubsvg .shape{fill:#fff;stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round}.pg-index-it .row.right .bubsvg .shape{fill:var(--ink)}.pg-index-it .stage[data-style="shout"] .bubsvg{display:block}.pg-index-it .stage[data-style="shout"] .bubsvg .shape-elec{display:none}.pg-index-it .stage[data-style="electronic"] .bubsvg{display:block}.pg-index-it .stage[data-style="electronic"] .bubsvg .shape-burst{display:none}.pg-index-it .bubble.unknown .bubsvg{display:none!important}

  @media (prefers-reduced-motion: reduce){.pg-index-it .row{transition:none}
  }.pg-index-it .sg-head{margin:0 0 18px}.pg-index-it .lockup{display:flex;align-items:center;gap:16px}.pg-index-it .lockup .mark{flex:none;color:#151516}.pg-index-it .lockup .mark svg{height:40px;width:auto;display:block}.pg-index-it .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap;color:#151516}.pg-index-it .lockup .cursor{animation:kfblink 1.1s steps(1) infinite}
  @keyframes kfblink{50%{opacity:0}}.pg-index-it .lockup .typed{color:#8a8a90;font-weight:400}
  @media (prefers-reduced-motion: reduce){.pg-index-it .lockup .cursor{animation:none}}
  @media (max-width:560px){.pg-index-it .lockup .word{white-space:normal}.pg-index-it .lockup{align-items:flex-start}}.pg-index-it .toprow{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px}.pg-index-it .sg-lang{font-size:13px;margin:0;color:var(--muted)}.pg-index-it .sg-lang a{color:inherit}.pg-index-it .navlinks{display:flex;gap:6px;align-items:center;margin:12px 0 0;flex-wrap:wrap}.pg-index-it .navlinks .lab{font-size:12px;color:var(--muted);margin-right:2px}.pg-index-it .navlinks a{font-size:12.5px;padding:5px 12px;border-radius:999px;border:1.5px solid var(--ink);
    color:var(--ink);text-decoration:none}.pg-index-it .navlinks a:hover{background:var(--ink);color:var(--paper)}.pg-index-it footer.st-foot{font-size:13px;line-height:22px;color:var(--muted);
    margin-top:44px;border-top:1px solid var(--line);padding-top:10px}.pg-index-it footer.st-foot .ficons{display:inline-flex;align-items:center}.pg-index-it footer.st-foot .ficons a{color:inherit;opacity:.6;line-height:0;margin-right:15px}.pg-index-it footer.st-foot .ficons a:last-child{margin-right:0}.pg-index-it footer.st-foot .ficons a:hover{opacity:1;background:none}.pg-index-it footer.st-foot .ficons svg{width:17px;height:17px;display:block}.pg-index-it footer.st-foot .frow{display:flex;align-items:center;margin-top:9px}.pg-index-it footer.st-foot .frow:first-child{margin-top:56px}.pg-index-it footer.st-foot .frow .mark{flex:none;color:inherit;margin-right:12px}.pg-index-it footer.st-foot .frow .mark svg{height:26px;width:auto;display:block}.pg-index-it footer.st-foot .ckglyph{flex:none;margin-right:12px;display:inline-flex;opacity:.6}.pg-index-it footer.st-foot .ckglyph svg{width:17px;height:17px;display:block}.pg-index-it footer.st-foot .muted{opacity:.65}.pg-index-it footer.st-foot .muted{opacity:.75}.pg-index-it textarea{width:100%;min-height:170px;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;
    line-height:1.6;padding:10px 12px;border:1px solid var(--line);border-radius:10px;
    background:#fff;color:var(--ink);margin:10px 0 0}.pg-index-it .pgmsg{color:#b3261e;font-size:12.5px;min-height:1.2em;margin:6px 0 0}html.dark{--ink:#ececf0;--paper:#151516;--muted:#9a9aa0;--line:#3c3c42;color-scheme:dark}html.dark .stage{background:#1e1e21}html.dark .bubble{background:#26262b}html.dark .stage[data-style="whisper"] .bubble{background:#26262b}html.dark .stage[data-style="narration"] .row.right .bubble{background:#26262b;color:var(--ink)}html.dark .stage[data-style="narration"] .row.right .bubble .who{color:var(--muted)}html.dark .bubble.unknown{background:#26262b!important}html.dark .bubsvg .shape{fill:#26262b}html.dark .row.right .bubsvg .shape{fill:var(--ink)}html.dark .lockup .mark{color:#ececf0}html.dark .lockup .word{color:#ececf0}html.dark .track .gapseg{background:repeating-linear-gradient(45deg,var(--accent) 0 4px,#1e1e21 4px 8px)}html.dark textarea{background:#1e1e21;color:var(--ink);border-color:var(--line)}html.dark .pgmsg{color:#ff9d94}

html.dark body{background:#151516}
html.dark .pg-index-it{background:var(--paper);color:var(--ink)}
</style>

<div class="pg pg-index-it">
<div class="wrap">
  <div class="toprow"><p class="sg-lang"><a href="index.html">日本語</a> · <a href="index.en.html">English</a> · <b>Italiano</b> · <a href="./">keifu-balloon</a></p></div>
  <h1>Riproduzione a fumetti — un prototipo (keifu-balloon)</h1>
  <p class="sub">Un prototipo di strato espressivo che legge la trascrizione di una riunione nella stessa forma di from_transcript di keifu-mcp, e riproduce gli interventi come fumetti, uno a uno. Entrambi i gruppi di dati sono riunioni di esempio inventate.</p>
  <p class="sub">La riproduzione è compressa, ma le pause lunghe non vengono mai saltate: appaiono come segni. Gli stili dei fumetti si possono cambiare durante la riproduzione; sono composti solo di parti generiche dei fumetti.</p>
  <p class="sub" id="dataNote"></p>
  <div class="styles" id="dataBar" role="group" aria-label="data">
    <span class="lab">Dati:</span>
    <select id="dataSel" aria-label="dati">
      <optgroup label="Lavoro">
        <option value="short" selected>Riunione breve</option>
        <option value="standup">Punto del mattino</option>
      </optgroup>
    </select>
  </div>
  <div class="styles" id="styleBar" role="group" aria-label="style"><span class="lab">Stile:</span><button data-style-btn="speech" aria-pressed="true">Discorso</button><button data-style-btn="thought" aria-pressed="false">Pensiero</button><button data-style-btn="shout" aria-pressed="false">Urlo</button><button data-style-btn="whisper" aria-pressed="false">Sussurro</button><button data-style-btn="narration" aria-pressed="false">Narrazione</button><button data-style-btn="electronic" aria-pressed="false">Elettronico</button></div>
  <div class="stage" id="stage" data-style="speech" style="margin-top:10px"></div>
  <div class="bar">
    <button id="playBtn">▶</button>
    <button id="resetBtn" class="ghost">Ricomincia</button>
    <span class="clock" id="clock">00:00 / 00:00</span>
  </div>
  <div class="track" id="track"><div class="fill" id="fill"></div></div>
  <div class="tracknote" id="tracknote"></div>
  <div class="tracknote">Regola di visualizzazione: ogni intervento resta per un tempo deciso dalla sua lunghezza (0,4 s + 0,018 s per carattere, minimo 0,5 s, massimo 3,0 s). Regola del palco: gli ultimi 8 elementi restano a piena intensità; gli interventi e i segni di pausa più vecchi sbiadiscono ma restano.</div>

  <div class="navlinks vp-raw"><span class="lab">Esempi:</span><a href="sample-standup.en.html">Punto del mattino</a><a href="sample-family.en.html">Videochiamata in famiglia</a><a href="playground.en.html">Playground</a><a href="whisper-proto/balloon.html">Dall'audio</a></div>
  
</div>
</div>

<PageScript src="/page-js/index-it.js" />
