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

/* A number whose digits roll to the new value. Screen readers get the plain number. */
function QC_ROLL(el, text) {
  if (el.getAttribute('data-v') === text) return;
  var had = el.hasAttribute('data-v'), box = el.querySelector('.roll'), old = box ? [].slice.call(box.children) : [], sr = el.querySelector('.sr-only');
  el.setAttribute('data-v', text);
  if (!box) { el.textContent = ''; sr = document.createElement('span'); sr.className = 'sr-only'; box = document.createElement('span'); box.className = 'roll'; box.setAttribute('aria-hidden', 'true'); el.appendChild(sr); el.appendChild(box); }
  sr.textContent = text;
  var next = text.split('').map(function (ch, i) {
    var digit = /\d/.test(ch), c = old[old.length - (text.length - i)];
    if (!c || c.classList.contains('dg') !== digit) {
      c = document.createElement('span'); if (digit) { c.className = 'dg'; c.style.setProperty('--d', had ? 0 : ch); for (var n = 0; n < 10; n++) { var k = document.createElement('i'); k.textContent = n; c.appendChild(k); } }
    }
    if (!digit) c.textContent = ch;
    return c;
  });
  old.forEach(function (c) { if (next.indexOf(c) < 0) c.remove(); });
  next.forEach(function (c, i) { if (box.children[i] !== c) box.insertBefore(c, box.children[i] || null); });
  void box.offsetWidth;
  next.forEach(function (c, i) { if (c.classList.contains('dg')) c.style.setProperty('--d', text[i]); });
}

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
    QC_ROLL(q('[data-total]'),'$'+sum.toLocaleString('en-US'));
    q('[data-name-out]').textContent=!k?QC_T('Choose a pod to see the price'):QC_T(pack)+(n>1?' · '+QC_T('{n} brands').replace('{n}',n):'');
    QC_ROLL(q('[data-team]'),String(k*3)); QC_ROLL(q('[data-cr]'),(sum/25).toLocaleString('en-US'));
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
  function start() { stage.style.visibility = 'hidden'; requestAnimationFrame(function () { requestAnimationFrame(function () { stage.style.visibility = ''; }); }); root.classList.add('live'); story.classList.add('live'); live = true; measure(); s = goal(); draw(); }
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

/* ---------- GC3 page: example month, sample statement, approval steps ---------- */
(function () {
  'use strict';
  var d = document, all = function (r, q) { return [].slice.call(r.querySelectorAll(q)); };

  var mo = d.querySelector('[data-month]');
  if (mo) {
    var beats = all(mo, '.mo-beat'), marks = all(mo, '.mo-mark');
    beats.forEach(function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true', key = b.getAttribute('data-beat');
        beats.forEach(function (o) { o.setAttribute('aria-pressed', String(on && o === b)); });
        marks.forEach(function (m) { m.classList.toggle('on', on && m.getAttribute('data-beat') === key); });
        if (on) mo.setAttribute('data-on', key); else mo.removeAttribute('data-on');
      });
    });
    var dl = d.querySelector('[data-stmt]'), op = d.querySelector('[data-stmt-open]');
    if (dl && dl.showModal && op) {
      op.hidden = false;
      op.addEventListener('click', function () { dl.showModal(); dl.firstElementChild.scrollTop = 0; d.documentElement.classList.add('stmt-lock'); });
      dl.addEventListener('click', function (e) { if (e.target === dl || e.target.closest('[data-stmt-close]')) dl.close(); });
      dl.addEventListener('close', function () { d.documentElement.classList.remove('stmt-lock'); op.focus({ preventScroll: true }); });
    }
  }

  var ga = d.querySelector('[data-gates]');
  if (ga) {
    var list = ga.querySelector('[data-ga-list]'), tabs = all(ga, '[data-ga-tab]'), panels = all(ga, '[data-ga-panel]'), mq = window.matchMedia('(max-width:900px)');
    var orient = function () { list.setAttribute('aria-orientation', mq.matches ? 'horizontal' : 'vertical'); };
    var pick = function (n, focus) {
      n = (n + tabs.length) % tabs.length;
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; });
      panels.forEach(function (p, i) { if (i === n) p.removeAttribute('data-off'); else p.setAttribute('data-off', ''); });
      if (list.scrollWidth > list.clientWidth) {
        var a = tabs[n].getBoundingClientRect(), u = list.getBoundingClientRect();
        list.scrollLeft += (a.left + a.width / 2) - (u.left + u.width / 2);
      }
      if (focus) tabs[n].focus({ preventScroll: true });
    };
    list.setAttribute('role', 'tablist'); orient();
    if (mq.addEventListener) mq.addEventListener('change', orient);
    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab');
      panels[i].setAttribute('role', 'tabpanel'); panels[i].setAttribute('aria-labelledby', t.id); panels[i].tabIndex = 0;
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        var rtl = d.documentElement.dir === 'rtl', k = e.key, n;
        if (k === 'ArrowDown' || k === (rtl ? 'ArrowLeft' : 'ArrowRight')) n = i + 1;
        else if (k === 'ArrowUp' || k === (rtl ? 'ArrowRight' : 'ArrowLeft')) n = i - 1;
        else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1; else return;
        e.preventDefault(); pick(n, true);
      });
    });
    pick(0);
  }
})();

/* ---------- Site search: Ctrl/Cmd + K, or the magnifier. The index loads the first time it opens ---------- */
(function () {
  'use strict';
  var d = document, me = d.currentScript, opens = [].slice.call(d.querySelectorAll('[data-qs-open]'));
  if (!opens.length || !me || !window.fetch || !window.HTMLDialogElement) return;
  var ROOT = new URL('../../', me.src).href, lang = d.documentElement.lang.indexOf('en') === 0 ? 'en' : d.documentElement.lang;
  var dl, input, list, live, data = null, items = [], cur = -1, from = null, loading = null;
  var TOP = ['gc3/', 'gc3/rate-card/', 'gc3/pilot/', 'company/about/', 'contact/'];
  function mk(tag, cls, txt) { var n = d.createElement(tag); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; }
  function fold(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function build() {
    dl = mk('dialog', 'qs'); dl.setAttribute('aria-label', QC_T('Search the site'));
    var top = mk('div', 'qs-top'), x = mk('button', 'qs-x', '\u00d7'), foot = mk('div', 'qs-foot');
    top.appendChild(opens[0].querySelector('svg').cloneNode(true));
    input = mk('input'); input.type = 'search'; input.placeholder = QC_T('Search pages, services and prices'); input.autocomplete = 'off'; input.spellcheck = false; input.enterKeyHint = 'go';
    [['role', 'combobox'], ['aria-expanded', 'true'], ['aria-controls', 'qs-list'], ['aria-autocomplete', 'list'], ['aria-label', QC_T('Search the site')]].forEach(function (a) { input.setAttribute(a[0], a[1]); });
    x.type = 'button'; x.setAttribute('aria-label', QC_T('Close search'));
    list = mk('div', 'qs-list'); list.id = 'qs-list'; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', QC_T('Results'));
    live = mk('p', 'sr-only'); live.setAttribute('role', 'status');
    [['\u2191\u2193', 'Move'], ['Enter', 'Open'], ['Esc', 'Close']].forEach(function (k) { var s = mk('span'); s.appendChild(mk('kbd', '', k[0])); s.appendChild(d.createTextNode(QC_T(k[1]))); foot.appendChild(s); });
    foot.setAttribute('aria-hidden', 'true');
    top.appendChild(input); top.appendChild(x); [top, list, foot, live].forEach(function (n) { dl.appendChild(n); }); d.body.appendChild(dl);
    x.addEventListener('click', function () { dl.close(); });
    dl.addEventListener('click', function (e) { if (e.target === dl) dl.close(); });
    dl.addEventListener('close', function () { d.documentElement.classList.remove('stmt-lock'); if (from && from.isConnected) from.focus({ preventScroll: true }); });
    input.addEventListener('input', draw);
    input.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(cur + 1, true); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(cur - 1, true); }
      else if (e.key === 'Enter' && items[cur]) { e.preventDefault(); items[cur].click(); }
    });
  }
  function mark(n, scroll) {
    if (!items.length) { cur = -1; input.removeAttribute('aria-activedescendant'); return; }
    cur = (n + items.length) % items.length;
    items.forEach(function (o, i) { o.setAttribute('aria-selected', String(i === cur)); });
    input.setAttribute('aria-activedescendant', items[cur].id);
    if (scroll) items[cur].scrollIntoView({ block: 'nearest' });
  }
  function label(text, words) {
    var b = mk('b'), f = fold(text), hit = null;
    words.forEach(function (w) { var i = f.indexOf(w); if (i > -1 && (!hit || i < hit[0])) hit = [i, w.length]; });
    if (!hit || f.length !== text.length) { b.textContent = text; return b; }
    b.appendChild(d.createTextNode(text.slice(0, hit[0]))); b.appendChild(mk('mark', '', text.slice(hit[0], hit[0] + hit[1]))); b.appendChild(d.createTextNode(text.slice(hit[0] + hit[1])));
    return b;
  }
  function row(href, title, desc, side, words) {
    var a = mk('a', 'qs-i'), n = items.length;
    a.href = ROOT + href; a.id = 'qs-' + n; a.tabIndex = -1; a.setAttribute('role', 'option'); a.appendChild(label(title, words));
    if (desc) a.appendChild(mk('span', '', desc)); if (side) a.appendChild(mk('i', '', side));
    a.addEventListener('pointermove', function () { if (cur !== n) mark(n); });
    items.push(a); list.appendChild(a);
  }
  function group(t) { var g = mk('div', 'qs-g', QC_T(t)); g.setAttribute('role', 'presentation'); list.appendChild(g); }
  function score(words, title, more) {
    var t = fold(title), m = fold(more), s = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], a = t.indexOf(w), b = m.indexOf(w);
      if (a === 0) s += 12; else if (a > 0) s += /[\s(-]/.test(t[a - 1]) ? 8 : 4; else if (b > -1) s += b === 0 || /\s/.test(m[b - 1]) ? 3 : 1; else return 0;
    }
    return s;
  }
  function draw() {
    if (!data) return;
    var words = fold(input.value).split(/\s+/).filter(Boolean); items = []; list.textContent = '';
    if (!words.length) {
      group('Popular');
      TOP.forEach(function (p) { var r = data.pages.filter(function (x) { return x[0] === (lang === 'en' ? '' : lang + '/') + p; })[0]; if (r) row(r[0], r[1], r[2], '', words); });
      live.textContent = '';
    } else {
      var pages = data.pages.map(function (r) { return [score(words, r[1], r[4] + ' ' + r[2]) + (r[4] && score(words, r[4], '') ? 9 : 0), r]; }).filter(function (r) { return r[0]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 7);
      var reqs = data.requests.map(function (r) { return [score(words, r[0], r[5] || ''), r]; }).filter(function (r) { return r[0]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 5);
      var first = reqs.length && (!pages.length || reqs[0][0] > pages[0][0]);
      var P = function () { if (!pages.length) return; group('Pages'); pages.forEach(function (r) { row(r[1][0], r[1][1], r[1][2], '', words); }); };
      var R = function () { if (!reqs.length) return; group('Work you can request'); reqs.forEach(function (r) { row(data.card, r[1][0], '', QC_T('{n} credits').replace('{n}', r[1][1]), words); }); };
      if (first) { R(); P(); } else { P(); R(); }
      live.textContent = items.length ? QC_T('{n} results').replace('{n}', items.length) : QC_T('No results');
      if (!items.length) {
        var no = mk('p', 'qs-none', QC_T('Nothing matches that yet. Try "website", "price" or "video", or ') ), a = mk('a', '', QC_T('ask us directly')); a.href = ROOT + (lang === 'en' ? '' : lang + '/') + 'contact/';
        no.appendChild(a); no.appendChild(d.createTextNode('.')); list.appendChild(no);
      }
    }
    list.scrollTop = 0; mark(0);
  }
  function load() {
    return loading || (loading = fetch(ROOT + 'search/' + lang + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { data = j; }).catch(function () { loading = null; }));
  }
  function open(el) {
    if (d.querySelector('dialog[open]')) return;
    if (!dl) build();
    from = el || d.activeElement; input.value = ''; dl.showModal(); d.documentElement.classList.add('stmt-lock'); input.focus();
    load().then(function () { if (data) draw(); else { list.textContent = ''; list.appendChild(mk('p', 'qs-none', QC_T('Search could not load. Check your connection and try again.'))); } });
  }
  opens.forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { open(b); }); b.addEventListener('pointerenter', load, { once: true }); });
  if (/Mac|iP/.test(navigator.platform)) opens.forEach(function (b) { var k = b.querySelector('kbd'); if (k) k.textContent = '\u2318 K'; });
  d.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); if (dl && dl.open) dl.close(); else open(); } });
})();

