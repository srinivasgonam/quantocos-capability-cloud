/* Interface messages per language; English is the key and the fallback. */
var QC_T = (function () {
  var m = {
    es: { 'Close menu': 'Cerrar menú', 'Open menu': 'Abrir menú', 'Sending…': 'Enviando…', 'Thank you. We will reply within one working day.': 'Gracias. Le responderemos en un día laborable.', 'We could not send this right now. Please email hello@quantocos.com.': 'No hemos podido enviarlo. Escriba a hello@quantocos.com.', 'Link copied': 'Enlace copiado', 'Copy link': 'Copiar enlace', 'Choose a pod to see the price': 'Elija un pod para ver el precio', 'Custom package': 'Paquete a medida', '{n} brands': '{n} marcas' },
    fr: { 'Close menu': 'Fermer le menu', 'Open menu': 'Ouvrir le menu', 'Sending…': 'Envoi…', 'Thank you. We will reply within one working day.': 'Merci. Nous vous répondrons sous un jour ouvré.', 'We could not send this right now. Please email hello@quantocos.com.': 'L’envoi a échoué. Écrivez à hello@quantocos.com.', 'Link copied': 'Lien copié', 'Copy link': 'Copier le lien', 'Choose a pod to see the price': 'Choisissez un pod pour voir le prix', 'Custom package': 'Forfait sur mesure', '{n} brands': '{n} marques' },
    ja: { 'Close menu': 'メニューを閉じる', 'Open menu': 'メニューを開く', 'Sending…': '送信中…', 'Thank you. We will reply within one working day.': 'ありがとうございます。1営業日以内に返信します。', 'We could not send this right now. Please email hello@quantocos.com.': '送信できませんでした。hello@quantocos.com までメールをお送りください。', 'Link copied': 'コピーしました', 'Copy link': 'リンクをコピー', 'Choose a pod to see the price': 'ポッドを選ぶと料金が表示されます', 'Custom package': 'カスタムパッケージ', '{n} brands': '{n}ブランド' },
    de: { 'Close menu': 'Menü schließen', 'Open menu': 'Menü öffnen', 'Sending…': 'Wird gesendet…', 'Thank you. We will reply within one working day.': 'Vielen Dank. Wir antworten innerhalb eines Arbeitstags.', 'We could not send this right now. Please email hello@quantocos.com.': 'Senden war nicht möglich. Bitte schreiben Sie an hello@quantocos.com.', 'Link copied': 'Link kopiert', 'Copy link': 'Link kopieren', 'Choose a pod to see the price': 'Wählen Sie einen Pod, um den Preis zu sehen', 'Custom package': 'Individuelles Paket', '{n} brands': '{n} Marken' },
    pt: { 'Close menu': 'Fechar menu', 'Open menu': 'Abrir menu', 'Sending…': 'Enviando…', 'Thank you. We will reply within one working day.': 'Obrigado. Responderemos em até um dia útil.', 'We could not send this right now. Please email hello@quantocos.com.': 'Não foi possível enviar. Escreva para hello@quantocos.com.', 'Link copied': 'Link copiado', 'Copy link': 'Copiar link', 'Choose a pod to see the price': 'Escolha um pod para ver o preço', 'Custom package': 'Pacote sob medida', '{n} brands': '{n} marcas' },
    'zh-Hans': { 'Close menu': '关闭菜单', 'Open menu': '打开菜单', 'Sending…': '正在发送…', 'Thank you. We will reply within one working day.': '谢谢。我们会在一个工作日内回复。', 'We could not send this right now. Please email hello@quantocos.com.': '暂时无法发送。请发邮件至 hello@quantocos.com。', 'Link copied': '链接已复制', 'Copy link': '复制链接', 'Choose a pod to see the price': '选择团队即可查看价格', 'Custom package': '定制套餐', '{n} brands': '{n} 个品牌' },
    ar: { 'Close menu': 'إغلاق القائمة', 'Open menu': 'فتح القائمة', 'Sending…': 'جارٍ الإرسال…', 'Thank you. We will reply within one working day.': 'شكرًا لك. سنرد خلال يوم عمل واحد.', 'We could not send this right now. Please email hello@quantocos.com.': 'تعذر الإرسال الآن. راسلنا على hello@quantocos.com.', 'Link copied': 'تم نسخ الرابط', 'Copy link': 'نسخ الرابط', 'Choose a pod to see the price': 'اختر فريقًا لترى السعر', 'Custom package': 'باقة مخصصة', '{n} brands': 'عدد العلامات: {n}' },
    hi: { 'Close menu': 'मेनू बंद करें', 'Open menu': 'मेनू खोलें', 'Sending…': 'भेजा जा रहा है…', 'Thank you. We will reply within one working day.': 'धन्यवाद। हम एक कार्य दिवस में जवाब देंगे।', 'We could not send this right now. Please email hello@quantocos.com.': 'अभी भेजा नहीं जा सका। कृपया hello@quantocos.com पर ईमेल करें।', 'Link copied': 'लिंक कॉपी हो गया', 'Copy link': 'लिंक कॉपी करें', 'Choose a pod to see the price': 'मूल्य देखने के लिए पॉड चुनें', 'Custom package': 'कस्टम पैकेज', '{n} brands': '{n} ब्रांड' }
  }[document.documentElement.lang] || {};
  return function (s) { return m[s] || s; };
})();

