<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'">
<meta name="referrer" content="no-referrer">
<link rel="icon" href="data:,">
<title>GuidTrail · Unity 引用预检</title>
<style>/*STYLE*/</style>
</head>
<body>
<header><div class="wrap bar">
  <h1><svg viewBox="0 0 42 42" width="36" height="36" aria-hidden="true"><rect width="42" height="42" rx="11" fill="#184e43"/><g stroke="#baf8c6" fill="none" stroke-width="2.6"><path d="M12 12v18m18-18v4q0 5-6 5H18q-6 0-6 6"/><circle fill="#184e43" cx="12" cy="12" r="3.5"/><circle fill="#184e43" cx="12" cy="30" r="3.5"/><circle fill="#184e43" cx="30" cy="12" r="3.5"/></g></svg>GuidTrail</h1>
  <span class="by">{{VERSION}} / MOONBIT</span>
  <span class="local" data-t="local"></span>
  <button id="lang" type="button">English</button>
</div></header>
<main class="wrap">
  <div class="intro">
    <div><h2 data-t="heading"></h2><p data-t="lede"></p></div>
    <button id="export" class="outline" type="button" data-t="export"></button>
  </div>
  <section class="input box">
    <div class="pickers">
      <label class="picker"><span class="step">01</span><span class="slot"><small data-t="before"></small><b id="beforeName"></b></span><input id="before" type="file" webkitdirectory multiple></label>
      <label class="picker"><span class="step">02</span><span class="slot"><small data-t="after"></small><b id="afterName"></b></span><input id="after" type="file" webkitdirectory multiple></label>
      <button id="run" class="primary" type="button" data-t="run"></button><button type="button" id="clear" data-t="clear"></button>
    </div>
    <div class="tip"><span data-t="tip"></span><span id="status" role="status" aria-live="polite"></span></div>
    <div class="demos"><b data-t="try"></b><div id="examples"></div></div>
  </section>
  <section id="report" hidden>
    <div class="caption"><h3 id="mode"></h3><span id="totals"></span></div>
    <div id="preview" class="box" hidden>
      <div id="branches"></div>
      <div class="resolution">
        <div><p id="verdict" aria-live="polite"></p><small data-t="previewHint"></small></div>
        <button id="repair" class="outline" type="button"></button>
      </div>
    </div>
    <div id="metrics"></div>
    <details id="priorities" class="box" hidden>
      <summary id="priorityTitle"></summary>
      <p data-t="groupsTip"></p>
      <div id="clusters"></div>
    </details>
    <div id="limits" hidden></div>
    <section class="box split">
      <div class="list">
        <label class="search"><span data-t="find"></span><input type="search" id="search" maxlength="160" autocomplete="off" spellcheck="false"></label>
        <div id="items"></div>
        <div id="pages"></div>
      </div>
      <div id="detail" aria-live="polite"></div>
    </section>
  </section>
  <details class="box help">
    <summary data-t="help"></summary>
    <p data-t="scope"></p><p data-t="privacy"></p><p data-t="limits"></p>
    <pre>node guidtrail.mjs --base HEAD .
node guidtrail.mjs --staged . --json
node guidtrail.mjs --merge main feature .
node guidtrail.mjs --example merge</pre>
  </details>
  <footer><span data-t="foot"></span><span>DaliBerr · Apache-2.0</span></footer>
</main>
<noscript>请启用 JavaScript。 Please enable JavaScript.</noscript>
<script>/*BUNDLE*/</script>
</body>
</html>