/* ---------- Your list: work the visitor picks on any page. Kept for this browser tab only (sessionStorage), sent only by the visitor ---------- */
var QC_LIST = (function () {
  'use strict';
  var d = document, KEY = 'qc-list', me = d.currentScript, subs = [], cat = null, busy = null, ids = [];
  if (!me || !window.fetch) return null;
  var ROOT = new URL('../../', me.src).href, en = d.documentElement.lang.indexOf('en') === 0, lang = en ? 'en' : d.documentElement.lang;
  try { ids = (JSON.parse(sessionStorage.getItem(KEY)) || []).filter(function (n) { return typeof n === 'number'; }); } catch (e) {}
  function tell(why) { subs.forEach(function (f) { f(why); }); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) {} if (cat) tell('change'); else load(); }
  function load() { return busy || (busy = fetch(ROOT + 'search/' + lang + '.json').then(function (r) { return r.json(); }).then(function (j) { cat = j.requests; ids = ids.filter(function (i) { return cat[i]; }); tell('load'); }).catch(function () { busy = null; })); }
  var L = {
    ROOT: ROOT, home: ROOT + (en ? '' : lang + '/'), load: load,
    has: function (i) { return ids.indexOf(i) > -1; },
    toggle: function (i) { var k = ids.indexOf(i); if (k > -1) ids.splice(k, 1); else ids.push(i); save(); },
    add: function (a) { a.forEach(function (i) { if (ids.indexOf(i) < 0) ids.push(i); }); save(); },
    clear: function () { ids = []; save(); },
    on: function (f) { subs.push(f); if (cat) f('load'); },
    items: function () { return !cat ? [] : ids.map(function (i) { var r = cat[i]; return { id: i, name: r[0], cr: r[1], pod: r[3], podname: r[4] }; }); },
    text: function (s, v) { s = QC_T(s); Object.keys(v || {}).forEach(function (k) { s = s.replace('{' + k + '}', v[k]); }); return s; },
    sum: function () {
      var it = L.items(), pods = [], total = 0; it.forEach(function (x) { if (pods.indexOf(x.podname) < 0) pods.push(x.podname); total += x.cr; });
      var n = pods.length, cap = 120 * n;
      return { items: it, n: n, total: total, cap: cap,
        title: !n ? QC_T('Your list') : n === 1 ? L.text('{a} pod', { a: pods[0] }) : pods.join(' + '),
        sub: !n ? QC_T('Pick a request to start printing.') : n === 1 ? QC_T('One pod, three people, 120 credits a month') : L.text('{n} pods, {p} people, {c} credits a month', { n: n, p: n * 3, c: cap }),
        fit: !n ? '' : total <= cap ? L.text('Within one month of credits, with {n} left.', { n: cap - total }) : L.text('About {n} months of credits at this size.', { n: Math.ceil(total / cap) }) };
    }
  };
  if (ids.length || d.querySelector('[data-yl],[data-yl-all],[data-pk]')) load();
  return L;
})();

/* ---------- Home: pick the work. Requests are capsules in a box (two joined points each); the list prints beside them ---------- */
(function () {
  'use strict';
  var g = document.querySelector('[data-pk]'); if (!g) return;
  var $ = function (q) { return g.querySelector(q); }, tags = [].slice.call(g.querySelectorAll('.pk-tag'));
  var box = $('[data-pk-box]'), paper = $('[data-pk-paper]'), lines = $('[data-pk-lines]'), sum = $('[data-pk-sum]'), act = $('[data-pk-act]'), go = $('[data-pk-go]'), shake = $('[data-pk-shake]');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), feed = null, talk = 0;
  if (!QC_LIST) return;
  function print() {
    var h = paper.offsetHeight, s = QC_LIST.sum(), n = s.n;
    tags.forEach(function (t) { t.setAttribute('aria-pressed', String(QC_LIST.has(+t.dataset.id))); });
    lines.textContent = '';
    s.items.forEach(function (x) { var li = document.createElement('li'), i = document.createElement('i'), sp = document.createElement('span'), b = document.createElement('b'); li.dataset.pod = x.pod; sp.textContent = x.name; b.textContent = x.cr; [i, sp, b].forEach(function (k) { li.appendChild(k); }); lines.appendChild(li); });
    $('[data-pk-pods]').textContent = s.title; $('[data-pk-sub]').textContent = s.sub; sum.hidden = act.hidden = !n;
    QC_ROLL($('[data-pk-total]'), String(s.total));
    $('[data-pk-fill]').style.setProperty('--v', n ? Math.min(1, s.total / s.cap).toFixed(3) : 0); $('[data-pk-fit]').textContent = s.fit;
    lines.scrollTop = lines.scrollHeight;
    var grew = paper.offsetHeight - h;
    if (feed) feed.cancel();
    if (!calm.matches && paper.animate && grew > 0) feed = paper.animate([{ transform: 'translateY(' + -grew + 'px)' }, { transform: 'none' }], { duration: Math.min(620, 260 + grew * 2), easing: 'steps(' + Math.max(5, Math.round(grew / 7)) + ',end)' });
    clearTimeout(talk); talk = setTimeout(function () { $('[data-pk-say]').textContent = n ? s.title + '. ' + QC_LIST.text('{n} credits', { n: s.total }) + '. ' + s.fit : ''; }, 500);
  }
  go.href = go.href.split(/[?#]/)[0] + '#contact';
  tags.forEach(function (t) { t.addEventListener('click', function () { if (t.thrown) { t.thrown = false; return; } QC_LIST.toggle(+t.dataset.id); }); });
  $('[data-pk-clear]').addEventListener('click', function () { QC_LIST.clear(); tags[0].focus({ preventScroll: true }); });
  QC_LIST.on(print);

  if (calm.matches || !('IntersectionObserver' in window) || !window.PointerEvent) return;
  var B = [], W = 0, H = 0, raf = 0, still = 0, vis = false, held = null, seen = 0;
  function put(p) {
    var x = (p.a.x + p.b.x) / 2 - p.w / 2, y = (p.a.y + p.b.y) / 2 - p.r;
    p.li.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) rotate(' + Math.atan2(p.b.y - p.a.y, p.b.x - p.a.x).toFixed(4) + 'rad)';
  }
  function point(x, y) { return { x: x, y: y, px: x, py: y }; }
  function setup(drop) {
    box.classList.remove('live'); tags.forEach(function (t) { t.parentNode.style.transform = ''; });
    var size = tags.map(function (t) { return [t.offsetWidth, t.offsetHeight]; });
    box.classList.add('live'); W = box.clientWidth;
    /* tall enough for the whole pile, whatever the width */
    H = Math.round(Math.max(W < 560 ? 480 : 470, size.reduce(function (a, s) { return a + (s[0] + 8) * (s[1] + 8); }, 0) * 1.32 / W + 50)); box.style.height = H + 'px'; H = box.clientHeight;
    B = tags.map(function (t, i) {
      var w = Math.min(size[i][0], W - 4), r = size[i][1] / 2, L = w - 2 * r, x = r + Math.random() * Math.max(1, W - w), y = drop ? -50 - i * 58 : H - r - (i % 6) * 62, a = (Math.random() - 0.5) * 0.9;
      return { li: t.parentNode, t: t, w: w, r: r, L: L, a: point(x, y), b: point(x + L * Math.cos(a), y + L * Math.sin(a)) };
    });
    wake();
  }
  /* move the point at s (0 = a, 1 = b) by x, y */
  function nudge(p, s, x, y) { var u = 1 - s, k = 1 / (u * u + s * s); p.a.x += x * u * k; p.a.y += y * u * k; p.b.x += x * s * k; p.b.y += y * s * k; }
  function clamp(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }
  function meet(p, q) {
    var R = p.r + q.r, reach = (p.L + q.L) / 2 + R;
    var mx = (p.a.x + p.b.x - q.a.x - q.b.x) / 2, my = (p.a.y + p.b.y - q.a.y - q.b.y) / 2; if (mx * mx + my * my > reach * reach) return;
    var ux = p.b.x - p.a.x, uy = p.b.y - p.a.y, vx = q.b.x - q.a.x, vy = q.b.y - q.a.y, wx = p.a.x - q.a.x, wy = p.a.y - q.a.y;
    var A = ux * ux + uy * uy || 1, D = ux * vx + uy * vy, C = vx * vx + vy * vy || 1, E = ux * wx + uy * wy, F = vx * wx + vy * wy, K = A * C - D * D;
    var s = K > A * C * 1e-4 ? clamp((D * F - C * E) / K) : 0.5, t = clamp((D * s + F) / C); s = clamp((D * t - E) / A); t = clamp((D * s + F) / C);
    var x = wx + ux * s - vx * t, y = wy + uy * s - vy * t, l = Math.sqrt(x * x + y * y); if (l >= R) return; if (l < 0.01) { x = 0; y = -1; l = 1; }
    var k = (R - l) * 0.46 / l; nudge(p, s, x * k, y * k); nudge(q, t, -x * k, -y * k);
  }
  function tick(now) {
    raf = 0; if (!vis) return;
    var steps = Math.min(3, Math.max(1, Math.round((now - (seen || now - 16)) / 16.7))), most = 0; seen = now;
    while (steps--) {
      B.forEach(function (p) { [p.a, p.b].forEach(function (e) {
        var x = Math.max(-26, Math.min(26, (e.x - e.px) * 0.985)), y = Math.max(-26, Math.min(26, (e.y - e.py) * 0.985)); e.px = e.x; e.py = e.y; e.x += x; e.y += y + 0.5;
      }); });
      for (var n = 0; n < 7; n++) {
        if (held) nudge(held.p, held.s, (held.x - (held.p.a.x + (held.p.b.x - held.p.a.x) * held.s)) * 0.3, (held.y - (held.p.a.y + (held.p.b.y - held.p.a.y) * held.s)) * 0.3);
        for (var i = 0; i < B.length; i++) for (var j = i + 1; j < B.length; j++) meet(B[i], B[j]);
        B.forEach(function (p) {
          var x = p.b.x - p.a.x, y = p.b.y - p.a.y, l = Math.sqrt(x * x + y * y) || 1, k = (l - p.L) / l / 2; p.a.x += x * k; p.a.y += y * k; p.b.x -= x * k; p.b.y -= y * k;
          [p.a, p.b].forEach(function (e) {
            if (e.x < p.r) e.x = p.r; else if (e.x > W - p.r) e.x = W - p.r;
            if (e.y > H - p.r) { e.y = H - p.r; e.px += (e.x - e.px) * 0.09; }
          });
          /* labels stay readable: a capsule never tilts far */
          if (p.b.x - p.a.x < p.L * 0.8) { var m = (p.L * 0.8 - (p.b.x - p.a.x)) / 2; p.a.x -= m; p.b.x += m; }
        });
      }
      B.forEach(function (p) { most = Math.max(most, Math.abs(p.a.x - p.a.px) + Math.abs(p.a.y - p.a.py), Math.abs(p.b.x - p.b.px) + Math.abs(p.b.y - p.b.py)); });
    }
    B.forEach(put);
    still = most < 0.55 && !held ? still + 1 : 0;
    if (still < 40) raf = requestAnimationFrame(tick);
  }
  function wake() { still = 0; if (!raf && vis) { seen = 0; raf = requestAnimationFrame(tick); } }
  box.addEventListener('pointerdown', function (e) {
    var t = e.target.closest('.pk-tag'), p = t && B[tags.indexOf(t)]; if (!p || e.button) return;
    var r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, dx = p.b.x - p.a.x, dy = p.b.y - p.a.y;
    t.thrown = false; held = { p: p, id: e.pointerId, s: clamp(((x - p.a.x) * dx + (y - p.a.y) * dy) / (dx * dx + dy * dy || 1)), x: x, y: y, x0: x, y0: y, far: false };
  });
  window.addEventListener('pointermove', function (e) {
    if (!held || e.pointerId !== held.id) return;
    var r = box.getBoundingClientRect(); held.x = Math.max(0, Math.min(W, e.clientX - r.left)); held.y = Math.max(-30, Math.min(H, e.clientY - r.top));
    if (Math.abs(held.x - held.x0) + Math.abs(held.y - held.y0) > 7) held.far = held.p.t.thrown = true;
    wake();
  });
  function drop(e) { if (held && e.pointerId === held.id) { var t = held.p.t; held = null; wake(); setTimeout(function () { t.thrown = false; }, 60); } }
  window.addEventListener('pointerup', drop); window.addEventListener('pointercancel', drop);
  shake.hidden = false;
  shake.addEventListener('click', function () { B.forEach(function (p) { [p.a, p.b].forEach(function (e) { e.px = e.x - (Math.random() - 0.5) * 30; e.py = e.y + 9 + Math.random() * 13; }); }); wake(); });
  box.addEventListener('focusin', function () { box.scrollTop = box.scrollLeft = 0; });
  var timer; window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(function () { if (B.length && box.clientWidth !== W) setup(false); }, 200); });
  new IntersectionObserver(function (en) { vis = en[en.length - 1].isIntersecting; if (!vis) return; if (!B.length) (document.fonts && document.fonts.ready || Promise.resolve()).then(function () { setup(true); }); else wake(); }, { threshold: 0.15 }).observe(box);
})();