/* Quantocos — progressive enhancement only. Content works with JS off. */
(function () {
  'use strict';
  var d = document, root = d.documentElement, body = d.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Header state ---------- */
  var header = d.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mega menus ---------- */
  var items = [].slice.call(d.querySelectorAll('.nav-item[data-mega]'));
  var openItem = null, closeTimer = null, openTimer = null;

  function setOpen(item, focusFirst) {
    if (openItem && openItem !== item) close(openItem);
    if (!item) return;
    var panel = item.querySelector('.mega');
    var btn = item.querySelector('.nav-trigger');
    panel.hidden = false;
    // next frame for transition
    requestAnimationFrame(function () { item.classList.add('open'); });
    btn.setAttribute('aria-expanded', 'true');
    header.classList.add('menu-open');
    body.classList.add('menu-active');
    openItem = item;
    if (focusFirst) { var f = panel.querySelector('a'); if (f) f.focus(); }
  }
  function close(item, returnFocus) {
    if (!item) return;
    var panel = item.querySelector('.mega');
    var btn = item.querySelector('.nav-trigger');
    item.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    if (openItem === item) openItem = null;
    if (!openItem) { header.classList.remove('menu-open'); body.classList.remove('menu-active'); }
    if (returnFocus) btn.focus();
  }

  items.forEach(function (item) {
    var btn = item.querySelector('.nav-trigger');
    var panel = item.querySelector('.mega');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (openItem === item) close(item); else setOpen(item);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(item, true); }
    });
    if (finePointer) {
      item.addEventListener('mouseenter', function () {
        clearTimeout(closeTimer);
        clearTimeout(openTimer);
        openTimer = setTimeout(function () { setOpen(item); }, openItem ? 0 : 90);
      });
      item.addEventListener('mouseleave', function () {
        clearTimeout(openTimer);
        closeTimer = setTimeout(function () { close(item); }, 220);
      });
    }
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(item, true); }
    });
    panel.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) close(item);
    });
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openItem) close(openItem, true); });
  d.addEventListener('click', function (e) { if (openItem && !openItem.contains(e.target)) close(openItem); });

  /* ---------- Mobile drawer ---------- */
  var burger = d.querySelector('.burger');
  var drawer = d.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = !body.classList.contains('nav-open');
      body.classList.toggle('nav-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', QC_T(open ? 'Close menu' : 'Open menu'));
      drawer.setAttribute('aria-hidden', String(!open));
      if (open) { drawer.removeAttribute('inert'); body.style.overflow = 'hidden'; }
      else { drawer.setAttribute('inert', ''); body.style.overflow = ''; }
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) { burger.click(); burger.focus(); }
    });
  }

  /* ---------- Capabilities accordion ---------- */
  [].slice.call(d.querySelectorAll('[data-acc]')).forEach(function (acc) {
    var panels = [].slice.call(acc.querySelectorAll('.acc-panel'));
    function activate(p) {
      panels.forEach(function (x) {
        var on = x === p;
        x.classList.toggle('active', on);
        var b = x.querySelector('.acc-btn');
        if (b) b.setAttribute('aria-expanded', String(on));
        var bd = x.querySelector('.acc-body');
        if (bd) { if (on) bd.removeAttribute('inert'); else bd.setAttribute('inert', ''); }
      });
    }
    panels.forEach(function (p) {
      var b = p.querySelector('.acc-btn');
      b.addEventListener('click', function () { activate(p); var l = p.querySelector('.acc-body a'); if (l) setTimeout(function () { l.focus({ preventScroll: true }); }, 350); });
      if (finePointer) p.addEventListener('mouseenter', function () { activate(p); });
    });
    activate(panels.filter(function (p) { return p.classList.contains('active'); })[0] || panels[0]);
  });

  /* ---------- Industries preview ---------- */
  [].slice.call(d.querySelectorAll('[data-ind]')).forEach(function (wrap) {
    var rows = [].slice.call(wrap.querySelectorAll('.ind-row'));
    var imgs = [].slice.call(wrap.querySelectorAll('.ind-preview img'));
    var chips = [].slice.call(wrap.querySelectorAll('.ind-preview .chip'));
    function show(i) {
      rows.forEach(function (r, k) { r.classList.toggle('active', k === i); });
      imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      chips.forEach(function (c, k) { c.classList.toggle('on', k === i); });
    }
    rows.forEach(function (r, i) {
      r.addEventListener('mouseenter', function () { show(i); });
      r.addEventListener('focus', function () { show(i); });
    });
  });

  /* ---------- Tabs ---------- */
  [].slice.call(d.querySelectorAll('[role="tablist"]')).forEach(function (list) {
    var tabs = [].slice.call(list.querySelectorAll('[role="tab"]'));
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        var p = d.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (root.dir === 'rtl') k = { ArrowRight: 'ArrowLeft', ArrowLeft: 'ArrowRight' }[k] || k;
        if (k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var rv = [].slice.call(d.querySelectorAll('.rv, .vision'));
  if (reduce || !('IntersectionObserver' in window)) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Lead form → relay ---------- */
  [].slice.call(d.querySelectorAll('form[data-relay]')).forEach(function (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      if (!window.fetch) return;
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      if (data.website) return; // honeypot
      status.classList.remove('err');
      if (form.action.indexOf('mailto:') === 0) { /* no relay yet: hand the message to the visitor's email app */
        var skip = { website: 1, source: 1 }, lines = Object.keys(data).filter(function (k) { return data[k] && !skip[k]; }).map(function (k) { return k.charAt(0).toUpperCase() + k.slice(1) + ': ' + data[k]; });
        location.href = form.action + '?subject=' + encodeURIComponent('Website enquiry: ' + (data.interest || data.product || data.company || data.name)) + '&body=' + encodeURIComponent(lines.join('\n'));
        status.textContent = QC_T('Your email app should open with this message ready to send. If it does not, write to hello@quantocos.com.');
        return;
      }
      status.textContent = QC_T('Sending…');
      fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); status.textContent = QC_T('Thank you. We will reply within one working day.'); form.reset(); })
        .catch(function () { status.classList.add('err'); status.textContent = QC_T('We could not send this right now. Please email hello@quantocos.com.'); });
    });
  });
})();

/* ---------- Contact: arrive with the chosen pod already filled in ---------- */
(function () {
  'use strict';
  var sel = document.getElementById('f-int'), msg = document.getElementById('f-msg');
  if (!sel || !window.URLSearchParams) return;
  var q = new URLSearchParams(location.search), pod = q.get('pod'), note = q.get('note');
  if (pod) [].slice.call(sel.options).forEach(function (o) { if (o.value === pod) sel.value = pod; });
  if (note && msg && !msg.value) msg.value = note.slice(0, 300) + '\n\n';
})();

/* ---------- Section nav, share, cookie consent, locale menu ---------- */
(function () {
  'use strict';
  var d = document;

  /* sticky section nav: highlight the section in view */
  [].slice.call(d.querySelectorAll('[data-subnav]')).forEach(function (nav) {
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
    var map = links.map(function (a) { return d.getElementById(a.getAttribute('href').slice(1)); });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = map.indexOf(en.target);
        links.forEach(function (a, k) { a.classList.toggle('on', k === i); if (k === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
        var ul = nav.querySelector('ul');
        if (i > -1 && ul.scrollWidth > ul.clientWidth) {
          var a = links[i].getBoundingClientRect(), u = ul.getBoundingClientRect();
          ul.scrollLeft += d.documentElement.dir === 'rtl' ? a.right - u.right + 21 : a.left - u.left - 21;
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach(function (t) { if (t) io.observe(t); });
  });

  /* copy link */
  [].slice.call(d.querySelectorAll('.copy-link')).forEach(function (b) {
    b.addEventListener('click', function () {
      var url = b.getAttribute('data-url');
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { b.textContent = QC_T('Link copied'); setTimeout(function () { b.textContent = QC_T('Copy link'); }, 2000); });
    });
  });

  /* cookie consent (GDPR): nothing non-essential runs until the visitor opts in */
  var KEY = 'qc-consent', box = d.getElementById('cookie');
  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(analytics) {
    try { localStorage.setItem(KEY, JSON.stringify({ analytics: !!analytics, ts: new Date().toISOString(), v: 1 })); } catch (e) {}
    close();
  }
  function open(custom) {
    if (!box) return;
    box.hidden = false;
    var opts = box.querySelector('.ck-opts'), saveBtn = box.querySelector('[data-ck="save"]'), customBtn = box.querySelector('[data-ck="custom"]');
    var c = read(); var an = d.getElementById('ck-analytics'); if (an) an.checked = !!(c && c.analytics);
    opts.hidden = !custom; saveBtn.hidden = !custom; customBtn.hidden = !!custom;
  }
  function close() { if (box) box.hidden = true; }
  if (box) {
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ck]'); if (!b) return;
      var act = b.getAttribute('data-ck');
      if (act === 'accept') save(true);
      else if (act === 'reject') save(false);
      else if (act === 'custom') open(true);
      else if (act === 'save') save(d.getElementById('ck-analytics').checked);
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden && read()) close(); });
    if (!read() && box.hasAttribute('data-auto')) open(false);
  }
  [].slice.call(d.querySelectorAll('[data-ck-open]')).forEach(function (b) { b.addEventListener('click', function () { open(true); }); });

  /* locale menu: one open at a time, close on outside click / Esc */
  var menus = [].slice.call(d.querySelectorAll('.locale-menu'));
  menus.forEach(function (m) { m.addEventListener('toggle', function () { if (m.open) menus.forEach(function (o) { if (o !== m) o.open = false; }); }); });
  d.addEventListener('click', function (e) { menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector('summary').focus(); } }); });

  /* region: remembered on this device only; names the region in the menu and puts its case studies first */
  var RKEY = 'qc-region', WITHIN = { 'asia-pacific': ['india', 'greater-china', 'japan'] };
  var cases = d.querySelector('[data-cases]');
  function setRegion(slug) {
    var link = d.querySelector('.locale-panel [data-region="' + slug + '"]'); if (!link) return;
    menus.forEach(function (m) {
      [].slice.call(m.querySelectorAll('[data-region]')).forEach(function (a) {
        var on = a.getAttribute('data-region') === slug;
        a.parentNode.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      var s = m.querySelector('summary'), name = link.textContent.trim();
      s.querySelector('.rg').textContent = name;
      s.setAttribute('aria-label', s.getAttribute('data-label').replace('%', name));
    });
    if (!cases) return;
    var part = function (k) { return cases.querySelector('[data-c="' + k + '"]'); };
    var mine = [slug].concat(WITHIN[slug] || []), near = 0;
    [].slice.call(cases.querySelectorAll('[data-case]')).forEach(function (r) {
      var hit = mine.indexOf(r.getAttribute('data-region')) > -1; if (hit) near++;
      part(hit ? 'nearlist' : 'farlist').appendChild(r);
    });
    part('near').hidden = part('nearlist').hidden = part('far').hidden = !near;
    part('all').hidden = !!near;
    part('none').hidden = !!near || slug === 'global';
    part('farlist').hidden = !part('farlist').children.length;
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.locale-panel [data-region]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    var slug = a.getAttribute('data-region'), m = a.closest('.locale-menu');
    try { localStorage.setItem(RKEY, slug); } catch (x) {}
    setRegion(slug); m.open = false; m.querySelector('summary').focus();
  });
  var saved = null; try { saved = localStorage.getItem(RKEY); } catch (x) {}
  if (saved && /^[a-z-]+$/.test(saved)) setRegion(saved);

  /* home hero: open a division's profile; without this script each person links to the division's page */
  var ro = d.querySelector('.roster');
  if (ro && ro.showModal) {
    var pfs = [].slice.call(ro.querySelectorAll('[data-pf]')), picks = [].slice.call(ro.querySelectorAll('[data-pick]')), cur = 0;
    var show = function (n) {
      cur = (n + pfs.length) % pfs.length;
      pfs.forEach(function (p, i) { p.hidden = i !== cur; });
      picks.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === cur)); });
      ro.setAttribute('aria-label', picks[cur].textContent.trim());
      ro.scrollTop = 0;
    };
    [].slice.call(d.querySelectorAll('[data-mate]')).forEach(function (a, i) {
      a.setAttribute('aria-haspopup', 'dialog');
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault(); show(i); ro.showModal(); d.documentElement.classList.add('ro-open');
      });
    });
    picks.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    pfs.forEach(function (p) {
      var slots = [].slice.call(p.querySelectorAll('[data-slot]')), notes = [].slice.call(p.querySelectorAll('[data-note]'));
      slots.forEach(function (b, i) { b.addEventListener('click', function () {
        slots.forEach(function (o, j) { o.setAttribute('aria-pressed', String(i === j)); notes[j].hidden = i !== j; });
      }); });
    });
    ro.addEventListener('click', function (e) { if (e.target === ro || e.target.closest('[data-ro-close]')) ro.close(); });
    ro.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
    });
    ro.addEventListener('close', function () { d.documentElement.classList.remove('ro-open'); });
  }
})();

