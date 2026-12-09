/* INFERNUS_BIZ site script. Portfolio content lives in js/works.js. */
(function () {
  'use strict';

  /* ===== Settings you may change ===== */
  // Paste your form service address here (for example https://formspree.io/f/xxxxxxxx).
  // While this is empty, the enquiry form prepares the message and offers one-tap Email and WhatsApp buttons instead.
  var FORM_ENDPOINT = '';
  var CONTACT = { email: 'infernusbiz09@gmail.com', whatsapp: '12016680192' };
  var SERVICE_FOR = {
    'vrchat-avatars': 'VRChat avatar', 'furry-avatars': 'Furry avatar', 'world-models': 'VRChat world', 'model-works': 'Character model', 'animation': 'Animation',
    'risk-of-rain-2': 'Game mod', 'deadlock': 'Game mod', 'smash-ultimate': 'Game mod', 'nsfw-models': 'NSFW model (18+)'
  };
  var GAME_FOR = { 'risk-of-rain-2': 'Risk of Rain 2', 'deadlock': 'Deadlock', 'smash-ultimate': 'Smash Bros. Ultimate' };
  /* =================================== */

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function store(k, v) {
    try { if (v === undefined) return window.sessionStorage.getItem(k); window.sessionStorage.setItem(k, v); } catch (e) { return null; }
  }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  function svgPlay(cls) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M6 4l13 8-13 8z');
    s.appendChild(p); if (cls) s.setAttribute('class', cls); return s;
  }

  $('#year').textContent = new Date().getFullYear();

  /* ---------- navigation ---------- */
  var nav = $('#nav'), tog = $('#nav-toggle');
  tog.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); tog.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- lightbox ---------- */
  var lb = $('#lightbox'), lbMedia = $('#lb-media');
  var lbState = { items: [], i: 0 };
  function stopMedia() { $$('video', lbMedia).forEach(function (v) { v.pause(); v.removeAttribute('src'); v.load(); }); }
  function showItem(i) {
    var items = lbState.items; if (!items.length) return;
    lbState.i = (i + items.length) % items.length;
    var it = items[lbState.i];
    stopMedia(); lbMedia.textContent = '';
    if (it.type === 'video') {
      var v = el('video', { controls: '', playsinline: '', preload: 'metadata', poster: it.thumb, src: it.src, 'aria-label': it.title });
      lbMedia.appendChild(v);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    } else {
      lbMedia.appendChild(el('img', { src: it.src, alt: it.title + (it.note ? '. ' + it.note : ''), width: it.w, height: it.h }));
    }
    $('#lb-title').textContent = it.title;
    $('#lb-note').textContent = it.note || '';
    $('#lb-count').textContent = (lbState.i + 1) + ' / ' + items.length;
  }
  function openLb(items, i) {
    lbState.items = items; showItem(i);
    if (!lb.open) lb.showModal();
    $('#lb-close').focus();
  }
  $('#lb-prev').addEventListener('click', function () { showItem(lbState.i - 1); });
  $('#lb-next').addEventListener('click', function () { showItem(lbState.i + 1); });
  $('#lb-close').addEventListener('click', function () { lb.close(); });
  lb.addEventListener('close', function () { stopMedia(); lbMedia.textContent = ''; });
  lb.addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'VIDEO' && (e.key === ' ' || e.key === 'k')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); showItem(lbState.i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); showItem(lbState.i + 1); }
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 60 && !(e.target && e.target.tagName === 'VIDEO')) showItem(lbState.i + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- portfolio ---------- */
  var WORKS = window.SITE_WORKS || [];
  var indexList = $('#work-index'), host = $('#work-sections');

  function buildGallery(cat) {
    var ul = el('ul', { class: 'gallery' });
    cat.items.forEach(function (it, i) {
      var b = el('button', { class: 'tile', type: 'button', 'aria-label': (it.type === 'video' ? 'Play video: ' : 'View: ') + it.title });
      var th = Math.round(640 * it.h / it.w);
      b.appendChild(el('img', { src: it.thumb, alt: '', width: 640, height: th, loading: 'lazy', decoding: 'async' }));
      if (it.type === 'video') {
        var badge = el('span', { class: 'badge-v' }); badge.appendChild(svgPlay()); badge.appendChild(document.createTextNode(fmt(it.dur)));
        var play = el('span', { class: 'play', 'aria-hidden': 'true' }, [el('span', null, [svgPlay()])]);
        b.appendChild(play); b.appendChild(badge);
      }
      b.appendChild(el('span', { class: 'cap', text: it.title }));
      b.addEventListener('click', function () { openLb(cat.items, i); });
      ul.appendChild(el('li', null, [b]));
    });
    return ul;
  }

  function buildSection(cat) {
    var sec = el('section', { class: 'cat', id: cat.id, 'aria-labelledby': cat.id + '-h' });
    var wrap = el('div', { class: 'wrap' });
    var n = cat.items.length;
    var left = el('div', null, [
      el('p', { class: 'eyebrow', text: n + (n === 1 ? ' piece' : ' pieces') }),
      el('h3', { id: cat.id + '-h', text: cat.title }),
      el('p', { text: cat.blurb })
    ]);
    var cta = el('a', { class: 'btn btn-ghost btn-sm', href: '#contact', 'data-service': SERVICE_FOR[cat.id] || 'Something else', text: 'Commission this' });
    if (GAME_FOR[cat.id]) cta.setAttribute('data-game', GAME_FOR[cat.id]);
    wrap.appendChild(el('div', { class: 'cat-head' }, [left, cta]));
    var body = el('div', { class: 'cat-body' });
    wrap.appendChild(body); sec.appendChild(wrap);

    function showGallery() { body.textContent = ''; body.appendChild(buildGallery(cat)); }
    if (cat.gated && store('ib-18') !== 'yes') {
      var yes = el('button', { class: 'btn btn-primary', type: 'button', text: 'I am 18 or older' });
      var gate = el('div', { class: 'gate' }, [
        el('h4', { text: '18+ section' }),
        el('p', { text: 'This section contains adult-oriented 3D models. All characters depicted are adults. Please confirm you are 18 or older to view it.' }),
        el('div', { class: 'row-btns' }, [yes, el('a', { class: 'btn btn-ghost', href: '#top', text: 'Leave this section' })])
      ]);
      body.appendChild(gate);
      yes.addEventListener('click', function () { store('ib-18', 'yes'); showGallery(); });
    } else { showGallery(); }
    return sec;
  }

  WORKS.forEach(function (cat) {
    var first = null;
    for (var k = 0; k < cat.items.length; k++) { if (cat.items[k].type === 'image') { first = cat.items[k]; break; } }
    if (!first) first = cat.items[0];
    var cover = el('span', { class: 'wi-cover' });
    if (cat.gated) cover.appendChild(el('span', { class: 'wi-lock', text: '18+' }));
    else if (first) cover.appendChild(el('img', { src: first.thumb, alt: '', width: 640, height: Math.round(640 * first.h / first.w), loading: 'lazy', decoding: 'async' }));
    var body = el('span', { class: 'wi-body' }, [el('h3', { text: cat.title }), el('span', { class: 'wi-count', text: cat.items.length + ' pieces' })]);
    var a = el('a', { class: 'wi', href: '#' + cat.id, 'aria-label': cat.title + ', ' + cat.items.length + ' pieces' }, [cover, body]);
    indexList.appendChild(el('li', null, [a]));
    host.appendChild(buildSection(cat));
  });

  /* ---------- reviews ---------- */
  var reviews = window.SITE_REVIEWS || [], rl = $('#reviews-list');
  if (reviews.length) {
    reviews.forEach(function (r) {
      var av = r.avatar ? el('img', { class: 'av', src: r.avatar, alt: '' }) : el('span', { class: 'av' });
      rl.appendChild(el('article', { class: 'rev' }, [
        el('blockquote', { text: r.quote }),
        el('footer', null, [av, el('span', null, [el('strong', { text: r.name }), document.createTextNode(r.project || '')])])
      ]));
    });
  } else {
    rl.appendChild(el('article', { class: 'rev rev-empty' }, [
      el('h3', { text: 'No public reviews yet' }),
      el('p', { text: 'Reviews appear here once clients have given permission. If you have worked with INFERNUS_BIZ, we would love to hear from you.' }),
      el('div', { class: 'row-btns' }, [el('a', { class: 'btn btn-ghost btn-sm', href: '#contact', text: 'Share feedback' })])
    ]));
  }

  /* ---------- copy buttons ---------- */
  function announce(msg) { ['#copy-status', '#copy-status-2'].forEach(function (s) { var n = $(s); if (n && n.offsetParent !== null) n.textContent = msg; }); }
  function copyText(text, ok, fail) {
    function fallback() {
      var ta = el('textarea', { 'aria-hidden': 'true', tabindex: '-1' }); ta.value = text;
      ta.className = 'hp'; document.body.appendChild(ta); ta.select();
      var done = false; try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); done ? ok() : fail();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
  }
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      copyText(b.getAttribute('data-copy'), function () { $('#copy-status').textContent = 'Copied: ' + b.getAttribute('data-copy'); },
        function () { $('#copy-status').textContent = 'Copy is not available here. Please select and copy the text manually.'; });
    });
  });

  /* ---------- legal dialog ---------- */
  var legal = $('#legal');
  function openDoc(which) {
    $('#doc-privacy').hidden = which !== 'privacy'; $('#doc-terms').hidden = which !== 'terms';
    $('#legal-title').textContent = which === 'privacy' ? 'Privacy Policy' : 'Terms of Service';
    legal.showModal();
  }
  document.addEventListener('click', function (e) { var d = e.target.closest('[data-doc]'); if (d) openDoc(d.getAttribute('data-doc')); });
  $('#legal-close').addEventListener('click', function () { legal.close(); });
  $('#legal-close-2').addEventListener('click', function () { legal.close(); });
  legal.addEventListener('click', function (e) { if (e.target === legal) legal.close(); });

  /* ---------- enquiry form ---------- */
  var form = $('#enquiry'), status = $('#form-status'), sent = $('#sent'), svc = $('#f-service');
  var t0 = Date.now();
  function syncAge() { $('#age-row').hidden = svc.value !== 'NSFW model (18+)'; }
  svc.addEventListener('change', syncAge);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-service]'); if (!a) return;
    svc.value = a.getAttribute('data-service'); if (svc.value !== a.getAttribute('data-service')) svc.value = '';
    var g = a.getAttribute('data-game'), pf = $('#f-platform'); if (g && !pf.value) pf.value = g;
    syncAge();
  });
  function setErr(id, eid, msg) {
    var f = $('#' + id), er = $('#' + eid); er.textContent = msg || '';
    if (msg) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
  }
  function validate() {
    var v = function (id) { return $('#' + id).value.trim(); }, first = null, ok = true;
    var checks = [
      ['f-name', 'e-name', v('f-name').length < 2 ? 'Enter your name.' : ''],
      ['f-email', 'e-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('f-email')) ? '' : 'Enter a valid email address, like name@example.com.'],
      ['f-service', 'e-service', v('f-service') ? '' : 'Choose the service you need.'],
      ['f-details', 'e-details', v('f-details').length < 20 ? 'Add a little more detail, at least 20 characters, so we can quote accurately.' : ''],
      ['f-consent', 'e-consent', $('#f-consent').checked ? '' : 'Tick the box to agree before sending.']
    ];
    if (!$('#age-row').hidden) checks.push(['f-age', 'e-age', $('#f-age').checked ? '' : 'You must be 18 or older to enquire about NSFW models.']);
    checks.forEach(function (c) { setErr(c[0], c[1], c[2]); if (c[2]) { ok = false; if (!first) first = c[0]; } });
    if (first) $('#' + first).focus();
    return ok;
  }
  ['f-name', 'f-email', 'f-service', 'f-details', 'f-consent', 'f-age'].forEach(function (id) {
    var n = $('#' + id); var ev = n.type === 'checkbox' || n.tagName === 'SELECT' ? 'change' : 'input';
    n.addEventListener(ev, function () { var e = $('#e-' + id.slice(2)); if (e && e.textContent) setErr(id, 'e-' + id.slice(2), ''); });
  });
  function summary() {
    var g = function (id) { return $('#' + id).value.trim() || 'Not given'; };
    return ['New enquiry for INFERNUS_BIZ', '', 'Name: ' + g('f-name'), 'Email: ' + g('f-email'), 'Service: ' + g('f-service'),
      'Game or platform: ' + g('f-platform'), 'Budget: ' + g('f-budget'), 'Deadline: ' + g('f-deadline'),
      'Reference links: ' + g('f-links'), '', 'Project details:', g('f-details')].join('\n');
  }
  function showSent(live, text) {
    form.hidden = true; sent.hidden = false;
    $('#sent-text').textContent = text || '';
    $('#sent-title').textContent = live ? 'Enquiry sent' : 'One more step';
    $('#sent-msg').textContent = live
      ? 'Thank you. We have your enquiry and will reply by email. A copy of what you sent is below.'
      : 'Your enquiry is ready but has not been sent yet. Send it with one of the buttons below.';
    $('#sent-actions').hidden = live;
    if (!live) {
      var subj = encodeURIComponent('Project enquiry: ' + $('#f-service').value), body = encodeURIComponent(text);
      $('#send-mail').href = 'mailto:' + CONTACT.email + '?subject=' + subj + '&body=' + body;
      $('#send-wa').href = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + body;
    }
    sent.focus();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); status.textContent = '';
    if (!validate()) { status.textContent = 'Please fix the highlighted fields.'; return; }
    if ($('#f-hp').value || Date.now() - t0 < 1500) { showSent(true, summary()); return; }
    var text = summary();
    if (FORM_ENDPOINT) {
      status.textContent = 'Sending...';
      var data = {}; new FormData(form).forEach(function (v, k) { data[k] = v; });
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error('bad response'); showSent(true, text); })
        .catch(function () { status.textContent = 'Your enquiry could not be sent. Check your connection and try again, or contact us directly using the details on this page.'; });
    } else { showSent(false, text); }
  });
  $('#edit-btn').addEventListener('click', function () { sent.hidden = true; form.hidden = false; $('#copy-status-2').textContent = ''; $('#f-name').focus(); });
  $('#copy-btn').addEventListener('click', function () {
    var st = $('#copy-status-2');
    copyText($('#sent-text').textContent, function () { st.textContent = 'Copied to your clipboard.'; },
      function () { var r = document.createRange(); r.selectNodeContents($('#sent-text')); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); st.textContent = 'Text selected. Press Ctrl+C or Cmd+C to copy it.'; });
  });
})();