/* ---------- GC3: a brief becomes a page. Native scrolling only; the stage follows the scroll position ---------- */
(function () {
  'use strict';
  var f = document.querySelector('[data-film]'); if (!f || !window.matchMedia) return;
  var ok = window.matchMedia('(min-height:640px) and (prefers-reduced-motion:no-preference)'), steps = [].slice.call(f.querySelectorAll('[data-fm-step]')), line = f.querySelector('[data-fm-line]'), pin = f.querySelector('.fm-pin');
  var raf = 0, at = -1, N = steps.length;
  function span() { return f.offsetHeight - pin.offsetHeight; }
  function top() { return f.getBoundingClientRect().top - parseFloat(getComputedStyle(pin).top); }
  function draw() {
    raf = 0; if (!f.classList.contains('live')) return;
    var p = Math.min(1, Math.max(0, -top() / (span() || 1))), n = Math.min(N - 1, Math.floor(p * N));
    line.style.setProperty('--p', p.toFixed(4));
    if (n === at) return; at = n; f.setAttribute('data-at', n);
    steps.forEach(function (s, i) { s.classList.toggle('on', i === n); var b = s.querySelector('button'); if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }
  function ask() { if (!raf) raf = requestAnimationFrame(draw); }
  function mode() { f.classList.toggle('live', ok.matches); at = -1; if (ok.matches) draw(); else f.removeAttribute('data-at'); }
  steps.forEach(function (s, i) { s.querySelector('button').addEventListener('click', function () {
    if (f.classList.contains('live')) window.scrollTo({ top: window.scrollY + top() + span() * (i + 0.5) / N, behavior: 'smooth' });
  }); });
  if (ok.addEventListener) ok.addEventListener('change', mode);
  window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
  mode();
})();

/* ---------- GC3: the dial. The chosen pod turns to the top, the shortest way round ---------- */
(function () {
  'use strict';
  var r = document.querySelector('[data-dial]'); if (!r) return;
  var ns = [].slice.call(r.querySelectorAll('.dl-n')), rot = 0;
  ns.forEach(function (n, i) { n.addEventListener('click', function () {
    var to = -72 * i; rot += ((to - rot) % 360 + 540) % 360 - 180; r.style.setProperty('--rot', rot + 'deg'); r.setAttribute('data-pod', n.dataset.pod);
    ns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === n)); });
    r.querySelector('[data-dl-name]').textContent = QC_T('{a} pod').replace('{a}', n.dataset.name); r.querySelector('[data-dl-short]').textContent = n.dataset.short;
    var a = r.querySelector('[data-dl-link]'); a.href = a.href.replace(/[^/]+\/$/, n.dataset.pod + '/');
  }); });
})();

/* ---------- A soft light that follows the pointer across dark cards ---------- */
(function () {
  'use strict';
  if (!window.matchMedia || !window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
  var SEL = '.s-void .pod,.stk-c,.s-void .layer,.s-void .kcard,.kcard,.s-void .podgroup,.s-void .icard,.sb,.s-void .role,.s-void .val,.mo-cal,.ga,.pi,.s-void .mb,.s-void .cmp,.calc,.pk-box', cur = null, raf = 0, ev;
  function light(c) { var l = c.lastElementChild; if (l && l.classList.contains('lite')) return l; if (getComputedStyle(c).position === 'static') c.style.position = 'relative'; l = document.createElement(c.tagName === 'UL' ? 'li' : 'i'); l.className = 'lite'; l.setAttribute('aria-hidden', 'true'); c.appendChild(l); return l; }
  document.addEventListener('pointermove', function (e) { ev = e; if (!raf) raf = requestAnimationFrame(function () {
    raf = 0; var c = ev.target.closest && ev.target.closest(SEL);
    if (cur && cur !== c) light(cur).classList.remove('on'); cur = c; if (!c) return;
    var l = light(c), b = c.getBoundingClientRect(); l.style.setProperty('--mx', ev.clientX - b.left + 'px'); l.style.setProperty('--my', ev.clientY - b.top + 'px'); l.classList.add('on');
  }); }, { passive: true });
})();

/* ---------- Your list: add buttons, the bar at the bottom, the list itself, and the contact form ---------- */
(function () {
  'use strict';
  var L = QC_LIST, d = document; if (!L || !window.HTMLDialogElement) return;
  var adds = [].slice.call(d.querySelectorAll('[data-yl]')), alls = [].slice.call(d.querySelectorAll('[data-yl-all]')), dock, dlg, ui = {}, hide = {}, from = null, count = -1;
  function mk(t, c, x) { var n = d.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; if (t === 'button') n.type = 'button'; return n; }
  function nums(b) { return b.getAttribute('data-yl-all').split(',').map(Number); }
  adds.forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { L.toggle(+b.dataset.yl); }); });
  alls.forEach(function (b) { b.hidden = false; b.dataset.t = b.textContent; b.addEventListener('click', function () { L.add(nums(b)); }); });
  function build() {
    dock = mk('div', 'yl-dock'); dock.setAttribute('data-off', ''); ui.open = mk('button'); ui.say = mk('span'); ui.open.appendChild(ui.say); ui.open.appendChild(mk('span', 'go', QC_T('See your list'))); ui.open.setAttribute('aria-haspopup', 'dialog'); dock.appendChild(ui.open); d.body.appendChild(dock);
    ui.live = mk('p', 'sr-only'); ui.live.setAttribute('role', 'status'); d.body.appendChild(ui.live);
    dlg = mk('dialog', 'yl-dlg'); var pa = mk('div', 'pk-paper'), ph = mk('div', 'pk-ph'), x = mk('button', 'yl-x', '\u00d7'), sm = mk('div', 'pk-sum'), p = mk('p'), g = mk('div', 'pk-gauge'), ft = mk('div', 'yl-foot'), clr = mk('button', 'pk-clear', QC_T('Start again'));
    x.setAttribute('aria-label', QC_T('Close your list')); ui.title = mk('b'); ui.title.id = 'yl-h'; dlg.setAttribute('aria-labelledby', 'yl-h'); ui.sub = mk('span'); ph.appendChild(ui.title); ph.appendChild(ui.sub);
    ui.lines = mk('ul', 'pk-lines yl-lines'); ui.total = mk('b'); p.appendChild(mk('span', '', QC_T('Total'))); p.appendChild(ui.total); ui.fill = mk('i'); g.appendChild(ui.fill); g.setAttribute('aria-hidden', 'true'); ui.fit = mk('p', 'pk-fit');
    ui.go = mk('a', 'btn btn-gold', QC_T('Send this list')); ui.go.href = L.home + 'contact/#contact'; ft.appendChild(ui.go); ft.appendChild(clr);
    [p, g, ui.fit].forEach(function (n) { sm.appendChild(n); }); [ph, ui.lines, sm, ft, x].forEach(function (n) { pa.appendChild(n); }); dlg.appendChild(pa); d.body.appendChild(dlg);
    ui.open.addEventListener('click', function () { open(ui.open); }); x.addEventListener('click', function () { dlg.close(); });
    clr.addEventListener('click', function () { L.clear(); dlg.close(); }); ui.go.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { d.documentElement.classList.remove('stmt-lock'); show(); if (from && from.isConnected && !dock.hasAttribute('data-off')) from.focus({ preventScroll: true }); });
  }
  function open(el) { from = el; dlg.showModal(); d.documentElement.classList.add('stmt-lock'); }
  function show() { if (!dock) return; var off = !count || hide.pick || hide.form || !!d.querySelector('#cookie:not([hidden])'); if (off) dock.setAttribute('data-off', ''); else dock.removeAttribute('data-off'); }
  function draw(why) {
    var s = L.sum(), n = s.items.length;
    adds.forEach(function (b) { var on = L.has(+b.dataset.yl), t = b.querySelector('span'); b.setAttribute('aria-pressed', String(on)); t.textContent = QC_T(t.getAttribute(on ? 'data-on' : 'data-off')); });
    alls.forEach(function (b) { var all = nums(b).every(L.has); b.toggleAttribute('data-all', all); b.textContent = all ? QC_T('All on your list') : b.dataset.t; });
    if (!dock) { if (!n) { count = 0; return; } build(); }
    var more = n > count && count > -1; count = n;
    ui.say.textContent = ''; ui.say.appendChild(mk('b', '', n)); ui.say.appendChild(d.createTextNode(' ' + QC_T(n === 1 ? 'request' : 'requests') + ', ')); ui.say.appendChild(mk('b', '', s.total)); ui.say.appendChild(d.createTextNode(' ' + QC_T('credits')));
    ui.title.textContent = s.title; ui.sub.textContent = s.sub; ui.total.textContent = L.text('{n} credits', { n: s.total }); ui.fit.textContent = s.fit; ui.fill.style.setProperty('--v', n ? Math.min(1, s.total / s.cap).toFixed(3) : 0);
    ui.lines.textContent = '';
    s.items.forEach(function (x) { var li = mk('li'), r = mk('button', 'yl-rm', '\u00d7'); li.dataset.pod = x.pod; r.setAttribute('aria-label', L.text('Remove {a}', { a: x.name })); r.addEventListener('click', function () { L.toggle(x.id); var q = ui.lines.querySelector('button'); if (q) q.focus(); else dlg.close(); }); [mk('i'), mk('span', '', x.name), mk('b', '', x.cr), r].forEach(function (k) { li.appendChild(k); }); ui.lines.appendChild(li); });
    if (why === 'change') { ui.live.textContent = L.text('Your list has {n} requests, {c} credits.', { n: n, c: s.total }); if (more) { dock.classList.remove('bump'); void dock.offsetWidth; dock.classList.add('bump'); } }
    show();
  }
  /* contact form: bring the list along, and keep whatever the visitor typed */
  var msg = d.getElementById('f-msg'), sel = d.getElementById('f-int'), form = msg && msg.closest('form'), wrote = '', note;
  function fill() {
    if (!form) return; var s = L.sum(), n = s.items.length;
    if (!n) { if (note) note.hidden = true; if (wrote && msg.value === wrote) { msg.value = ''; } wrote = ''; return; }
    if (!note) { note = mk('div', 'yl-on'); note.appendChild(mk('span')); var b = mk('button', '', QC_T('Change your list')); b.addEventListener('click', function () { open(b); }); note.appendChild(b); var at = form.querySelector('.field'), row = at.parentNode; (row === form ? form : row.parentNode).insertBefore(note, row === form ? at : row); }
    note.hidden = false; note.firstChild.textContent = L.text('Your list is in the message: {n} requests, {c} credits.', { n: n, c: s.total });
    var txt = QC_T('I would like help with:') + '\n' + s.items.map(function (x) { return '- ' + x.name; }).join('\n') + '\n' + s.title + ', ' + L.text('{n} credits', { n: s.total }) + '\n';
    if (!msg.value || msg.value === wrote) { msg.value = txt; msg.rows = Math.min(12, txt.split('\n').length + 1); wrote = txt; }
    if (sel && !sel.value) { var v = ['', 'Starter package', 'Growth package', 'Premium package'][s.n]; if (v) sel.value = v; }
  }
  L.on(function (w) { draw(w); fill(); });
  if ('IntersectionObserver' in window) {
    [['pick', d.querySelector('[data-pk]')], ['form', form]].forEach(function (k) { if (k[1]) new IntersectionObserver(function (en) { hide[k[0]] = en[en.length - 1].isIntersecting; show(); }, { threshold: 0.12 }).observe(k[1]); });
  }
  var ck = d.getElementById('cookie'); if (ck && window.MutationObserver) new MutationObserver(show).observe(ck, { attributes: true, attributeFilter: ['hidden'] });
})();