/* price calculator (GC3 page): list price of the chosen pods, times the number of brands */
(function(){
  var f=document.querySelector('[data-calc]'); if(!f) return;
  var n=1,MAX=10,q=function(s){return f.querySelector(s)};
  function draw(){
    /* one capability = 3 people, $3,000 and 120 credits a month for each brand */
    var on=[].slice.call(f.querySelectorAll('[name=pod]:checked')),k=on.length,sum=k*3000*n,
      pack=['','Starter','Growth','Premium'][k]||'Custom package';
    q('[data-brands]').textContent=n;
    q('[data-total]').textContent='$'+sum.toLocaleString('en-US');
    q('[data-name-out]').textContent=!k?QC_T('Choose a pod to see the price'):QC_T(pack)+(n>1?' · '+QC_T('{n} brands').replace('{n}',n):'');
    q('[data-team]').textContent=k*3; q('[data-cr]').textContent=(sum/25).toLocaleString('en-US');
    var go=q('.calc-out .btn'),names=on.map(function(i){return i.dataset.name});
    go.href=go.href.split(/[?#]/)[0]+'?pod='+encodeURIComponent(k&&k<4?pack+' package':'A custom pod')+(k?'&note='+encodeURIComponent('Pods: '+names.join(' + ')+'. Brands: '+n+'. List price: $'+sum.toLocaleString('en-US')+' a month.'):'')+'#contact';
    q('[data-step="-1"]').disabled=n<=1; q('[data-step="1"]').disabled=n>=MAX;
  }
  f.addEventListener('change',draw);
  f.addEventListener('submit',function(e){e.preventDefault()});
  f.addEventListener('click',function(e){var b=e.target.closest('[data-step]'); if(b){n=Math.min(MAX,Math.max(1,n+Number(b.dataset.step)));draw()}});
  f.hidden=false; draw();
})();

/* ---------- Home scroll story: the hero's people become one pod ----------
   The hero is pinned over the pod scene. Its Creative lead and two of its team walk to their places in the pod, then the
   pod scene's own copies take over in exactly the same spot (s = SWAP). The next section slides over the finished pod. */
(function () {
  'use strict';
  var story = document.querySelector('[data-story]'), root = document.querySelector('[data-pod-scene]');
  if (!story || !root || !window.matchMedia) return;
  var ok = matchMedia('(min-width:1000px) and (min-height:600px) and (prefers-reduced-motion:no-preference), (max-width:999px) and (orientation:portrait) and (min-height:540px) and (prefers-reduced-motion:no-preference)');
  var small = matchMedia('(max-width:999px)'), touch = matchMedia('(hover:none)');
  function $(q, r) { return (r || root).querySelector(q); }
  function all(q, r) { return [].slice.call((r || root).querySelectorAll(q)); }
  var stage = $('.pp-stage'), fig = $('.pp-fig'), line = $('.pp-line'), base = $('.pp-base'), note = $('.pp-note');
  var lead = $('.pp-lead'), col = $('.pp-lead .col'), s1 = $('.pp-s1'), s2 = $('.pp-s2'), a1 = $('.pp-a1'), a2 = $('.pp-a2'), d1 = $('.pp-d1'), d2 = $('.pp-d2');
  var steps = all('.pp-step'), tags = all('.pp-tag'), paths = all('.pp-line path'), TAGX = [0, -0.4, 0.4, -0.79, 0.79];
  var finished = paths.map(function (p) { return p.getAttribute('d'); });
  /* the hero's cast */
  var hero = $('.team-hero', story), copy = $('.hero-copy', hero), sky = $('.horizon', hero), planet = $('path[fill="url(#hz-b)"]', hero), shade = $('.hero-shade', hero), frost = $('.frost', hero);
  var hLead = $('.m-creative .who', hero), hCol = $('.col', hLead), h1 = $('.c3', hero), h2 = $('.c4', hero);
  var leave = all('.mate:not(.m-creative)', hero).map(function (m, i) { return { who: $('.who', m), sil: $('.sil', m), side: i < 2 ? -1 : 1, far: i === 0 || i === 3 ? 0.16 : 0.1 }; });
  var extras = ['.c1', '.c2', '.c5', '.c6'].map(function (q) { return $(q, hero); }), names = all('.mtag', hero);
  var live = false, seen = false, raf = 0, last = 0, s = -1, clean = true;
  var W, H, h, cx, U, zMax, from, floor, SWAP = 0.9, LAST = 5.2;

  /* 0 before a, 1 after b, smooth in between */
  function at(a, b) { var x = Math.min(1, Math.max(0, (s - a) / (b - a))); return x * x * (3 - 2 * x); }
  function mix(a, b, x) { return a + (b - a) * x; }
  function set(el, x, y, k, o) { el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + k.toFixed(4) + ')'; el.style.opacity = o.toFixed(3); }
  /* place in the layout, before any transform */
  function spot(el, top) { var x = 0, y = 0, n = el; while (n && n !== top) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x: x, b: y + el.offsetHeight, h: el.offsetHeight, w: el.offsetWidth }; }
  /* hero people are centred with translateX(-50%), so growing them needs a sideways correction */
  function walk(el, f, x, b, tall, p) { var k = mix(1, tall / f.h, p); el.style.translate = ((x - f.x) * p + (k - 1) * f.w / 2).toFixed(1) + 'px ' + ((b - f.b) * p).toFixed(1) + 'px'; el.style.scale = k.toFixed(4); }

  function measure() {
    var ex, l;
    W = stage.clientWidth; H = stage.clientHeight; U = small.matches ? 0.8 : 1;
    story.style.setProperty('--hh', hero.offsetHeight + 'px'); ex = Math.max(0, hero.offsetHeight - H); story.style.setProperty('--ex', ex + 'px');
    root.style.setProperty('--len', (LAST - 1) * U + 1);
    l = spot(lead, stage); h = l.h; cx = l.x + l.w / 2; floor = l.b;
    zMax = small.matches ? Math.max(1, Math.min(1.6, (floor - 270) / h)) : 1;
    from = [hLead, h1, h2].map(function (el) { var f = spot(el, hero); f.b -= ex; return f; });
    from.sky = spot($('.squad', hero), hero); from.sky.y = from.sky.b - from.sky.h * 0.54 - ex;
  }
  /* 0 to 4.2 is the story, U screens of scroll for each step; 4.2 to 5.2 is the next section sliding over it */
  function goal() { var y = -root.getBoundingClientRect().top / H, e = (LAST - 1) * U; return Math.max(0, y < e ? y / U : Math.min(LAST, LAST - 1 + y - e)); }

  function wipe() {
    [hLead, hCol, h1, h2, copy, sky, planet, shade, frost].concat(extras, names).forEach(clear);
    leave.forEach(function (o) { clear(o.who); clear(o.sil); }); hero.classList.remove('away', 'gone'); clean = true;
  }
  function clear(el) { ['transform', 'translate', 'scale', 'opacity', 'filter', 'transition', 'clipPath', 'pointerEvents'].forEach(function (k) { el.style[k] = ''; }); }

  function drawHero(z) {
    if (s <= 0.002) { if (!clean) wipe(); return; }
    var gone = s >= SWAP, go = at(0.06, 0.85), out = 1 - at(0.02, 0.3), off = at(0.06, 0.44);
    clean = false; hero.classList.add('away'); hero.classList.toggle('gone', gone); if (gone) return;
    copy.style.opacity = out; copy.style.translate = '0 ' + (-H * 0.07 * (1 - out)).toFixed(1) + 'px';
    names.forEach(function (n) { n.style.opacity = out; });
    frost.style.opacity = 1 - at(0.1, 0.5); shade.style.opacity = 1 - at(0.3, 0.8);
    /* the horizon sinks and flattens into the floor line of the pod scene */
    sky.style.translate = '0 ' + ((floor - from.sky.y) * go).toFixed(1) + 'px'; sky.style.scale = '1 ' + mix(1, 0.04, go).toFixed(4); sky.style.opacity = 1 - at(0.35, 0.8); planet.style.opacity = 1 - at(0.04, 0.3);
    leave.forEach(function (o) { o.who.style.transition = o.sil.style.transition = 'none'; o.who.style.translate = (o.side * o.far * W * off).toFixed(1) + 'px 0'; o.sil.style.opacity = 1 - off; });
    extras.forEach(function (m, i) { m.style.transition = 'none'; m.style.opacity = 1 - at(0.05, 0.45); m.style.translate = ((i < 2 ? -1 : 1) * W * 0.12 * off).toFixed(1) + 'px 0'; });
    hLead.style.transition = hCol.style.transition = 'none'; hLead.style.filter = 'none';
    walk(hLead, from[0], cx, floor, h * z, go); hCol.style.opacity = touch.matches ? 1 : at(0.3, 0.8);
    [h1, h2].forEach(function (m, i) { walk(m, from[i + 1], cx + (i ? 0.46 : -0.46) * h * z, floor, h * 0.84 * z, go); m.style.filter = 'brightness(' + mix(0.62, 1.25, go).toFixed(3) + ')'; m.style.opacity = mix(1, 0.28, at(0.08, 0.4)); });
  }

  function draw() {
    var a = at(1.4, 1.9), b = at(1.52, 2.02), z = mix(mix(zMax, Math.min(zMax, 1.32), a), 1, at(2.2, 2.65)), on = s >= SWAP ? 1 : 0;
    /* 1: from the hero to one lead, with two of the team waiting beside them */
    drawHero(z);
    line.style.opacity = at(0.5, 0.85); base.style.opacity = at(0.45, 0.85); note.style.opacity = at(0.6, 0.9);
    set(lead, 0, 0, z, on); col.style.opacity = 1;
    /* 2: the specialists step into the light */
    set(s1, -0.46 * h * (z - 1), 0, z, on * mix(0.28, 1, a)); set(s2, 0.46 * h * (z - 1), 0, z, on * mix(0.28, 1, b));
    /* 3: two points of light run along the line and rise as two approved requests */
    var run = at(2.25, 2.7), up = at(2.6, 3.05), glow = at(2.25, 2.35) * (1 - at(2.75, 3));
    set(d1, mix(0, cx - h * 0.79, run), 0, 1, glow); set(d2, mix(W, cx + h * 0.79, run), 0, 1, glow);
    [a1, a2].forEach(function (g) { g.style.clipPath = 'inset(' + ((1 - up) * 100).toFixed(1) + '% 0 0 0)'; g.style.opacity = Math.min(1, up * 4); });
    /* 4: the line lifts into the horizon behind the finished pod */
    var lift = at(3.35, 3.9), mid = small.matches ? 800 : cx / W > 0.5 ? 1232 : 368;   /* peak just behind the lead */
    paths.forEach(function (p) { var t = +p.getAttribute('data-t') * mix(0.8, 1, lift), foot = small.matches ? floor / H * 900 : 756, y = foot - (small.matches ? 2 * h * 1.05 / H * 900 : 972) * lift; p.setAttribute('d', 'M0 ' + foot + ' Q' + mid + ' ' + (y - t) + ' 1600 ' + foot + ' Q' + mid + ' ' + (y + t) + ' 0 ' + foot + 'Z'); });
    /* 5: the next section slides over it */
    var under = at(4.3, 5.1); stage.style.opacity = 1 - 0.65 * under; fig.style.transform = under ? 'scale(' + (1 - 0.05 * under).toFixed(4) + ')' : '';
    /* words */
    [[0.6, 0.8, 1.25, 1.4], [1.45, 1.6, 2.15, 2.3], [2.4, 2.55, 3.25, 3.4], [3.5, 3.7, 9, 10]].forEach(function (w, i) {
      var inn = at(w[0], w[1]), out = at(w[2], w[3]), o = inn * (1 - out);
      steps[i].style.opacity = o.toFixed(3); steps[i].style.transform = 'translate3d(0,' + (22 * (1 - inn) - 22 * out).toFixed(1) + 'px,0)'; steps[i].style.pointerEvents = o > 0.6 ? 'auto' : 'none';
    });
    [at(0.85, 1.05), at(1.75, 1.95), at(1.85, 2.05), at(2.85, 3.05), at(2.85, 3.05)].forEach(function (o, i) { tags[i].style.opacity = o; tags[i].style.transform = 'translateX(' + (TAGX[i] * h * z).toFixed(1) + 'px)'; });
  }
  function frame(now) {
    raf = 0; var g = goal(), dt = Math.min(64, now - last || 16); last = now;
    s += (g - s) * (1 - Math.exp(-dt / 110)); if (Math.abs(g - s) < 0.0008) s = g;
    draw(); if (s !== g) raf = requestAnimationFrame(frame); else last = 0;
  }
  function wake() { if (live && seen && !raf) raf = requestAnimationFrame(frame); }
  function start() { root.classList.add('live'); story.classList.add('live'); live = true; measure(); s = goal(); draw(); }
  function stop() {
    root.classList.remove('live'); story.classList.remove('live'); live = false; if (raf) { cancelAnimationFrame(raf); raf = 0; }
    wipe(); [stage, fig, line, base, note, lead, col, s1, s2, a1, a2, d1, d2].concat(steps, tags).forEach(clear);
    paths.forEach(function (p, i) { p.setAttribute('d', finished[i]); });
  }
  function choose() { if (ok.matches && !live) start(); else if (!ok.matches && live) stop(); }
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }, { rootMargin: '20% 0px' }).observe(story);
  addEventListener('scroll', wake, { passive: true });
  /* phones fire resize when the address bar hides; only a real change of size restarts the measurements */
  addEventListener('resize', function () { choose(); if (live && (stage.clientWidth !== W || stage.clientHeight !== H)) { measure(); s = goal(); draw(); } });
  addEventListener('load', function () { if (live) { measure(); draw(); } });
  ok.addEventListener('change', choose);
  /* keyboard visitors are taken to the part of the story that shows what they tabbed to */
  hero.addEventListener('focusin', function () { if (live && goal() > 0.1) window.scrollTo(0, 0); });
  steps[3].addEventListener('focusin', function () { var g = goal(); if (live && (g < 3.7 || g > 4.4)) window.scrollTo(0, root.getBoundingClientRect().top + window.pageYOffset + H * U * 4); });
  choose();
})();

/* ---------- Statement that lights up word by word ---------- */
(function () {
  'use strict';
  var h = document.querySelector('.rule-text');
  if (!h || !window.matchMedia || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var words = [], raf = 0;
  (function walk(n) {
    [].slice.call(n.childNodes).forEach(function (c) {
      if (c.nodeType === 1) { if (c.classList.contains('pill')) { c.classList.add('lit'); words.push(c); } else walk(c); return; }
      if (c.nodeType !== 3 || !c.data.trim()) return;
      var f = document.createDocumentFragment();
      c.data.split(/(\s+)/).forEach(function (x) {
        if (!x.trim()) { f.appendChild(document.createTextNode(x)); return; }
        var s = document.createElement('span'); s.className = 'lit'; s.textContent = x; f.appendChild(s); words.push(s);
      });
      n.replaceChild(f, c);
    });
  })(h);
  function draw() {
    raf = 0; var r = h.getBoundingClientRect(), v = innerHeight, p = (v * 0.86 - r.top) / (v * 0.42 + r.height * 0.4) * (words.length + 3);
    words.forEach(function (w, i) { w.style.setProperty('--l', Math.min(1, Math.max(0.2, p - i)).toFixed(2)); });
  }
  function ask() { if (!raf) raf = requestAnimationFrame(draw); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
})();

/* ---------- Separate suppliers / one pod ---------- */
(function () {
  'use strict';
  var f = document.querySelector('[data-vend]'); if (!f) return;
  var seg = f.querySelector('.vseg'), bs = [].slice.call(seg.querySelectorAll('button')), touched = false;
  function show(one) { f.classList.toggle('apart', !one); bs.forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-vs') === '1') === one)); }); }
  bs.forEach(function (b) { b.addEventListener('click', function () { touched = true; show(b.getAttribute('data-vs') === '1'); }); });
  seg.hidden = false;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  show(false);
  var io = new IntersectionObserver(function (e) { if (!e[0].isIntersecting) return; io.disconnect(); setTimeout(function () { if (!touched) show(true); }, 1300); }, { threshold: 0.55 });
  io.observe(f);
})();

/* ---------- What the credits cover (GC3 page) ---------- */
(function () {
  'use strict';
  var f = document.querySelector('[data-credits]'); if (!f) return;
  var r = f.querySelector('input'), sets = [].slice.call(f.querySelectorAll('[data-set]'));
  function draw() {
    var n = +r.value, v = '$' + (n * 25).toLocaleString('en-US');
    f.querySelector('[data-n]').textContent = n; f.querySelector('[data-v]').textContent = v; r.setAttribute('aria-valuetext', n + ', ' + v);
    sets.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-set') === n)); });
    [].slice.call(f.querySelectorAll('[data-unit]')).forEach(function (li) { var k = Math.floor(n / +li.getAttribute('data-unit')); li.querySelector('b').textContent = k; li.classList.toggle('none', !k); });
  }
  r.addEventListener('input', draw); f.addEventListener('submit', function (e) { e.preventDefault(); });
  f.addEventListener('click', function (e) { var b = e.target.closest('[data-set]'); if (b) { r.value = b.getAttribute('data-set'); draw(); } });
  f.hidden = false; draw();
})();

/* ---------- Four ways to get the work done (GC3 page): one option at a time on small screens ---------- */
(function () {
  'use strict';
  var w = document.querySelector('[data-cmp]'); if (!w) return;
  var bs = [].slice.call(w.querySelectorAll('.vseg button'));
  bs.forEach(function (b) {
    b.addEventListener('click', function () {
      w.setAttribute('data-col', b.getAttribute('data-col'));
      bs.forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); });
    });
  });
})();