/* ---------- Rate card: find a request. Statistics: numbers roll in once. Newsroom: copy the description ---------- */
(function () {
  'use strict';
  var d = document, rc = d.querySelector('[data-rc]');
  if (rc) {
    var bar = rc.querySelector('[data-rc-bar]'), q = bar.querySelector('input'), rows = [].slice.call(rc.querySelectorAll('[data-rc-row]')), gs = [].slice.call(rc.querySelectorAll('[data-rc-g]')), none = rc.querySelector('[data-rc-none]'), say = rc.querySelector('[data-rc-say]');
    var fold = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    bar.hidden = false; say.textContent = QC_T('{n} requests').replace('{n}', rows.length);
    q.addEventListener('input', function () {
      var w = fold(q.value).split(/\s+/).filter(Boolean), n = 0;
      gs.forEach(function (g) { var h = fold(g.querySelector('h2').textContent), k = 0; [].slice.call(g.querySelectorAll('[data-rc-row]')).forEach(function (r) { var t = h + ' ' + fold(r.textContent) + ' ' + r.getAttribute('data-w'), ok = w.every(function (x) { return t.indexOf(x) > -1; }); r.hidden = !ok; if (ok) k++; }); g.hidden = !k; n += k; });
      none.hidden = n > 0; say.textContent = QC_T(n === 1 ? '1 request' : '{n} requests').replace('{n}', n);
    });
  }
  [].slice.call(d.querySelectorAll('[data-copy]')).forEach(function (b) {
    if (!navigator.clipboard) return; b.hidden = false; var t = b.textContent;
    b.addEventListener('click', function () { navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () { b.textContent = QC_T('Copied'); setTimeout(function () { b.textContent = t; }, 2000); }); });
  });
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [].slice.call(d.querySelectorAll('.stat .v')).forEach(function (v) {
    var n = v.firstChild, t = n && n.nodeType === 3 ? n.data.trim() : ''; if (!/^\$?[\d,]+$/.test(t)) return;
    var s = d.createElement('span'); v.replaceChild(s, n); QC_ROLL(s, t.replace(/\d/g, '0')); s.querySelector('.sr-only').textContent = t;
    var io = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { io.disconnect(); setTimeout(function () { QC_ROLL(s, t); }, 180); } }, { threshold: 0.6 }); io.observe(v);
  });
})();

/* ---------- Motion across the site. Everything here is extra: pages read the same without it, and reduced motion turns it off ---------- */
(function () {
  'use strict';
  var d = document, all = function (q, r) { return [].slice.call((r || d).querySelectorAll(q)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches, IO = 'IntersectionObserver' in window;

  /* titles on inner pages rise word by word */
  if (!calm) all('.p-hero h1,.mhead h1,.mhero h1,.chero h1,.ihero h1,.rhero h1,.ahead h1').forEach(function (h) {
    if (all('*', h).some(function (n) { return n.tagName !== 'BR'; }) || /[\u0600-\u06ff\u0900-\u097f\u3040-\u9fff]/.test(h.textContent)) return;
    var n = 0; h.classList.add('wdh');
    [].slice.call(h.childNodes).forEach(function (t) {
      if (t.nodeType !== 3) return; var f = d.createDocumentFragment();
      t.data.split(/(\s+)/).forEach(function (w) { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(d.createTextNode(' ')); return; } var o = d.createElement('span'), i = d.createElement('span'); o.className = 'wd'; i.textContent = w; i.style.setProperty('--w', n++); o.appendChild(i); f.appendChild(o); });
      h.replaceChild(f, t);
    });
  });

  /* one request on the pod board */
  all('[data-lb]').forEach(function (b) {
    if (calm || !IO) return;
    var st = all('[data-lb-step]', b), say = b.querySelector('[data-lb-say]'), cr = b.querySelector('[data-lb-cr]'), bar = b.querySelector('[data-lb-bar]'), again = b.querySelector('[data-lb-again]'), t = 0;
    function credits(n) { QC_ROLL(cr, String(n)); bar.style.setProperty('--v', n / 120); }
    function at(n) {
      st.forEach(function (li, i) { var k = i < n ? 'done' : i === n ? 'now' : 'todo', m = li.querySelector('em'); li.className = k; m.textContent = m.getAttribute(k === 'todo' ? 'data-next' : 'data-' + k); });
      say.textContent = st[Math.min(n, st.length - 1)].getAttribute('data-say'); credits(n < 2 ? 120 : +cr.getAttribute('data-to'));
      again.hidden = n < st.length; if (n < st.length) t = setTimeout(at, n === 1 ? 2300 : 1700, n + 1);
    }
    again.addEventListener('click', function () { clearTimeout(t); at(0); });
    var io = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { io.disconnect(); at(0); } }, { threshold: 0.5 }); io.observe(b);
  });

  /* product cards as a coverflow: arrows, keys, drag or click a side card */
  all('[data-cf]').forEach(function (g) {
    if (calm || !window.PointerEvent) return;
    var cards = all('.pcard', g), n = cards.length, cur = 0, x0 = null, dx = 0, moved = false; if (n < 4) return;
    var box = d.createElement('div'), ctl = d.createElement('div'), prev = d.createElement('button'), next = d.createElement('button'), p = d.createElement('p'), nm = d.createElement('b'), ct = d.createElement('span');
    var ar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    box.className = 'cf'; g.parentNode.insertBefore(box, g); box.appendChild(g); g.classList.remove('pcards'); g.classList.add('cf-stage'); g.style.direction = 'ltr';
    ctl.className = 'cf-ctl'; prev.type = next.type = 'button'; prev.innerHTML = next.innerHTML = ar; prev.setAttribute('aria-label', QC_T('Previous product')); next.setAttribute('aria-label', QC_T('Next product')); p.setAttribute('aria-live', 'polite'); p.appendChild(nm); p.appendChild(ct); [prev, p, next].forEach(function (k) { ctl.appendChild(k); }); box.appendChild(ctl);
    cards.forEach(function (c) { c.classList.remove('rv', 'd-1', 'd-2', 'd-3'); c.draggable = false; });
    function place(s) {
      cards.forEach(function (c, i) {
        var o = ((i - cur) % n + n + Math.floor(n / 2)) % n - Math.floor(n / 2) + (s || 0), a = Math.abs(o), y = c.style;
        y.setProperty('--o', o.toFixed(3)); y.setProperty('--a', Math.min(3, a).toFixed(3)); y.setProperty('--s', Math.max(-1, Math.min(1, o)).toFixed(3)); y.setProperty('--z', Math.round(a * 4));
        c.toggleAttribute('data-far', a > 2.4); c.tabIndex = Math.round(o) === 0 ? 0 : -1; if (Math.round(o) === 0) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true');
      });
      nm.textContent = cards[cur].querySelector('.pc-n').textContent; ct.textContent = (cur + 1) + ' / ' + n;
    }
    function go(k) { cur = (cur + k + n) % n; place(0); }
    prev.addEventListener('click', function () { go(-1); }); next.addEventListener('click', function () { go(1); });
    box.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    g.addEventListener('pointerdown', function (e) { if (e.button) return; x0 = e.clientX; dx = 0; moved = false; });
    window.addEventListener('pointermove', function (e) { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) { moved = true; g.classList.add('drag'); place(dx / 290); } });
    function up() { if (x0 === null) return; x0 = null; g.classList.remove('drag'); if (moved) go(-Math.round(dx / 230) || (Math.abs(dx) > 50 ? (dx < 0 ? 1 : -1) : 0)); }
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    g.addEventListener('click', function (e) { var c = e.target.closest('.pcard'); if (!c) return; if (moved) { e.preventDefault(); moved = false; return; } var i = cards.indexOf(c); if (i !== cur) { e.preventDefault(); cur = i; place(0); } });
    place(0);
  });

  if (calm) return;

  /* the ticker follows the speed of the scroll */
  var tr = d.querySelector('.mq-track');
  if (tr && tr.getAnimations) { var last = window.scrollY, rate = 1, id = 0, ease = function () { var an = tr.getAnimations()[0]; rate += (1 - rate) * 0.06; if (an) an.playbackRate = rate; id = Math.abs(rate - 1) > 0.02 ? requestAnimationFrame(ease) : 0; };
    window.addEventListener('scroll', function () { var v = window.scrollY - last; last = window.scrollY; rate = Math.max(-5, Math.min(6, rate + v * 0.02)); if (!id) id = requestAnimationFrame(ease); }, { passive: true }); }

  if (!fine) return;

  /* gold buttons lean toward the pointer */
  all('main .btn-gold').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.26).toFixed(1) + 'px'; b.style.transition = 'translate .12s linear, transform .25s, box-shadow .25s'; });
    b.addEventListener('pointerleave', function () { b.style.transition = 'translate .55s cubic-bezier(.3,1.7,.5,1), transform .25s, box-shadow .25s'; b.style.translate = '0px 0px'; });
  });

  /* picture cards tilt toward the pointer */
  all('.sb-pic,.tile,.icard,.gcard,.ktile,.podshot').forEach(function (c) {
    c.parentNode.style.perspective = '1100px';
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5, a = Math.sqrt(x * x + y * y); c.style.rotate = (-y).toFixed(3) + ' ' + x.toFixed(3) + ' 0 ' + (a * 9).toFixed(2) + 'deg'; });
    c.addEventListener('pointerleave', function () { if (c.animate) c.animate([{ rotate: c.style.rotate || '0deg' }, { rotate: (c.style.rotate || '0deg').replace(/[\d.]+deg$/, '0deg') }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }); c.style.rotate = ''; });
  });

  /* dotted sections: the dots swell around the pointer and ring out from a click */
  if (IO) all('.dots').forEach(function (s) {
    var cv = d.createElement('canvas'), g = cv.getContext('2d'); if (!g) return;
    cv.className = 'dotf'; cv.setAttribute('aria-hidden', 'true'); s.insertBefore(cv, s.firstChild);
    var G = 21, R = 130, W = 0, H = 0, raf = 0, vis = false, amt = 0, on = false, x = 0, y = 0, px = 0, py = 0, rings = [], ink = s.classList.contains('s-cream') ? '120,84,14' : '242,213,130';
    function size() { var r = s.getBoundingClientRect(), k = Math.min(1.5, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * k); cv.height = Math.round(H * k); g.setTransform(k, 0, 0, k, 0, 0); }
    function draw(now) {
      raf = 0; g.clearRect(0, 0, W, H); amt += ((on ? 1 : 0) - amt) * 0.14; px += (x - px) * 0.22; py += (y - py) * 0.22;
      rings = rings.filter(function (q) { return now - q.t < 900; });
      function dot(cx, cy, f) { if (f < 0.04) return; g.fillStyle = 'rgba(' + ink + ',' + (f * 0.6).toFixed(2) + ')'; g.beginPath(); g.arc(cx, cy, 1 + f * 2.2, 0, 6.283); g.fill(); }
      function patch(cx, cy, rad, fn) { for (var a = Math.max(0, Math.floor((cx - rad) / G)); a * G < Math.min(W, cx + rad); a++) for (var b = Math.max(0, Math.floor((cy - rad) / G)); b * G < Math.min(H, cy + rad); b++) { var qx = a * G + G / 2, qy = b * G + G / 2; dot(qx, qy, fn(Math.sqrt((qx - cx) * (qx - cx) + (qy - cy) * (qy - cy)))); } }
      if (amt > 0.01) patch(px, py, R, function (l) { return l < R ? amt * Math.pow(1 - l / R, 1.5) : 0; });
      rings.forEach(function (q) { var p = (now - q.t) / 900, rr = 30 + p * 300; patch(q.x, q.y, rr + 40, function (l) { return Math.max(0, 1 - Math.abs(l - rr) / 34) * (1 - p) * 0.9; }); });
      if (vis && (on || amt > 0.01 || rings.length)) raf = requestAnimationFrame(draw);
    }
    function wake() { if (!raf && vis) raf = requestAnimationFrame(draw); }
    s.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); if (Math.abs(r.width - W) > 1 || Math.abs(r.height - H) > 1) size(); x = e.clientX - r.left; y = e.clientY - r.top; if (!on && amt < 0.02) { px = x; py = y; } on = true; wake(); }, { passive: true });
    s.addEventListener('pointerleave', function () { on = false; wake(); });
    s.addEventListener('pointerdown', function (e) { var r = s.getBoundingClientRect(); rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }); wake(); }, { passive: true });
    new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis) size(); else { cancelAnimationFrame(raf); raf = 0; cv.width = cv.height = 1; W = H = 0; } }).observe(s);
  });
})();