/* ---------- Brief builder (rate card): free text matched to the published catalogue ---------- */
(function () {
  'use strict';
  var box = document.querySelector('[data-brief]'); if (!box) return;
  var catEl = box.querySelector('[data-brief-catalogue]');
  var CAT = catEl ? [].slice.call(catEl.querySelectorAll('li')).map(function (li) { return [li.textContent.trim(), +li.getAttribute('data-cr'), +li.getAttribute('data-days'), li.getAttribute('data-cat')]; }) : [];
  var SYN = [
    [/\b(landing|webpage|web page|page)\b/, ['Landing page, design and build']],
    [/\b(website|web ?site|site|web)\b/, ['Five-page WordPress website', 'Landing page, design and build']],
    [/\b(seo|search|rank|ranking|google|traffic)\b/, ['Technical SEO audit', 'Keyword research']],
    [/\b(speed|site speed|performance|core web)\b/, ['Speed and technical SEO fixes']],
    [/\b(article|articles|blog|words|blog post)\b/, ['Article, 1,500 words']],
    [/\b(content|posts?|writing|copy|calendar)\b/, ['Batch of five social posts', '30-day content calendar', 'Article, 1,500 words']],
    [/\b(social|carousel|instagram|linkedin|reels?)\b/, ['Carousel, five slides', 'Batch of five social posts']],
    [/\b(video|motion|animation|explainer|ad)\b/, ['Motion graphic, 15 seconds']],
    [/\b(deck|presentation|pitch|slides)\b/, ['Presentation deck', 'Sales deck', 'Board deck']],
    [/\b(automation|workflow|integrat|agent|assistant|automate|tool)\b/, ['Workflow build', 'System integration', 'Custom agent or assistant', 'Process mapping']],
    [/\b(research|market|audit|strategy|plan|positioning|discovery)\b/, ['Market research', 'Brand audit', 'Strategy document', 'Discovery workshops']],
    [/\b(email|newsletter|funnel)\b/, ['Email sequence, five emails']],
    [/\b(ads?|campaign|media|launch)\b/, ['Ad set, ten variants', 'Campaign concept', 'Campaign key visual']],
    [/\b(dashboard|report|data|infographic)\b/, ['Dashboard or report', 'Infographic']],
    [/\b(prototype|ux|usability|ar|filter|app|interactive)\b/, ['Motion prototype', 'UX audit', 'Usability testing', 'AR filter', 'Interactive concept']],
    [/\b(logo|rebrand|identity|visual|design)\b/, ['Full brand identity', 'Brand guidelines', 'Logo suite', 'Brand audit']],
    [/\b(packaging|pack)\b/, ['Packaging design, one product']],
    [/\b(case study|case)\b/, ['Case study']],
    [/\b(sell ?sheet|datasheet|one.?pager)\b/, ['One-page sell sheet']],
    [/\b(process|documentation|workflow map)\b/, ['Process mapping', 'Process documentation']]
  ];
  var STOP = { and: 1, the: 1, for: 1, with: 1, one: 1, to: 1, of: 1, or: 1, new: 1, per: 1, five: 1, ten: 1, 500: 1, 30: 1, 15: 1 };
  var text = box.querySelector('[data-brief-text]'), res = box.querySelector('[data-brief-res]'), chips = box.querySelector('.briefb-chips'), go = box.querySelector('[data-brief-go]');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function match(q) {
    var s = q.toLowerCase(), seen = {}, out = [];
    CAT.forEach(function (it) {
      var name = it[0].toLowerCase(), score = 0;
      name.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).forEach(function (w) { if (w.length > 2 && !STOP[w] && s.indexOf(w) > -1) score += 2; });
      SYN.forEach(function (pair) { if (pair[0].test(s) && pair[1].indexOf(it[0]) > -1) score += 4; });
      if (score >= 3 && !seen[it[0]]) { seen[it[0]] = 1; out.push({ it: it, score: score }); }
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 6).map(function (x) { return x.it; });
  }
  function render(q, force) {
    if (!q.trim() && !force) { res.innerHTML = '<div class="briefb-empty"><b>Your brief appears here.</b><p>Deliverables, credits and the closest pod, ready to edit.</p></div>'; return; }
    var m = match(q);
    if (!m.length) { res.innerHTML = '<div class="briefb-empty"><b>No published request matched.</b><p>Try naming the work: website, SEO, video, decks, workflow, research. Or tap one of the examples.</p></div>'; return; }
    var credits = 0, days = 0, cats = {};
    m.forEach(function (x) { credits += x[1]; days += x[2]; cats[x[3]] = (cats[x[3]] || 0) + 1; });
    var top = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; });
    var pod = top.length > 1 && cats[top[0]] < cats[top[1]] * 2 ? 'Custom (combine ' + esc(top.slice(0, 2).join(' + ')) + ')' : esc(top[0]) + ' pod';
    res.innerHTML = '<p class="label bare">Matched work</p><ul class="briefb-list">' + m.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><span>' + x[1] + ' credits · ' + x[2] + ' day' + (x[2] > 1 ? 's' : '') + '</span></li>'; }).join('') +
      '</ul><div class="briefb-total"><span>Together</span><span><b>' + credits + '</b> credits · about ' + days + ' working day' + (days > 1 ? 's' : '') + '</span></div>' +
      '<p class="briefb-note">Closest pod: <b>' + pod + '</b>. ' + (credits > 120 ? 'That is more than one pod month (120 credits): split it across the month or add credits.' : 'Fits inside one 120-credit month.') + ' This is arithmetic from the published catalogue, not a quote. Your lead confirms price and dates.</p>' +
      '<p class="briefb-note" data-brief-note></p>';
  }
  if (chips) chips.addEventListener('click', function (e) { var b = e.target.closest('.briefb-chip'); if (!b) return; text.value = b.getAttribute('data-text'); render(text.value, true); });
  if (go) go.addEventListener('click', function () { render(text.value, true); var n = box.querySelector('[data-brief-note]'); if (n && text.value.trim()) n.textContent = 'In the live page, “Use this brief” would open /contact/ with this brief already filled in.'; });
  if (text) text.addEventListener('input', function () { render(text.value, false); });
  render('', false);
})();

/* ---------- Working-day overlap (about page) ---------- */
(function () {
  'use strict';
  var box = document.querySelector('[data-reach]'); if (!box) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  var CITIES = [
    { name: 'London', tz: 'Europe/London', x: 150, y: 136 },
    { name: 'New York', tz: 'America/New_York', x: 84, y: 152 },
    { name: 'San Francisco', tz: 'America/Los_Angeles', x: 52, y: 196 },
    { name: 'Dubai', tz: 'Asia/Dubai', x: 230, y: 204 },
    { name: 'Singapore', tz: 'Asia/Singapore', x: 316, y: 250 },
    { name: 'Sydney', tz: 'Australia/Sydney', x: 352, y: 318 }
  ];
  var HYD = { name: 'Hyderabad', tz: 'Asia/Kolkata', x: 282, y: 266 };
  var cur = 0, rowEls = [];
  var dots = box.querySelector('[data-reach-dots]'), labelGroup = box.querySelector('[data-reach-labels]'), pathEl = box.querySelector('[data-reach-arc]');
  var list = box.querySelector('[data-reach-list]'), bars = box.querySelector('[data-reach-bars]');
  if (!dots || !list || !bars) return;
  (function () {
    var frag = document.createDocumentFragment(), R = 182, lon0 = 72, lat0 = 16;
    for (var lat = -76; lat <= 76; lat += 9) {
      for (var lon = -180; lon < 180; lon += 10) {
        var la = lat * Math.PI / 180, lo = (lon - lon0) * Math.PI / 180, la0 = lat0 * Math.PI / 180;
        var z = Math.sin(la0) * Math.sin(la) + Math.cos(la0) * Math.cos(la) * Math.cos(lo);
        if (z <= 0.02) continue;
        var x = 220 + R * Math.cos(la) * Math.sin(lo), y = 220 - R * (Math.cos(la0) * Math.sin(la) - Math.sin(la0) * Math.cos(la) * Math.cos(lo));
        var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', (0.9 + z * 0.7).toFixed(2)); c.setAttribute('opacity', (0.12 + z * 0.42).toFixed(2)); frag.appendChild(c);
      }
    }
    dots.appendChild(frag);
  })();
  function fmt(date, tz) { return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date); }
  function parts(date, tz) { var o = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(date).forEach(function (p) { o[p.type] = p.value; }); return o; }
  function offMin(tz, date) { var p = parts(date, tz), asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second); return Math.round((asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000); }
  function hm(m) { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
  function flipHTML(t) { var a = t.replace(':', ''); return '<span class="rch-flip">' + a[0] + '</span><span class="rch-flip">' + a[1] + '</span><span class="rch-flip sep">:</span><span class="rch-flip">' + a[2] + '</span><span class="rch-flip">' + a[3] + '</span>'; }
  list.innerHTML = CITIES.map(function (c, i) { return '<button class="rch-row" type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '"><span class="rch-name">' + c.name + '</span><span class="rch-flips" data-tz="' + c.tz + '">' + flipHTML(fmt(new Date(), c.tz)) + '</span><span class="rch-share"></span></button>'; }).join('');
  rowEls = [].slice.call(list.querySelectorAll('.rch-row'));
  function svgLabel(x, y, text, gold) {
    var g = document.createElementNS(NS, 'g');
    var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', gold ? 5 : 4.5); c.setAttribute('fill', gold ? '#F2D582' : '#2DD4BF'); c.setAttribute('stroke', '#0b0b0e'); c.setAttribute('stroke-width', '2');
    var t = document.createElementNS(NS, 'text'); t.setAttribute('x', x + (x > 230 ? -10 : 10)); t.setAttribute('y', y + 4); t.setAttribute('fill', gold ? '#F2D582' : '#F3F1EA'); t.setAttribute('font-size', '13'); t.setAttribute('font-weight', '600'); t.setAttribute('text-anchor', x > 230 ? 'end' : 'start'); t.textContent = text;
    g.appendChild(c); g.appendChild(t); return g;
  }
  function drawGlobe(city) {
    labelGroup.innerHTML = '';
    labelGroup.appendChild(svgLabel(HYD.x, HYD.y, 'Hyderabad', true));
    labelGroup.appendChild(svgLabel(city.x, city.y, city.name, false));
    var cx = (city.x + HYD.x) / 2, cy = (city.y + HYD.y) / 2 - 58;
    pathEl.setAttribute('d', 'M' + city.x + ' ' + city.y + ' Q' + cx + ' ' + cy + ' ' + HYD.x + ' ' + HYD.y);
    if (!reduce && pathEl.animate) {
      var len = pathEl.getTotalLength ? pathEl.getTotalLength() : 300;
      pathEl.animate([{ strokeDasharray: len + ' ' + len, strokeDashoffset: len }, { strokeDasharray: len + ' ' + len, strokeDashoffset: 0 }], { duration: 750, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'both' });
    }
  }
  function compute(city) {
    var now = new Date(), oC = offMin(city.tz, now), oH = offMin(HYD.tz, now);
    var cS = 540 - oC, cE = 1080 - oC, hS = 540 - oH, hE = 1080 - oH;
    var ovS = Math.max(cS, hS), ovE = Math.min(cE, hE), ov = Math.max(0, ovE - ovS);
    return { oC: oC, oH: oH, ov: ov, ovS: ovS, ovE: ovE, cS: cS, cE: cE, hS: hS, hE: hE };
  }
  function addSeg(track, leftMin, lenMin, cls) {
    var start = ((leftMin % 1440) + 1440) % 1440, end = start + lenMin;
    function seg(l, w) { var i = document.createElement('i'); i.className = cls; i.style.left = (l / 1440 * 100).toFixed(2) + '%'; i.style.width = (w / 1440 * 100).toFixed(2) + '%'; track.appendChild(i); }
    if (end <= 1440) seg(start, lenMin);
    else { var w1 = 1440 - start; seg(start, w1); seg(0, lenMin - w1); }
  }
  function paint(i) {
    cur = i; var city = CITIES[i];
    rowEls.forEach(function (r, k) { r.setAttribute('aria-pressed', String(k === i)); });
    drawGlobe(city);
    var c = compute(city);
    rowEls.forEach(function (r, k) {
      var cc = compute(CITIES[k]);
      r.querySelector('.rch-share').textContent = cc.ov > 0 ? (cc.ov % 60 ? (cc.ov / 60).toFixed(1) : Math.round(cc.ov / 60)) + ' h shared' : 'Agree a window';
    });
    var title = box.querySelector('[data-reach-title]'), sub = box.querySelector('[data-reach-sub]');
    if (c.ov > 0) {
      var sLocal = c.ovS + c.oC, eLocal = c.ovE + c.oC, hrs = c.ov / 60;
      title.textContent = (hrs % 1 ? hrs.toFixed(1) : hrs) + ' h together, every working day';
      sub.textContent = hm(sLocal) + ' to ' + hm(eLocal) + ', ' + city.name + ' time.';
    } else {
      title.textContent = 'No standard overlap';
      sub.textContent = 'We agree a shared window for your time zone before work starts.';
    }
    var hStartLocal = ((c.hS + c.oC) % 1440 + 1440) % 1440;
    bars.innerHTML = '';
    [['row', city.name, 540, 540, ''], ['row', 'Hyderabad pod', hStartLocal, 540, c.ov > 0 ? 'ov' : '']].forEach(function (it, n) {
      var row = document.createElement('div'); row.className = 'rch-bar-row';
      var sp = document.createElement('span'); sp.textContent = it[1];
      var track = document.createElement('div'); track.className = 'rch-track';
      addSeg(track, it[2], it[3], 'work');
      if (n === 1 && c.ov > 0) addSeg(track, c.ovS + c.oC, c.ov, 'ov');
      row.appendChild(sp); row.appendChild(track); bars.appendChild(row);
    });
  }
  rowEls.forEach(function (r, i) { r.addEventListener('click', function () { paint(i); }); });
  function tick() {
    var now = new Date();
    rowEls.forEach(function (r) {
      var tz = r.querySelector('.rch-flips').getAttribute('data-tz');
      var t = fmt(now, tz), digits = t.replace(':', '');
      [].slice.call(r.querySelectorAll('.rch-flip:not(.sep)')).forEach(function (f, k) {
        if (f.textContent !== digits[k]) { f.textContent = digits[k]; if (!reduce) { f.classList.remove('bump'); void f.offsetWidth; f.classList.add('bump'); } }
      });
    });
  }
  paint(0); tick(); setInterval(tick, 1000);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { if (en[0].isIntersecting) paint(cur); }, { threshold: 0.2 }).observe(box);
})();

/* ---------- Capability Try it sections: page-specific interactive widgets ---------- */
(function () {
  'use strict';
  var panels = [].slice.call(document.querySelectorAll('[data-itry]')); if (!panels.length) return;
  function imgSrc(name) { return '/quantocos-capability-cloud/assets/img/' + name + '-sm.webp'; }
  panels.forEach(function (p) {
    var kind = p.getAttribute('data-kind'), SC = null;
    try { SC = JSON.parse(p.getAttribute('data-scenarios')); } catch (e) { SC = null; }
    if (!SC || !SC.length) return;
    var cur = 0, tabs = [].slice.call(p.querySelectorAll('[data-it-tab]'));
    function q(sel) { return p.querySelector(sel); }
    function qa(sel) { return [].slice.call(p.querySelectorAll(sel)); }
    function setTxt(sel, v) { var el = q(sel); if (el) el.textContent = v; }
    function setVal(sel, v) { var el = q(sel); if (el) el.value = v; }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function setTab(i) { cur = i; tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); }
    if (kind === 'post') {
      var h = q('[data-it-headline]'), b = q('[data-it-body]'), c = q('[data-it-cta]');
      function up() { setTxt('[data-it-ph]', h.value); setTxt('[data-it-pb]', b.value); setTxt('[data-it-pc]', c.value); setTxt('[data-it-count]', b.value.length + ' / 280 characters'); }
      function load(s) { setVal('[data-it-headline]', s.headline); setVal('[data-it-body]', s.body); setVal('[data-it-cta]', s.cta); var im = q('[data-it-img]'); if (im) im.src = imgSrc(s.img); up(); }
      [h, b, c].forEach(function (el) { if (el) el.addEventListener('input', up); });
      var rb = q('[data-it-reset]'); if (rb) rb.addEventListener('click', function () { load(SC[cur]); });
      tabs.forEach(function (t, i) { t.addEventListener('click', function () { setTab(i); load(SC[i]); }); });
      load(SC[0]);
    } else if (kind === 'page') {
      var seo = q('[data-it-seo]'), meta = q('[data-it-meta]'), hh = q('[data-it-headline]'), sub = q('[data-it-sub]'), cta = q('[data-it-cta]');
      function up() {
        setTxt('[data-it-ps]', seo.value); setTxt('[data-it-pm]', meta.value); setTxt('[data-it-ph]', hh.value); setTxt('[data-it-psub]', sub.value); setTxt('[data-it-pc]', cta.value);
        var n1 = q('[data-it-n="seo"]'), n2 = q('[data-it-n="meta"]'); if (n1) n1.textContent = seo.value.length + ' / 60'; if (n2) n2.textContent = meta.value.length + ' / 160';
      }
      function load(s) { setVal('[data-it-seo]', s.seo); setVal('[data-it-meta]', s.meta); setVal('[data-it-headline]', s.headline); setVal('[data-it-sub]', s.sub); setVal('[data-it-cta]', s.cta); var im = q('[data-it-img]'); if (im) im.src = imgSrc(s.img); up(); }
      [seo, meta, hh, sub, cta].forEach(function (el) { if (el) el.addEventListener('input', up); });
      var rb2 = q('[data-it-reset]'); if (rb2) rb2.addEventListener('click', function () { load(SC[cur]); });
      tabs.forEach(function (t, i) { t.addEventListener('click', function () { setTab(i); load(SC[i]); }); });
      load(SC[0]);
    } else if (kind === 'proto') {
      var si = 0;
      function paint(s) { var sc = s.screens[si]; setTxt('[data-it-pk]', sc.k); setTxt('[data-it-ph]', sc.t); setTxt('[data-it-pb]', sc.b); setTxt('[data-it-pn]', sc.n); setTxt('[data-it-screenno]', (si + 1) + ' / ' + s.screens.length); }
      function load(s) { si = 0; var im = q('[data-it-img]'); if (im) im.src = imgSrc(s.img); paint(s); }
      var pb = q('[data-it-prev]'), nb = q('[data-it-next]');
      if (pb) pb.addEventListener('click', function () { si = (si - 1 + SC[cur].screens.length) % SC[cur].screens.length; paint(SC[cur]); });
      if (nb) nb.addEventListener('click', function () { si = (si + 1) % SC[cur].screens.length; paint(SC[cur]); });
      tabs.forEach(function (t, i) { t.addEventListener('click', function () { setTab(i); load(SC[i]); }); });
      load(SC[0]);
    } else if (kind === 'pos') {
      var picks = [0, 0, 0, 0];
      function build(s) {
        var edit = q('.itry-edit'); if (!edit) return;
        var html = '';
        s.dims.forEach(function (d, di) {
          html += '<div class="pos-dim"><span>' + esc(d[0]) + '</span><div class="pos-opts">';
          d[1].forEach(function (o, oi) { html += '<button type="button" data-it-dim="' + di + '" data-val="' + oi + '" aria-pressed="' + (oi === picks[di]) + '">' + esc(o) + '</button>'; });
          html += '</div></div>';
        });
        html += '<div class="itry-act"><button class="itry-reset" type="button" data-it-reset>Reset choices</button></div>';
        edit.innerHTML = html;
        [].slice.call(edit.querySelectorAll('.pos-opts button')).forEach(function (btn) {
          btn.addEventListener('click', function () {
            var di = +btn.getAttribute('data-it-dim'); picks[di] = +btn.getAttribute('data-val');
            [].slice.call(edit.querySelectorAll('.pos-opts button[data-it-dim="' + di + '"]')).forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
            say();
          });
        });
        var rb = edit.querySelector('[data-it-reset]'); if (rb) rb.addEventListener('click', function () { picks = [0, 0, 0, 0]; build(s); say(); });
      }
      function say() {
        var s = SC[cur], v = s.dims.map(function (d, di) { return d[1][picks[di]]; });
        setTxt('[data-it-statement]', 'For ' + v[0] + ' who need ' + v[1] + ', we offer ' + v[2] + '. Proof: ' + v[3] + '.');
      }
      tabs.forEach(function (t, i) { t.addEventListener('click', function () { setTab(i); picks = [0, 0, 0, 0]; build(SC[i]); say(); }); });
      build(SC[0]); say();
    } else if (kind === 'flow') {
      var playing = 0, steps = [];
      function build(s) {
        steps = s.steps.map(function (x) { return { t: x[0], k: x[1], on: !!x[2] }; });
        var edit = q('.itry-edit'); if (!edit) return;
        var html = '';
        steps.forEach(function (st, i) { html += '<label class="wf-opt"><input type="checkbox" data-it-step="' + i + '"' + (st.on ? ' checked' : '') + '><span><b>' + esc(st.t) + '</b><small>' + esc(st.k) + '</small></span></label>'; });
        html += '<div class="itry-act"><button class="itry-run" type="button" data-it-run>Run flow</button><button class="itry-reset" type="button" data-it-reset>Reset</button></div>';
        edit.innerHTML = html;
        [].slice.call(edit.querySelectorAll('[data-it-step]')).forEach(function (cb) { cb.addEventListener('change', function () { steps[+cb.getAttribute('data-it-step')].on = cb.checked; draw(); }); });
        var run = edit.querySelector('[data-it-run]'); if (run) run.addEventListener('click', runFlow);
        var rb = edit.querySelector('[data-it-reset]'); if (rb) rb.addEventListener('click', function () { stopPlay(); build(s); });
      }
      function activeSteps() { return steps.filter(function (x) { return x.on; }); }
      function draw(onIdx) {
        var track = q('[data-it-wf]'); if (!track) return;
        var list = activeSteps(); track.innerHTML = '';
        list.forEach(function (st, i) {
          if (i) { var a = document.createElement('span'); a.className = 'wf-arrow'; a.textContent = '→'; track.appendChild(a); }
          var n = document.createElement('div'); n.className = 'wf-node' + (onIdx === i ? ' on' : '');
          var b = document.createElement('b'); b.textContent = st.t; var sm = document.createElement('small'); sm.textContent = st.k;
          n.appendChild(sm); n.appendChild(b); track.appendChild(n);
        });
        setTxt('[data-it-say]', list.length ? list.length + ' step' + (list.length > 1 ? 's' : '') + ' on. Press Run flow to step through.' : 'Switch a step on to start the flow.');
      }
      function stopPlay() { if (playing) { clearInterval(playing); playing = 0; } }
      function runFlow() {
        stopPlay(); var list = activeSteps(); if (!list.length) { draw(); return; }
        var i = 0; draw(0); setTxt('[data-it-say]', 'Step 1 of ' + list.length + ': ' + list[0].t + ' — ' + list[0].k + '.');
        playing = setInterval(function () {
          i++;
          if (i >= list.length) { stopPlay(); draw(); setTxt('[data-it-say]', 'Done. ' + list.length + ' steps ran; a person approved where the flow needs one.'); return; }
          draw(i); setTxt('[data-it-say]', 'Step ' + (i + 1) + ' of ' + list.length + ': ' + list[i].t + ' — ' + list[i].k + '.');
        }, 900);
      }
      tabs.forEach(function (t, i) { t.addEventListener('click', function () { stopPlay(); setTab(i); build(SC[i]); draw(); }); });
      build(SC[0]); draw();
    }
  });
})();