/* ---------- Sketch to finished page: a slider under a normal range input, so keys and touch work ---------- */
(function () {
  'use strict';
  var d = document, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].slice.call(d.querySelectorAll('[data-cs]')).forEach(function (c) {
    var r = c.querySelector('input'), used = false, raf = 0; r.hidden = false; c.classList.add('live'); r.addEventListener('keydown', function () { c.classList.add('kbd'); }); r.addEventListener('pointerdown', function () { c.classList.remove('kbd'); }); d.addEventListener('keyup', function (e) { if (e.key === 'Tab') c.classList.add('kbd'); });
    function put(v) { c.style.setProperty('--x', v + '%'); }
    function show() { r.setAttribute('aria-valuetext', QC_T('{n}% sketch').replace('{n}', Math.round(r.value))); put(r.value); }
    r.addEventListener('input', function () { used = true; cancelAnimationFrame(raf); show(); }); show();
    if (calm || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (e) {
      if (!e[e.length - 1].isIntersecting) return; io.disconnect(); var t0 = 0;
      raf = requestAnimationFrame(function go(t) { t0 = t0 || t; if (used) return; var k = Math.min(1, (t - t0) / 2600), q = k < 0.5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2, v = q < 0.6 ? 100 - q / 0.6 * 78 : 22 + (q - 0.6) / 0.4 * 28; put(v); if (k < 1) raf = requestAnimationFrame(go); else show(); });
    }, { threshold: 0.45 }); io.observe(c);
  });
})();

/* ---------- Start planner: working days from the day the visitor picks ---------- */
(function () {
  'use strict';
  var d = document, KEY = 'qc-start', lang = d.documentElement.lang || 'en';
  function fmt(x, o) { try { return x.toLocaleDateString(lang, o); } catch (e) { return x.toDateString(); } }
  function iso(x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function parse(s) { var p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s); return p ? new Date(+p[1], p[2] - 1, +p[3]) : null; }
  function work(x) { x = new Date(x); while (x.getDay() % 6 === 0) x.setDate(x.getDate() + 1); return x; }
  function add(x, n) { x = new Date(x); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() % 6) n--; } return x; }
  function note(txt) {
    var m = d.getElementById('f-msg'); if (!m || !txt || m.value.indexOf(txt) > -1) return;
    m.value = txt + '\n' + m.value.split('\n').filter(function (l) { return l !== m.getAttribute('data-start'); }).join('\n'); m.setAttribute('data-start', txt);
  }
  [].slice.call(d.querySelectorAll('[data-sp]')).forEach(function (s) {
    var q = function (k) { return s.querySelector('[data-sp-' + k + ']'); }, day = q('in'), rq = q('rq'), cal = q('cal'), say = q('say'), list = s.querySelector('.sp-l'), rows = [].slice.call(list.children), last, line = '';
    var t = new Date(); t.setHours(0, 0, 0, 0); t.setDate(t.getDate() + 1); var min = parse(s.getAttribute('data-min')); min = work(min > t ? min : t);
    day.min = iso(min); while (min.getDay() !== 1) min = add(min, 1); day.value = iso(min);
    q('f').hidden = false; cal.hidden = false;
    last = d.createElement('li'); last.className = 'sp-end'; last.innerHTML = '<b></b><span></span>'; list.appendChild(last);
    rows.forEach(function (li) { li.querySelector('b').setAttribute('data-t', li.querySelector('b').textContent); });
    function draw() {
      var a = parse(day.value); if (!a) return; if (a < parse(day.min)) a = parse(day.min); a = work(a);
      var name = rq.options[rq.selectedIndex].textContent, n = +rq.value, at = [], end;
      for (var i = 0; i < 8 + n; i++) at.push(i ? add(a, i) : a); end = at[7 + n];
      var o = { weekday: 'short', day: 'numeric', month: 'short' };
      rows.forEach(function (li) { li.querySelector('b').textContent = li.querySelector('b').getAttribute('data-t') + ' · ' + fmt(at[+li.getAttribute('data-sp-d') - 1], o); });
      last.firstChild.textContent = fmt(end, o); last.lastChild.textContent = QC_T('Your first delivery, if you approve it on day eight') + ': ' + name + '.';
      say.textContent = QC_T('First delivery') + ': ' + fmt(end, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '.';
      var from = new Date(a); from.setDate(from.getDate() - (from.getDay() + 6) % 7); var h = '', x = new Date(from), stop = new Date(end); stop.setDate(stop.getDate() + (5 - stop.getDay()));
      for (i = 0; i < 5; i++) { var w = new Date(from); w.setDate(w.getDate() + i); h += '<b>' + fmt(w, { weekday: 'short' }) + '</b>'; }
      for (i = 0; x <= stop; x.setDate(x.getDate() + 1)) { if (x.getDay() % 6 === 0) continue; var k = at.map(iso).indexOf(iso(x)); h += '<span class="' + (k < 0 ? 'off' : k < 7 ? 'on' : k === 7 ? 'go' : k === 7 + n ? 'end' : 'mk') + '" style="--n:' + i++ + '">' + x.getDate() + '</span>'; }
      cal.innerHTML = h; line = QC_T('I would like to start on {d}.').replace('{d}', fmt(a, { day: 'numeric', month: 'long', year: 'numeric' }));
    }
    day.addEventListener('change', draw); rq.addEventListener('change', draw); draw();
    q('go').addEventListener('click', function () { try { sessionStorage.setItem(KEY, line); } catch (e) { /* private mode */ } note(line); });
  });
  try { note(sessionStorage.getItem(KEY)); } catch (e) { /* private mode */ }
})();

/* ---------- Articles: listen, with the voice of the visitor's own device. English pages only ---------- */
(function () {
  'use strict';
  var d = document, at = d.querySelector('.ahead .share'), pr = d.querySelector('article .prose'), sy = window.speechSynthesis;
  if (!at || !pr || !sy || !window.SpeechSynthesisUtterance || !/^en/.test(d.documentElement.lang)) return;
  var ps = [].slice.call(pr.querySelectorAll('h2,p:not(.label):not(.fig-cap)')).filter(function (p) { return p.textContent.trim() && !p.closest('.fig,table,.takeaways'); }), i = 0, on = false, run = 0, b = d.createElement('button');
  b.type = 'button'; b.className = 'listen'; b.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><span></span>'; at.insertBefore(b, at.firstChild);
  function label() { b.lastChild.textContent = on ? 'Pause' : i ? 'Keep listening' : 'Listen'; b.classList.toggle('on', on); }
  function mark(p) { ps.forEach(function (x) { x.classList.toggle('now', x === p); }); }
  function say() {
    var me = ++run; if (i >= ps.length) { i = 0; on = false; mark(); label(); return; }
    var u = new SpeechSynthesisUtterance(ps[i].textContent); u.lang = d.documentElement.lang; mark(ps[i]);
    u.onend = function () { if (me === run && on) { i++; say(); } }; u.onerror = function () { if (me === run) { on = false; mark(); label(); } }; sy.speak(u);
  }
  b.addEventListener('click', function () { on = !on; if (on) { sy.cancel(); say(); } else { run++; sy.cancel(); mark(); } label(); });
  window.addEventListener('pagehide', function () { run++; sy.cancel(); }); label();
})();