/* ---------- Request flow (GC3 page): one request moving through five steps ---------- */
(function () {
  'use strict';
  var box = document.querySelector('[data-flow]'); if (!box) return;
  var nodes = [].slice.call(box.querySelectorAll('.rf-node')); if (!nodes.length) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var prog = box.querySelector('[data-flow-prog]'), say = box.querySelector('[data-flow-say]');
  var runBtn = box.querySelector('[data-flow-run]'), backBtn = box.querySelector('[data-flow-back]'), okBtn = box.querySelector('[data-flow-ok]'), sendBtn = box.querySelector('[data-flow-send]');
  var cur = 0, playing = !reduce, timer = 0, note = '', vis = false;
  function stepInfo(i) { return { t: nodes[i].querySelector('.rf-t').textContent.trim(), d: nodes[i].querySelector('.rf-d').textContent.trim() }; }
  function paint() {
    nodes.forEach(function (n, i) { n.classList.toggle('done', i < cur); n.classList.toggle('now', i === cur); });
    if (prog) prog.style.transform = 'scaleX(' + (cur / (nodes.length - 1)).toFixed(3) + ')';
    var s = stepInfo(cur);
    if (say) say.textContent = 'Step ' + (cur + 1) + ' of ' + nodes.length + ': ' + s.t + '. ' + s.d + (note ? ' ' + note : '');
    if (okBtn) okBtn.hidden = sendBtn.hidden = cur !== 3;
    if (runBtn) runBtn.textContent = playing ? 'Pause' : 'Play';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing || !vis) return;
    timer = setTimeout(function () {
      if (cur >= nodes.length - 1 || cur === 3) { playing = false; paint(); return; }
      cur++; note = ''; paint(); schedule();
    }, 2100);
  }
  function setCur(i, keepPlaying) { cur = Math.max(0, Math.min(nodes.length - 1, i)); note = ''; if (keepPlaying !== undefined) playing = keepPlaying; paint(); schedule(); }
  nodes.forEach(function (n, i) { n.addEventListener('click', function () { playing = false; setCur(i, false); }); });
  if (runBtn) runBtn.addEventListener('click', function () { if (cur >= nodes.length - 1) cur = 0; playing = !playing; if (playing && cur === 3) cur = 2; paint(); schedule(); });
  if (backBtn) backBtn.addEventListener('click', function () { playing = false; setCur(cur - 1, false); });
  if (okBtn) okBtn.addEventListener('click', function () { note = 'Approved. It is ready to go out.'; setCur(4, false); });
  if (sendBtn) sendBtn.addEventListener('click', function () { note = 'Sent back to the specialist with notes.'; setCur(2, false); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis && playing) schedule(); else clearTimeout(timer); }, { threshold: 0.3 }).observe(box);
  paint();
})();