/* ---------- Back to top with a ring that fills as you read. Forms: a line that fills with the answers ---------- */
(function () {
  'use strict';
  var d = document, b = d.createElement('button'), raf = 0, was = 0, w0 = !!window.ResizeObserver, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  b.type = 'button'; b.className = 'totop'; b.setAttribute('aria-label', QC_T('Back to top')); b.tabIndex = -1;
  b.innerHTML = '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/><path d="M24 32V17M17.500 23.500 24 17l6.500 6.500"/></svg>'; d.body.appendChild(b);
  var tall = 0; function size() { tall = d.documentElement.scrollHeight; } if (w0) new ResizeObserver(size).observe(d.body); size();
  function draw() { raf = 0; var h = tall - innerHeight, y = scrollY, on = y > innerHeight * 1.6 && h - y > 260 && (innerWidth > 680 || y < was - 2 || (y <= was + 2 && b.classList.contains('on'))); was = y; b.style.setProperty('--p', h > 0 ? Math.min(1, y / h).toFixed(4) : 0); if (b.classList.contains('on') !== on) { b.classList.toggle('on', on); b.tabIndex = on ? 0 : -1; } }
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true }); draw();
  b.addEventListener('click', function () { scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); var m = d.querySelector('.site-header a'); if (m) m.focus({ preventScroll: true }); });
  [].slice.call(d.querySelectorAll('main form.form')).forEach(function (f) {
    var fs = [].slice.call(f.querySelectorAll('.field input,.field select,.field textarea')); if (fs.length < 3) return;
    var p = d.createElement('div'); p.className = 'f-prog'; p.setAttribute('aria-hidden', 'true'); f.insertBefore(p, f.firstChild);
    function up() { var n = fs.filter(function (x) { return x.value.trim(); }).length; p.style.setProperty('--p', n / fs.length); f.classList.toggle('full', fs.every(function (x) { return !x.required || x.value.trim(); }) && n > 1); }
    f.addEventListener('input', up); f.addEventListener('change', up); setTimeout(up, 60);
  });
})();

/* ---------- Motion for every section. Each kind of section has its own set; each effect plays once, when seen.
   Nothing starts hidden: an effect begins from its first frame only when it runs, so a page without it is complete ---------- */
(function () {
  'use strict';
  var d = document, w = window; if (w.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in w) || !Element.prototype.animate) return;
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); }, rtl = d.documentElement.dir === 'rtl' ? -1 : 1, fine = w.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var OUT = 'cubic-bezier(.16,1,.3,1)', BACK = 'cubic-bezier(.3,1.5,.5,1)', SOFT = 'cubic-bezier(.45,0,.2,1)', jobs = new Map();
  function tag(el, n) { var s = el.closest('section,.footer,.mhead,.ahead,.subnav') || el, h = (s.getAttribute('data-fx') || '').split(' ').filter(Boolean); if (h.indexOf(n) < 0) { h.push(n); s.setAttribute('data-fx', h.join(' ')); } }
  function el(n, c, into, first) { var x = d.createElement(n); x.className = c; x.setAttribute('aria-hidden', 'true'); if (into) into.insertBefore(x, first ? into.firstChild : null); return x; }
  function rel(x) { if (getComputedStyle(x).position === 'static') x.style.position = 'relative'; return x; }
  /* finished lights are taken out together, once the page has a quiet moment */
  var old = [], idle = w.requestIdleCallback ? function (f) { w.requestIdleCallback(f, { timeout: 4000 }); } : function (f) { setTimeout(f, 1200); }, due = false;
  function bin(x) { x.style.visibility = 'hidden'; old.push(x); if (due) return; due = true; setTimeout(function () { idle(function () { due = false; old.splice(0).forEach(function (y) { y.remove(); }); }); }, 1500); }
  function play(x, k, o) { o.fill = 'backwards'; if (!o.easing) o.easing = OUT; return x.animate(k, o); }
  /* one observer for everything; items of one parent that arrive together are counted, so they play as a sequence.
     Boxes are measured once, before anything starts; effects then start within a small time budget per frame */
  var lite = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2 || (navigator.connection && navigator.connection.saveData), queue = [], raf0 = 0;
  function pump() { raf0 = 0; var t0 = performance.now(); while (queue.length && performance.now() - t0 < 5) queue.shift()(); if (queue.length) raf0 = requestAnimationFrame(pump); }
  var io = new IntersectionObserver(function (en) {
    var seen = new Map(), boxes = new Map();
    en.forEach(function (e) {
      if (!e.isIntersecting) return; var x = e.target, p = x.parentNode, n = seen.get(p) || 0; seen.set(p, n + 1); io.unobserve(x);
      if (!boxes.has(p)) boxes.set(p, p.getBoundingClientRect()); var a = boxes.get(p), b = e.boundingClientRect, js = jobs.get(x) || []; jobs.delete(x);
      var c = a.width && b.width <= a.width * 0.9 ? Math.max(-1, Math.min(1, (b.left + b.width / 2 - a.left - a.width / 2) / (a.width / 2))) : 0;
      js.forEach(function (f) { queue.push(function () { f(x, n, c, b.width); }); });
    });
    if (queue.length && !raf0) raf0 = requestAnimationFrame(pump);
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.08 });
  /* a slow device drops the lights and frames and keeps the simple movement */
  (function () { var n = 0, sum = 0, last = 0, on = false; addEventListener('scroll', function () { on = true; }, { passive: true }); function f(t) { if (on && last && t - last < 400) { sum += t - last; n++; } on = false; last = t; if (n < 90) requestAnimationFrame(f); else if (sum / n > 27) lite = true; } requestAnimationFrame(f); })();
  function when(x, name, fn) { tag(x, name); var j = jobs.get(x); if (j) { j.push(fn); return; } jobs.set(x, [fn]); io.observe(x); }
  function each(sel, name, fn) { $$(sel).forEach(function (x) { if (!x.closest('dialog,.podstory,.team-hero .squad')) when(x, name, fn); }); }

  /* --- words --- */
  var ABC = 'abcdefghijklmnopqrstuvwxyz';
  each('main .label:not(.bare)', 'decode', function (x) {
    var t = [].slice.call(x.childNodes).filter(function (n) { return n.nodeType === 3 && n.data.trim(); })[0]; if (!t || !/^[\x20-\x7e\u00b3\u00b7\u2019]+$/.test(t.data.trim())) return;
    var s = t.data, t0 = 0, dur = 380 + s.length * 16; var f = 0;
    requestAnimationFrame(function go(n) { t0 = t0 || n; var k = (n - t0) / dur * s.length; if (k >= s.length) { t.data = s; return; } if (f++ % 4 === 0) t.data = s.replace(/[A-Za-z]/g, function (c, i) { return i < k ? c : i < k + 7 ? ABC[Math.random() * 26 | 0] : c; }); requestAnimationFrame(go); });
  });
  each('main .lede,.st-text,.footnote,.capgroup p', 'focus', function (x) { play(x, [{ filter: 'blur(6px)' }, { filter: 'blur(0)' }], { duration: 800, delay: 100 }); });
  $$('.nbody p,.st-text').forEach(function (p) {   /* long statements ink in, word by word */
    if (p.children.length) return; var a = p.textContent.split(/(\s+)/), ws = []; p.textContent = '';
    a.forEach(function (t) { if (!t.trim()) { p.appendChild(d.createTextNode(t)); return; } var s = d.createElement('span'); s.textContent = t; p.appendChild(s); ws.push(s); });
    when(p, 'ink', function () { ws.forEach(function (s, i) { play(s, [{ opacity: 0.16 }, { opacity: 1 }], { duration: 520, delay: 220 + i * Math.min(42, 1500 / ws.length), easing: 'ease-out' }); }); });
  });
  each('.num,.sb-top .num,.capmtile-n', 'number', function (x, n) { x.classList.add('num-lit'); play(x, [{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }], { duration: 1500, delay: 250 + n * 130, easing: SOFT }); });

  /* --- cards: how a group arrives depends on what it is --- */
  var DEAL = {
    fan: function (x, c) { return [{ translate: -c * 46 + '% 60px', rotate: c * 9 + 'deg', scale: 0.94 }, { translate: '0 0', rotate: '0deg', scale: 1 }]; },
    hinge: function () { return [{ rotate: 'x -42deg', translate: '0 70px', transformOrigin: '50% 100%' }, { rotate: 'x 0deg', translate: '0 0', transformOrigin: '50% 100%' }]; },
    door: function (x, c) { return [{ rotate: 'y ' + (c < 0 ? 38 : -38) + 'deg', translate: c * 60 + 'px 0' }, { rotate: 'y 0deg', translate: '0 0' }]; },
    weave: function (x, c, n) { return [{ translate: '0 ' + (n % 2 ? -64 : 84) + 'px' }, { translate: '0 0' }]; },
    drawer: function (x, c, n) { return [{ translate: (n % 2 ? 1 : -1) * 90 * rtl + 'px 0' }, { translate: '0 0' }]; },
    pop: function () { return [{ scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1 }]; },
    meet: function (x, c) { return [{ translate: c * 90 + 'px 24px', scale: 0.92 }, { translate: '0 0', scale: 1 }]; }
  };
  [['.svcgrid > *,.pods > *,.compare.ways > *,.cards > *,.fa-posts > *', 'fan'], ['.scens > *,.icards > *,.capgroups > *,.posters > li', 'hinge'], ['.folders > *,.pcards > *,.roles.press > *', 'door'], ['.bens > *,.vals > *,.mbento > *,.podshots > *', 'weave'],
    ['.stack > .layer,.pressures > *', 'drawer'], ['.tgs > *,.chips > *,.ichips > *,.svc-index > *,.fchip,.scen-start > li,.facts3 > li', 'pop'], ['.bento > *,.sbento > *,.bcs > *,.podstrip > *,.capmosaic > *', 'meet']].forEach(function (g) {
    each(g[0], g[1], function (x, n, c) {
      if (/hinge|door/.test(g[1])) x.parentNode.style.perspective = '1300px';
      play(x, DEAL[g[1]](x, c, n), { duration: g[1] === 'pop' ? 480 : 950, delay: Math.min(n, 9) * (g[1] === 'pop' ? 40 : 80), easing: g[1] === 'pop' ? BACK : OUT });
    });
  });
  each('.cmp.before,.fit-yes,.cs-sec .cs', 'side', function (x) { play(x, [{ translate: -60 * rtl + 'px 0' }, { translate: '0 0' }], { duration: 1000 }); });
  each('.compare:not(.ways) > .cmp.after,.fit-no', 'side', function (x) { play(x, [{ translate: 60 * rtl + 'px 0' }, { translate: '0 0' }], { duration: 1000, delay: 160 }); });
  each('.cmp-arrow', 'arrow', function (x) { play(x, [{ scale: 0, rotate: -120 * rtl + 'deg' }, { scale: 1, rotate: '0deg' }], { duration: 800, delay: 420, easing: BACK }); var s = x.querySelector('svg'); if (s) play(s, [{ translate: '0' }, { translate: 7 * rtl + 'px' }, { translate: '0' }], { duration: 700, delay: 1250, iterations: 3, easing: 'ease-in-out' }); });

  /* a light runs once round the edge; cards that arrive together pass it on */
  each('.svcgrid > *,.scens > *,.vals > *,.bens > *,.cards > .card,.bcs > *,.layer,.cmp.after,.pi,.lb,.mo-cal,.calc,.cta-band,.figbox,.takeaways,.pk-box,.folder,.mbento > *,.podgroup,.itry-panel,main .form,.fitp,.pods > .pod,.kcard,.posters .poster,.capgroup,.stk-c,.sp-cal,.cs,.ga,.fm-stage,.icard,.lead-story,.briefb', 'beam', function (x, n) {
    if (lite) return; var b = el('qc-beam', '', x), k = d.createElement('b'); b.appendChild(k); var o = { duration: 2100, delay: 300 + Math.min(n, 6) * 320, easing: 'linear' };
    play(k, [{ rotate: '0deg' }, { rotate: '360deg' }], o); play(b, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], o).onfinish = function () { bin(b); };
  });

  /* --- pictures: each kind opens its own way, then the mask is gone and the whole picture stands --- */
  var OPEN = { blinds: ['inset(100% 0 0 0)', 'inset(0 0 0 0)'], slats: ['inset(0 50% 0 50%)', 'inset(0 0% 0 0%)'], iris: ['circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'], wipe: rtl > 0 ? ['polygon(0 0,0 0,-30% 100%,0 100%)', 'polygon(0 0,130% 0,100% 100%,0 100%)'] : ['polygon(100% 0,100% 0,130% 100%,100% 100%)', 'polygon(-30% 0,100% 0,100% 100%,0 100%)'] };
  function open(kind) { return function (x, n) {
    var im = x.tagName === 'IMG' ? x : x.querySelector('img'); if (!im) return;
    function go() { play(im, [{ clipPath: OPEN[kind][0] }, { clipPath: OPEN[kind][1] }], { duration: 1050, delay: 60 + n * 90, easing: 'cubic-bezier(.6,0,.1,1)' }); }
    if (!im.complete) { im.addEventListener('load', function () { requestAnimationFrame(go); }, { once: true }); return; }
    if (im.decode) im.decode().then(go, go); else go();   /* the picture is ready before it moves */
  }; }
  each('.capmtile-pic,.st-media,.ic-media', 'blinds', open('blinds')); each('.ktile,.podgroup-pic,.stk-p', 'iris', open('iris')); each('.zmedia,.scen-pic,.split .media,.lead-story .ls-media', 'wipe', open('wipe')); each('.podshot,.mag .story,.bento > .tile,.sb-pic', 'slats', open('slats'));
  each('.ktile,.zmedia,.split .media,.podshot,.st-media,.fm-stage,.cs', 'frame', function (x, n) { if (lite) return; var c = el('qc-frame', '', x); play(c, [{ scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, offset: 0.35 }, { scale: 1, opacity: 1, offset: 0.8 }, { scale: 1, opacity: 0 }], { duration: 2400, delay: 250 + n * 110 }).onfinish = function () { bin(c); }; });

  /* --- drawn lines: ticks, crosses, pen marks, icons --- */
  each('.checks li,.cmp li,.fitp li,.takeaways li,.capdel li,.poster,.card,.ben,.val,.chip,.tg-i,.mb,.capgroup', 'draw', function (x, n) {
    var g = $$('svg', x).filter(function (s) { return s.getAttribute('fill') === 'none' && !s.closest('.btn,.link-arrow,.yl-add,.circle-btn,.po-p') && s.getAttribute('stroke-dasharray') === null; }).slice(0, 2);
    g.forEach(function (s) { $$('path,circle,line,polyline,rect', s).slice(0, 14).forEach(function (p, i) { if (p.hasAttribute('stroke-dasharray')) return; p.setAttribute('pathLength', '1'); play(p, [{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: s.classList.contains('mk') ? 1200 : 650, delay: 380 + n * 130 + i * 70, easing: SOFT }).onfinish = function () { p.removeAttribute('pathLength'); }; }); });
  });
  each('.checks li,.offers li,.next li,.how li,.capdel li,.fitp li,.cmp li,.takeaways li,.toc li,.arail li,.atoc li,.stk-l li,.lb-l li,.tl-step,.step,.crumbs li,.rrow,.role,.faq-list details,.sp-l li,.fig-key li,.pi-t tr,.prose .tbl tr,.pr,.ga-tab,.fm-copy > *,.dl-n,.contact-grid .field,.connect .field,.usedby > *', 'cascade', function (x, n) {
    play(x, x.matches('.dl-n') ? [{ opacity: 0 }, {}] : [{ opacity: 0, translate: 26 * rtl + 'px 0' }, { translate: '0 0' }], { duration: 720, delay: 90 + Math.min(n, 12) * 70 });
  });
  each('.stats,.rrows,.roles,.offers,.faq-list,.steps,.plan,.usedby,.narr > div:last-child,.sbento,.toc,.prose h2,.head-split', 'line', function (x) { var l = el(/^[OU]L$/.test(x.tagName) ? 'li' : 'qc-line', 'qc-line', x), k = d.createElement('b'); l.appendChild(k); play(k, [{ translate: -101 * rtl + '% 0' }, { translate: 101 * rtl + '% 0' }], { duration: 1700, delay: 120, easing: SOFT }).onfinish = function () { bin(l); }; });
  each('.kbar', 'line', function (x, n) { play(x, [{ scale: '0 1', transformOrigin: rtl > 0 ? '0 50%' : '100% 50%' }, { scale: '1 1', transformOrigin: rtl > 0 ? '0 50%' : '100% 50%' }], { duration: 900, delay: 400 + n * 120 }); });
  $$('.next > li:not(:last-child),.how > li:not(:last-child)').forEach(function (li) { var t = el('qc-thread', '', li); when(li, 'thread', function (x, n) { play(t, [{ scale: '1 0' }, { scale: '1 1' }], { duration: 620, delay: 380 + n * 240, easing: SOFT }); }); });
  each('.next .n,.how .n,.step .mono,.rrow .n,.offers .n,.st .mono,.toc .n', 'stamp', function (x) { play(x, [{ scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 560, delay: 330, easing: BACK }); });
  each('.tl', 'bead', function (x) { var b = el('li', 'qc-bead', x); play(b, [{ translate: '0 0', opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.9 }, { translate: 100 * rtl + '% 0', opacity: 0 }], { duration: 2600, delay: 400, easing: SOFT }).onfinish = function () { bin(b); }; $$('.node', x).forEach(function (n, i, a) { play(n, [{ scale: 0 }, { scale: 1.7, offset: 0.6 }, { scale: 1 }], { duration: 700, delay: 400 + i / a.length * 2300, easing: 'ease-out' }); }); });
  each('.st-dot', 'bead', function (x) { play(x, [{ scale: 0, boxShadow: '0 0 0 0 rgba(242,213,130,.8)' }, { scale: 1, boxShadow: '0 0 0 0 rgba(242,213,130,.8)', offset: 0.4 }, { scale: 1, boxShadow: '0 0 0 26px rgba(242,213,130,0)' }], { duration: 1500, delay: 300 }); });

  /* --- figures: as many marks as the number says --- */
  $$('.stats .stat').forEach(function (s) {
    var v = s.querySelector('.v'), m = v && /^\s*(\d{1,3})(?!\d|,)/.exec((v.querySelector('.sr-only') || v).textContent); tag(s, 'figure');
    if (m && +m[1] > 0 && +m[1] <= 160) { var r = d.createElement('dd'); r.className = 'qc-rule'; r.setAttribute('aria-hidden', 'true'); r.style.setProperty('--k', m[1]); r.style.setProperty('--gap', +m[1] > 40 ? '0.500' : '0.180'); el('qc-fill', '', r); v.after(r); when(r, 'ruler', function (x, n) { play(x.firstChild, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1500, delay: 350, easing: 'steps(' + Math.min(+m[1], 60) + ')' }); }); }
    var u = v && v.querySelector('small'); if (u) when(u, 'unit', function (x) { play(x, [{ opacity: 0, translate: '0 -14px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 900, easing: BACK }); });
  });

  /* --- working parts: calendars, dial, globe, list, tools --- */
  each('.mo-bar', 'bars', function (x, n) { play(x, [{ clipPath: 'inset(0 100% 0 0 round 8px)' }, { clipPath: 'inset(0 0 0 0 round 8px)' }], { duration: 850, delay: 300 + n * 90 }); });
  each('.mo-cal,.briefb,.figbox,.itry-panel,.sp-cal,.calc', 'scan', function (x, n0, c0, w0) { if (lite || w0 < 200) return; var s = el('qc-scan', '', x); play(s, [{ translate: '-100% 0', opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { translate: '0 0', opacity: 0 }], { duration: 2000, delay: 500, easing: SOFT }).onfinish = function () { bin(s); }; });
  each('.dl', 'spin', function (x) { play(x, [{ rotate: '-150deg', scale: 0.8 }, { rotate: '0deg', scale: 1 }], { duration: 1500 }); });
  each('.dl-c', 'pop', function (x) { play(x, [{ scale: 0 }, { scale: 1 }], { duration: 900, delay: 500, easing: BACK }); });
  each('.rch-globe', 'spin', function (x) { play(x, [{ scale: 0.72, opacity: 0, rotate: '-14deg' }, { scale: 1, opacity: 1, rotate: '0deg' }], { duration: 1500 }); [0, 1, 2].forEach(function (i) { if (lite) return; var r = el('qc-ring', '', x); play(r, [{ scale: 0.75, opacity: 0.8 }, { scale: 1.25, opacity: 0 }], { duration: 1700, delay: 700 + i * 380, easing: 'ease-out' }).onfinish = function () { bin(r); }; }); });
  each('.pk-r', 'print', function (x) { play(x, [{ clipPath: 'inset(0 -10% 100% -10%)', translate: '0 -18px' }, { clipPath: 'inset(-10% -10% -10% -10%)', translate: '0 0' }], { duration: 1300, delay: 200, easing: 'steps(16)' }); });
  each('.itry-tabs > *,.pk-l > *,.calc-in > *,.calc-out > *,.rch > *:not(.rch-globe),.lb-top,.lb-c', 'cascade', function (x, n) { play(x, [{ opacity: 0, translate: '0 22px' }, { opacity: 1, translate: '0 0' }], { duration: 750, delay: 160 + n * 90 }); });
  each('.pi-price b,.price', 'pop', function (x) { play(x, [{ scale: 0.7, transformOrigin: rtl > 0 ? '0 100%' : '100% 100%' }, { scale: 1, transformOrigin: rtl > 0 ? '0 100%' : '100% 100%' }], { duration: 900, delay: 300, easing: BACK }); });

  /* --- buttons: one sheen when seen, a ripple when pressed --- */
  each('main .btn-gold', 'sheen', function (x) { var s = el('qc-sheen', '', x), k = d.createElement('b'); s.appendChild(k); play(k, [{ translate: '-110% 0' }, { translate: '110% 0' }], { duration: 1100, delay: 800, easing: SOFT }).onfinish = function () { bin(s); }; });
  d.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('.btn,.yl-add,.yl-all,.fchip'); if (!b || e.button) return; var r = b.getBoundingClientRect(), s = el('qc-sheen', 'rip', rel(b)), k = d.createElement('b'), z = r.width * 2.2; s.appendChild(k); k.style.cssText = 'width:' + z + 'px;height:' + z + 'px;left:' + (e.clientX - r.left - z / 2) + 'px;top:' + (e.clientY - r.top - z / 2) + 'px'; k.animate([{ scale: 0, opacity: 0.5 }, { scale: 1, opacity: 0 }], { duration: 600, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { bin(s); }; }, { passive: true });

  /* --- ribbons of light behind one-sentence sections --- */
  $$('.sec.statement,.s-void.sec:has(> .narr)').forEach(function (s) {
    var c = el('canvas', 'qc-rib', rel(s), true), g = c.getContext('2d'), vis = false, raf = 0, last = 0, t = Math.random() * 9, my = 0.5, ty = 0.5; if (!g) return; s.style.isolation = 'isolate'; tag(s, 'ribbons'); if (lite) return;
    var C = ['45,212,191', '134,239,172', '242,213,130', '251,146,60', '248,113,113'];
    function draw(n) {
      raf = 0; if (!vis || d.hidden) return; if (n - last > 40) { t += Math.min(80, n - last) * 0.00034; last = n; my += (ty - my) * 0.08; var W = c.width, H = c.height; g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
        C.forEach(function (k, f) { [9, 4].forEach(function (lw, z) { var q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, 'rgba(' + k + ',0)'); q.addColorStop(0.55 + 0.25 * Math.sin(t + f), 'rgba(' + k + ',' + (z ? 0.2 : 0.09) + ')'); q.addColorStop(1, 'rgba(' + k + ',0)'); g.strokeStyle = q; g.lineWidth = H * lw / 100; g.beginPath(); for (var x = 0; x <= W; x += 6) { var u = x / W * 2.6 + f * 0.35, y = H * (0.5 + 0.2 * Math.sin(u + t * 0.9 + f * 0.5) + 0.1 * Math.sin(u * 2.1 - t * 0.7 + f * 1.3) + (my - 0.5) * 0.24 * (x / W) + (f - 2) * 0.05); if (x) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }); }); }
      raf = requestAnimationFrame(draw);
    }
    if (fine) s.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); ty = (e.clientY - r.top) / r.height; }, { passive: true });
    new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis) { c.width = Math.max(120, s.offsetWidth / 5 | 0); c.height = Math.max(60, s.offsetHeight / 5 | 0); if (!raf) raf = requestAnimationFrame(draw); } }).observe(s);
    d.addEventListener('visibilitychange', function () { if (vis && !d.hidden && !raf) raf = requestAnimationFrame(draw); });
  });

  /* --- ticker leans with the scroll; footer: columns arrive, light crosses the name --- */
  var mq = d.querySelector('.mq-track'); if (mq) {
    var ly = scrollY, sk = 0, mr = 0, mo = mq.parentNode, runs = $$('.mq-run', mq), on = false; tag(mo, 'lean');
    when(mo, 'arrive', function () { runs.forEach(function (x) { play(x, [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 900 }); }); });
    when(mo, 'line', function (x) { var l = el('qc-line', 'qc-line', x), k = d.createElement('b'); l.appendChild(k); play(k, [{ translate: '-101% 0' }, { translate: '101% 0' }], { duration: 2200 }).onfinish = function () { bin(l); }; });
    new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; ly = scrollY; }).observe(mo);
    var lean = function () { sk *= 0.9; if (Math.abs(sk) < 0.05) sk = 0; runs.forEach(function (x) { x.style.transform = sk ? 'skewX(' + sk.toFixed(2) + 'deg)' : ''; }); mr = sk ? requestAnimationFrame(lean) : 0; };
    addEventListener('scroll', function () { if (!on) return; sk = Math.max(-12, Math.min(12, sk + (scrollY - ly) * 0.05)); ly = scrollY; if (!mr) mr = requestAnimationFrame(lean); }, { passive: true });
  }
  each('.f-bot > p,.f-bot > ul > li,.f-social > a', 'cascade', function (x, n) { play(x, [{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 650, delay: 120 + n * 60 }); });
  each('.f-col', 'weave', function (x, n) { play(x, [{ opacity: 0, translate: '0 ' + (34 + n * 14) + 'px' }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: n * 70 }); });
  $$('.f-mark').forEach(function (m) {
    var im = m.querySelector('img'), l = el('qc-lit', '', m), k = d.createElement('b'), u = 'url("' + im.currentSrc + '")'; if (!im.currentSrc) u = 'url("' + im.src + '")'; l.style.webkitMaskImage = l.style.maskImage = u; l.appendChild(k);
    when(m, 'spotlight', function () { play(l, [{ opacity: 1 }, { opacity: 1 }], { duration: 2100, delay: 200 }); play(k, [{ translate: '-70% 0' }, { translate: '70% 0' }], { duration: 2100, delay: 200, easing: SOFT }); });
    if (fine) { m.addEventListener('pointermove', function (e) { var r = m.getBoundingClientRect(); k.style.translate = ((e.clientX - r.left) / r.width - 0.5) * 100 + '% 0'; l.style.opacity = 1; }, { passive: true }); m.addEventListener('pointerleave', function () { l.style.opacity = 0; }); }
  });

  /* --- questions: a bar follows the row under the pointer; answers come into focus --- */
  $$('.faq-list details').forEach(function (q) { tag(q, 'answer'); q.addEventListener('toggle', function () { if (q.open) $$('.a', q).forEach(function (a) { a.animate([{ opacity: 0, filter: 'blur(6px)', translate: '0 -8px' }, { opacity: 1, filter: 'blur(0)', translate: '0 0' }], { duration: 480, easing: OUT }); }); }); });
  if (fine) {
    $$('.rrows,.faq-list,.offers,.roles,.mag .toc,.how,.capdel').forEach(function (g) {
      g.style.isolation = 'isolate'; tag(g, 'follow'); var h = el(/^[OU]L$/.test(g.tagName) ? 'li' : 'qc-hov', 'qc-hov', g), on = null;
      g.addEventListener('pointerover', function (e) { var r = e.target; while (r && r.parentNode !== g) r = r.parentNode; if (!r || r === h || r === on || r.matches('.qc-line')) return; if (!on) h.style.transition = 'opacity .25s'; h.style.transform = 'translate(' + (r.offsetLeft - 14) + 'px,' + r.offsetTop + 'px)'; h.style.width = r.offsetWidth + 28 + 'px'; h.style.height = r.offsetHeight + 'px'; void h.offsetWidth; h.style.transition = ''; h.style.opacity = 1; on = r; });
      g.addEventListener('pointerleave', function () { on = null; h.style.opacity = 0; });
    });
    /* page pictures turn a little toward the pointer; the whole picture stays in view */
    $$('.rhero .rh-pic,.ihero .media img,.p-hero > img').forEach(function (im) { var s = im.closest('section'); tag(im, 'turn'); im.classList.add('qc-turn'); s.addEventListener('pointermove', function (e) { var r = s.getBoundingClientRect(); im.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 5 + 'deg'); im.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 4 + 'deg'); }, { passive: true }); s.addEventListener('pointerleave', function () { im.style.setProperty('--ry', '0deg'); im.style.setProperty('--rx', '0deg'); }); });
  }

  /* --- any section with fewer than three effects gets these --- */
  $$('main section').forEach(function (s) {
    var n = (s.getAttribute('data-fx') || '').split(' ').filter(Boolean).length; if (n >= 3 || s.matches('.podstory section,.team-hero') || !s.querySelector('.wrap')) return; var b = s.querySelector('.wrap');
    each('#' + (s.id || (s.id = 'qs' + Math.random().toString(36).slice(2, 7))) + ' h2', 'track', function (x) { play(x, [{ translate: 34 * rtl + 'px 0' }, { translate: '0 0' }], { duration: 1000 }); });
    $$('p:not(.label):not(.lede),li', b).slice(0, 14).forEach(function (x) { when(x, 'settle', function (y, i) { play(y, [{ translate: '0 18px' }, { translate: '0 0' }], { duration: 800, delay: 80 + Math.min(i, 8) * 60 }); }); });
    when(b, 'seam', function (x) { var l = el('qc-line', 'qc-line', rel(x)), k = d.createElement('b'); l.appendChild(k); play(k, [{ scale: '0 1', opacity: 1 }, { scale: '1 1', opacity: 1, offset: 0.6 }, { scale: '1 1', opacity: 0 }], { duration: 1700, easing: SOFT }).onfinish = function () { bin(l); }; });
  });
})();