/* ---------- Light paths behind CTA bands ---------- */
(function () {
  'use strict';
  var cvs = [].slice.call(document.querySelectorAll('[data-paths]')); if (!cvs.length) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, dpr = Math.min(window.devicePixelRatio || 1, 2);
  cvs.forEach(function (cv) {
    var ctx = cv.getContext('2d'); if (!ctx) return;
    var parent = cv.parentElement, W = 0, H = 0, raf = 0, visible = false, t = 0, last = 0;
    function size() { var r = parent.getBoundingClientRect(); W = r.width; H = r.height; cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr)); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function ribbon(t0, off, amp, freq, width, alpha) {
      var g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(45,212,191,0)'); g.addColorStop(.2, 'rgba(45,212,191,' + alpha + ')'); g.addColorStop(.4, 'rgba(134,239,172,' + alpha + ')');
      g.addColorStop(.6, 'rgba(242,213,130,' + alpha + ')'); g.addColorStop(.8, 'rgba(251,146,60,' + alpha + ')'); g.addColorStop(1, 'rgba(248,113,113,0)');
      ctx.beginPath();
      for (var x = 0; x <= W; x += 10) {
        var u = x / W, y = H * .5 + Math.sin(u * freq + t0 + off) * amp + Math.sin(u * freq * 2.3 + t0 * .7 + off * 1.7) * amp * .35 + (u - .5) * amp * .9;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = g; ctx.lineWidth = width; ctx.stroke();
    }
    function draw(now) {
      raf = 0;
      if (!visible || !W || !H) return;
      var dt = Math.min(50, now - (last || now)); last = now; t += dt * .00022;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      ribbon(t, 0, H * .18, 3.2, 2.2, .55);
      ribbon(t * .8, 2.1, H * .24, 2.4, 1.6, .4);
      ribbon(t * 1.2, 4.2, H * .13, 4.1, 1.3, .35);
      ribbon(t * .6, 5.4, H * .3, 1.8, 1, .28);
      ctx.globalCompositeOperation = 'source-over';
      if (!reduce) raf = requestAnimationFrame(draw);
    }
    function kick() { if (!raf && visible) { last = 0; raf = requestAnimationFrame(draw); } }
    size();
    if (reduce) {
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { if (en[0].isIntersecting) { visible = true; draw(performance.now()); } }, { threshold: 0.05 }).observe(cv);
      else { visible = true; draw(performance.now()); }
      addEventListener('resize', function () { size(); visible = true; draw(performance.now()); });
    } else {
      if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) kick(); }, { threshold: 0.05 }).observe(cv);
      else { visible = true; kick(); }
      addEventListener('resize', function () { size(); if (visible) kick(); });
    }
  });
})();