/* ---------- The large effects: headlines letter by letter, statements, sunrise. Added on top of the ones above ---------- */
(function () {
  'use strict';
  var d = document, w = window; if (w.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in w) || !Element.prototype.animate) return;
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); }, tl = w.CSS && CSS.supports('animation-timeline: view()'), fine = w.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var low = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;
  function tag(s, n) { s.setAttribute('data-fx', ((s.getAttribute('data-fx') || '') + ' ' + n).trim()); }

  /* section headlines: letters turn up one after another, with a gold edge that cools to the text color.
     The heading keeps its plain text for screen readers. Joined scripts (Arabic, Hindi) move word by word */
  var io = new IntersectionObserver(function (en) { en.forEach(function (e) {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    var cs = e.target.qcL, step = Math.min(26, 620 / cs.length), end = getComputedStyle(e.target).color;
    cs.forEach(function (c, i) {
      c.animate([{ transform: 'perspective(500px) translateY(.9em) rotateX(-85deg) scale(.86)', opacity: 0 }, { transform: 'perspective(500px) translateY(-.06em) rotateX(8deg) scale(1.01)', opacity: 1, offset: 0.62 }, { transform: 'none', opacity: 1 }], { duration: 900, delay: 90 + i * step, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      c.animate([{ color: '#F2B84B' }, { color: '#E08A3C', offset: 0.45 }, { color: end }], { duration: 1500, delay: 90 + i * step, fill: 'backwards' });
    });
  }); }, { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });
  $$('main .sec .h2,main .stk-h,main .giant').forEach(function (h) {
    if ($$('*', h).some(function (n) { return n.tagName !== 'BR' && !n.classList.contains('dim'); }) || h.closest('dialog,.podstory,.fm')) return;
    var joined = /[\u0600-\u06ff\u0900-\u097f]/.test(h.textContent), all = [], say = d.createElement('span'), box = d.createElement('span');
    say.className = 'sr-only'; say.textContent = h.innerHTML.indexOf('<br') > -1 ? h.innerHTML.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ') : h.textContent;
    box.setAttribute('aria-hidden', 'true'); while (h.firstChild) box.appendChild(h.firstChild); h.appendChild(say); h.appendChild(box);
    [].slice.call(box.childNodes).forEach(function (n) {
      if (n.nodeType === 1 && n.classList.contains('dim')) { n.style.display = 'inline-block'; all.push(n); return; }
      if (n.nodeType !== 3) return; var f = d.createDocumentFragment();
      n.data.split(/(\s+)/).forEach(function (x) {
        if (!x) return; if (/^\s+$/.test(x)) { f.appendChild(d.createTextNode(' ')); return; }
        var o = d.createElement('span'); o.className = 'lw';
        (joined ? [x] : Array.from(x)).forEach(function (ch) { var s = d.createElement('span'); s.className = 'lt'; s.textContent = ch; o.appendChild(s); all.push(s); }); f.appendChild(o);
      });
      box.replaceChild(f, n);
    });
    h.qcL = all; if (all.length) { io.observe(h); var s = h.closest('section'); if (s) tag(s, 'letters'); }
  });

  /* one-sentence sections: the words arrive with the scroll, at their normal size */
  if (tl) $$('.sec.statement').forEach(function (s) {
    var p = s.querySelector('.st-text'), ws = p ? [].slice.call(p.children) : []; if (ws.length < 4) return;
    ws.forEach(function (x, i) { x.className = 'sw'; x.style.setProperty('--i', (i / ws.length).toFixed(3)); }); s.classList.add('scene'); tag(s, 'scene');
  });

  /* the horizon from the home page rises behind every closing band */
  $$('.cta-band').forEach(function (b) { var u = d.createElement('i'); u.className = 'qc-sun'; u.setAttribute('aria-hidden', 'true'); u.innerHTML = '<b class="f-arc"></b>'; b.insertBefore(u, b.firstChild); tag(b.closest('section'), 'sunrise'); });
  $$('main .sec').forEach(function (s) { if (s.querySelector('.svcgrid,.pods,.cards,.scens,.icards,.capgroups,.folders,.pcards,.bens,.vals,.mbento,.podshots,.pressures,.bento,.sbento,.bcs,.capmosaic,.tiles,.rrows,.cmp,.plan,.usedby,.form,.dl,.lead-story,.poster,.podgroup,.cs,.mo-cal,.figbox,.lb,.itry-panel,.calc,.pi,.fitp,.sp-cal,.briefb,.pk,.ktile,.zmedia,.podshot,.st-media,.split .media')) tag(s, 'depth'); });

})();
