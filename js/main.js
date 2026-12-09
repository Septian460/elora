/* ==========================================================================
   ELORA — Situs Informasi
   main.js — seluruh perilaku halaman. Tidak ada JS di dalam atribut HTML.
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------------
     0. Toast Notification Stack (diadaptasi dari Arc / beUI)
     ---------------------------------------------------------------------- */
  var toastStack = null;

  function ensureToastStack() {
    if (toastStack) return toastStack;
    toastStack = document.createElement('div');
    toastStack.className = 'toast-stack';
    toastStack.setAttribute('aria-live', 'polite');
    toastStack.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastStack);
    return toastStack;
  }

  function showToast(message, type) {
    var stack = ensureToastStack();
    var toast = document.createElement('div');
    var icon = type === 'err' ? 'info' : 'check_circle';
    toast.className = 'toast toast--' + (type === 'err' ? 'err' : 'ok');
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      '<span class="material-symbols-outlined ico-sm" aria-hidden="true">' + icon + '</span>' +
      '<span></span>';
    toast.querySelector('span:last-child').textContent = message;
    stack.appendChild(toast);

    window.setTimeout(function () {
      toast.classList.add('is-leaving');
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 3200);
  }

  window.eloraToast = showToast;

  /* ----------------------------------------------------------------------
     0b. Scroll Progress Bar (beUI scroll-progress)
     ---------------------------------------------------------------------- */
  function initScrollProgress() {
    var wrap = document.createElement('div');
    wrap.className = 'scroll-progress';
    wrap.setAttribute('aria-hidden', 'true');
    var bar = document.createElement('div');
    bar.className = 'scroll-progress__bar';
    wrap.appendChild(bar);
    document.body.appendChild(wrap);

    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  /* ----------------------------------------------------------------------
     1. Menu seluler
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ----------------------------------------------------------------------
     1b. Header mengambang: transparan di puncak, frosted-glass saat digulir
     ---------------------------------------------------------------------- */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ----------------------------------------------------------------------
     2. Penanda bagian aktif pada navigasi
     ---------------------------------------------------------------------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var map = {};
    var sections = [];

    links.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) { map[id] = link; sections.push(el); }
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
        var active = map[entry.target.id];
        if (active) { active.classList.add('is-active'); active.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ----------------------------------------------------------------------
     3. Animasi muncul saat digulir (NFR-04)
     ---------------------------------------------------------------------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + 'ms';
      var box = el.getBoundingClientRect();
      if (box.top < (window.innerHeight || 0)) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    window.setTimeout(function () {
      items.forEach(function (el) { el.classList.add('is-visible'); });
    }, 1500);
  }

  /* ----------------------------------------------------------------------
     3b. Animated Counter (Arc animated-counter / beUI number-ticker)
     ---------------------------------------------------------------------- */
  function initCounters() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
    if (!nodes.length || prefersReduced) return;

    function animateValue(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';

      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;

      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 900;
      var start = null;

      function format(val) {
        var fixed = val.toFixed(decimals);
        return prefix + (decimals > 0 ? fixed.replace('.', ',') : fixed) + suffix;
      }

      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        // easeOutExpo-ish curve
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(target * eased);
        if (p < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = format(target);
        }
      }

      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(animateValue);
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateValue(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    nodes.forEach(function (n) { obs.observe(n); });
  }

  /* ----------------------------------------------------------------------
     3c. 3D Tilt + Glare Halus (beUI tilt-card)
     ---------------------------------------------------------------------- */
  function initTiltCards() {
    if (prefersReduced) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rx = (0.5 - py) * 7;
        var ry = (px - 0.5) * 7;

        card.classList.add('is-tilting');
        card.style.setProperty('--glare-x', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--glare-y', (py * 100).toFixed(1) + '%');
        card.style.transform =
          'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
      });

      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------------
     3d. Pill Tabs dengan Indikator Geser (Arc / beUI Tabs)
     ---------------------------------------------------------------------- */
  function initTabs() {
    var tabRoots = Array.prototype.slice.call(document.querySelectorAll('[data-tabs]'));
    tabRoots.forEach(function (root) {
      var list = root.querySelector('.tab-list');
      var indicator = root.querySelector('.tab-indicator');
      var buttons = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
      var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
      if (!list || !buttons.length) return;

      function moveIndicator(btn) {
        if (!indicator || !btn) return;
        var listRect = list.getBoundingClientRect();
        var btnRect = btn.getBoundingClientRect();
        var offset = btnRect.left - listRect.left;
        indicator.style.width = btnRect.width + 'px';
        indicator.style.transform = 'translateX(' + offset + 'px)';
      }

      function activate(btn) {
        var targetId = btn.getAttribute('data-tab-target');
        buttons.forEach(function (b) {
          var selected = b === btn;
          b.setAttribute('aria-selected', String(selected));
          b.tabIndex = selected ? 0 : -1;
        });

        panels.forEach(function (p) {
          var match = p.id === targetId;
          p.hidden = !match;
          p.classList.toggle('is-active', match);
        });

        moveIndicator(btn);
      }

      buttons.forEach(function (btn, idx) {
        btn.addEventListener('click', function () { activate(btn); });
        btn.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight') next = buttons[(idx + 1) % buttons.length];
          if (e.key === 'ArrowLeft') next = buttons[(idx - 1 + buttons.length) % buttons.length];
          if (next) {
            e.preventDefault();
            activate(next);
            next.focus();
          }
        });
      });

      var current = root.querySelector('[role="tab"][aria-selected="true"]') || buttons[0];
      activate(current);
      window.addEventListener('resize', function () {
        var activeBtn = root.querySelector('[role="tab"][aria-selected="true"]');
        if (activeBtn) moveIndicator(activeBtn);
      });
      document.addEventListener('elora:langchange', function () {
        window.requestAnimationFrame(function () {
          var activeBtn = root.querySelector('[role="tab"][aria-selected="true"]');
          if (activeBtn) moveIndicator(activeBtn);
        });
      });
    });
  }

  /* ----------------------------------------------------------------------
     3e. Smooth Accordion untuk FAQ (<details class="faq__item">)
     ---------------------------------------------------------------------- */
  function initAccordion() {
    if (prefersReduced) return;
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq__item'));
    items.forEach(function (details) {
      var summary = details.querySelector('summary');
      var body = details.querySelector('.faq__a');
      if (!summary || !body || typeof details.animate !== 'function') return;

      var anim = null;
      var closing = false;
      var opening = false;

      summary.addEventListener('click', function (e) {
        e.preventDefault();
        details.style.overflow = 'hidden';

        if (closing || !details.open) {
          opening = true;
          closing = false;
          var startHeight = details.offsetHeight + 'px';
          details.open = true;
          window.requestAnimationFrame(function () {
            var endHeight = details.offsetHeight + 'px';
            if (anim) anim.cancel();
            anim = details.animate({ height: [startHeight, endHeight] }, {
              duration: 320,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
            });
            anim.onfinish = function () {
              details.style.height = '';
              details.style.overflow = '';
              opening = false;
              anim = null;
            };
          });
        } else if (opening || details.open) {
          closing = true;
          opening = false;
          var curHeight = details.offsetHeight + 'px';
          var targetHeight = summary.offsetHeight + parseFloat(getComputedStyle(details).paddingTop) + parseFloat(getComputedStyle(details).paddingBottom) + 'px';
          if (anim) anim.cancel();
          anim = details.animate({ height: [curHeight, targetHeight] }, {
            duration: 260,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
          });
          anim.onfinish = function () {
            details.open = false;
            details.style.height = '';
            details.style.overflow = '';
            closing = false;
            anim = null;
          };
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     3f. Tombol Salin SHA-256 (Arc copy-button)
     ---------------------------------------------------------------------- */
  function initCopyButtons() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-copy-target]'));
    btns.forEach(function (btn) {
      var labelSpan = btn.querySelector('span:last-child');
      var iconSpan = btn.querySelector('.material-symbols-outlined');
      var originalLabel = labelSpan ? labelSpan.textContent : 'Salin';

      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-copy-target');
        var target = targetId ? document.getElementById(targetId) : null;
        var text = target ? target.textContent.trim() : '';
        if (!text) return;

        function onSuccess() {
          var en = window.eloraLang === 'en';
          btn.classList.add('is-copied');
          if (iconSpan) iconSpan.textContent = 'check';
          if (labelSpan) labelSpan.textContent = en ? 'Copied' : 'Tersalin';
          showToast(en ? 'SHA-256 checksum copied to clipboard.' : 'Checksum SHA-256 disalin ke papan klip.', 'ok');

          window.setTimeout(function () {
            btn.classList.remove('is-copied');
            if (iconSpan) iconSpan.textContent = 'content_copy';
            if (labelSpan) {
              var hasFull = originalLabel.indexOf('SHA') !== -1;
              labelSpan.textContent = window.eloraLang === 'en' ? (hasFull ? 'Copy SHA-256' : 'Copy') : originalLabel;
            }
          }, 2000);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
            showToast('Gagal menyalin otomatis. Silakan salin teks secara manual.', 'err');
          });
        } else {
          showToast('Peramban tidak mendukung salin otomatis.', 'err');
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     3g. Checklist Langkah Pemasangan Interaktif (unduh.html)
     ---------------------------------------------------------------------- */
  function initInstallChecklist() {
    var list = document.getElementById('install-stepper');
    if (!list) return;

    var steps = Array.prototype.slice.call(list.querySelectorAll('.install-step'));
    var bar = document.getElementById('install-progress-bar');
    var label = document.getElementById('install-progress-text');

    function updateProgress() {
      var doneCount = steps.filter(function (s) { return s.classList.contains('is-done'); }).length;
      var unit = window.eloraLang === 'en' ? ' steps' : ' langkah';
      if (label) label.textContent = doneCount + ' / ' + steps.length + unit;
      if (bar) bar.style.width = Math.round((doneCount / steps.length) * 100) + '%';
    }
    document.addEventListener('elora:langchange', updateProgress);

    steps.forEach(function (btn, idx) {
      var badge = btn.querySelector('.install-step__check');
      btn.addEventListener('click', function () {
        var done = !btn.classList.contains('is-done');
        btn.classList.toggle('is-done', done);
        btn.setAttribute('aria-pressed', String(done));
        if (badge) {
          badge.innerHTML = done
            ? '<span class="material-symbols-outlined ico-sm" aria-hidden="true">check</span>'
            : String(idx + 1);
        }
        updateProgress();
      });
    });

    updateProgress();
  }

  /* ----------------------------------------------------------------------
     4. Gambar yang belum tersedia -> kotak placeholder, bukan ikon rusak
     ---------------------------------------------------------------------- */
  function initImageFallback() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img:not([data-no-fallback])'));

    function replace(img) {
      if (img.dataset.fallbackDone) return;
      img.dataset.fallbackDone = '1';
      var box = document.createElement('div');
      box.className = 'media__placeholder';
      box.innerHTML =
        '<span class="material-symbols-outlined" aria-hidden="true">image</span>' +
        '<span>Gambar belum tersedia</span>' +
        '<span style="font-weight:400;">' + (img.getAttribute('src') || '') + '</span>';
      img.style.display = 'none';
      if (img.parentNode) img.parentNode.appendChild(box);
    }

    imgs.forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) replace(img);
      img.addEventListener('error', function () { replace(img); });
    });
  }

  /* ----------------------------------------------------------------------
     5. Tombol unduh
     ---------------------------------------------------------------------- */
  function initDownload() {
    var btn = document.getElementById('download-btn');
    if (!btn) return;

    var apkUrl = btn.getAttribute('data-apk-url');

    btn.addEventListener('click', function (e) {
      if (!apkUrl || apkUrl.indexOf('elora.apk') === -1) return;

      var isAndroid = /android/i.test(navigator.userAgent);
      if (!isAndroid) {
        e.preventDefault();
        showToast('Membuka panduan & QR unduhan untuk perangkat Anda.', 'ok');
        window.setTimeout(function () {
          window.location.href = 'unduh.html';
        }, 550);
        return;
      }

      if (typeof window.eloraTrack === 'function') {
        window.eloraTrack('download_started', { platform: 'android' });
      }
    });
  }

  /* ----------------------------------------------------------------------
     6. Formulir kemitraan (Web3Forms + Stateful button + Toast feedback)
     ---------------------------------------------------------------------- */
  var FORM_ENDPOINT = 'https://api.web3forms.com/submit';
  var WEB3FORMS_KEY = 'e457738c-c168-4c24-b986-61313ad97701';

  function initForm() {
    var form = document.getElementById('partnership-form');
    var status = document.getElementById('form-status');
    if (!form || !status) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var defaultBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    function show(type, message) {
      status.className = 'form-status is-visible form-status--' + type;
      status.textContent = message;
    }

    function setBtnState(busy, labelText) {
      if (!submitBtn) return;
      submitBtn.disabled = busy;
      if (labelText) {
        submitBtn.innerHTML =
          '<span class="material-symbols-outlined ico-md" aria-hidden="true">send</span> ' + labelText;
      } else {
        submitBtn.innerHTML = defaultBtnHtml;
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var en = window.eloraLang === 'en';

      if (form.elements.website && form.elements.website.value) return;

      if (!form.checkValidity()) {
        show('err', en ? 'Please complete all required fields.' : 'Mohon lengkapi seluruh kolom yang wajib diisi.');
        showToast(en ? 'Please complete all required fields.' : 'Mohon lengkapi seluruh kolom wajib.', 'err');
        var firstInvalid = form.querySelector(':invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      setBtnState(true, en ? 'Sending…' : 'Mengirim…');
      show('ok', en ? 'Sending inquiry…' : 'Mengirim permohonan…');

      var nama = form.elements.nama ? form.elements.nama.value.trim() : '';
      var instansi = form.elements.institusi ? form.elements.institusi.value.trim() : '';
      var surel = form.elements.email ? form.elements.email.value.trim() : '';
      var pesan = form.elements.pesan ? form.elements.pesan.value.trim() : '';

      var payload = new FormData();
      payload.append('access_key', WEB3FORMS_KEY);
      payload.append('subject', 'Permohonan Kemitraan ELORA — ' + (instansi || nama));
      payload.append('from_name', 'Situs Informasi ELORA');
      payload.append('name', nama);
      payload.append('email', surel);
      payload.append('Instansi', instansi);
      payload.append('message', pesan);

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: payload
      })
        .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (result) {
          if (!result.ok || !result.data || !result.data.success) {
            throw new Error((result.data && result.data.message) || 'Submit failed');
          }
          form.reset();
          show(
            'ok',
            en
              ? 'Thank you! Your partnership inquiry has been sent. Our team will follow up via email.'
              : 'Terima kasih! Permohonan kemitraan Anda berhasil terkirim dan akan segera ditindaklanjuti oleh tim ELORA melalui surel.'
          );
          showToast(en ? 'Partnership inquiry sent!' : 'Permohonan kerja sama berhasil dikirim!', 'ok');
          if (typeof window.eloraTrack === 'function') window.eloraTrack('contact_submitted', { instansi: instansi });
        })
        .catch(function () {
          show(
            'err',
            en
              ? 'Sorry, failed to send. Please check your connection and try again.'
              : 'Maaf, pengiriman gagal. Periksa koneksi internet Anda lalu coba lagi.'
          );
          showToast(en ? 'Failed to send. Please try again.' : 'Pengiriman gagal. Coba lagi nanti.', 'err');
        })
        .finally(function () {
          setBtnState(false);
        });
    });
  }

  /* ----------------------------------------------------------------------
     7. Tahun berjalan di footer
     ---------------------------------------------------------------------- */
  function initYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------------------------------------------------
     8. Peringatan pengembangan
     ---------------------------------------------------------------------- */
  function initDevWarnings() {
    var local = ['localhost', '127.0.0.1', ''].indexOf(location.hostname) !== -1;
    if (!local || !window.console) return;

    var pending = document.querySelectorAll('[data-needs-verification], [data-placeholder]');
    if (!pending.length) return;

    console.warn(
      '[ELORA] ' + pending.length + ' bagian masih berisi data sementara dan harus dilengkapi ' +
      'sebelum situs dipublikasikan. Cari atribut data-needs-verification dan data-placeholder.'
    );
  }

  /* ----------------------------------------------------------------------
     9. Kesiapan font ikon
     ---------------------------------------------------------------------- */
  function initIconFont() {
    var root = document.documentElement;
    var settled = false;

    function settle(cls) {
      if (settled) return;
      settled = true;
      root.classList.add(cls);
    }

    if (!document.fonts || !document.fonts.load) {
      settle('icons-ready');
      return;
    }

    document.fonts.load('24px "Material Symbols Outlined"')
      .then(function (faces) { settle(faces.length ? 'icons-ready' : 'icons-failed'); })
      .catch(function () { settle('icons-failed'); });

    window.setTimeout(function () { settle('icons-failed'); }, 3000);
  }

  /* ----------------------------------------------------------------------
     3c2. Product Orbit 360 (Tampilan produk bersih & bisa diputar-putar)
     ---------------------------------------------------------------------- */
  function initProductOrbit() {
    var stages = Array.prototype.slice.call(document.querySelectorAll('[data-orbit]'));
    stages.forEach(function (stage) {
      var viewport = stage.querySelector('.product-stage__viewport');
      var model = stage.querySelector('[data-orbit-model]');
      var shadow = stage.querySelector('[data-orbit-shadow]');
      var spinBtn = stage.querySelector('[data-orbit-spin]');
      var resetBtn = stage.querySelector('[data-orbit-reset]');
      if (!viewport || !model) return;

      var rotX = 0;
      var rotY = 0;
      var dragging = false;
      var startX = 0;
      var startY = 0;
      var startRotX = 0;
      var startRotY = 0;
      var spinning = false;
      var rafId = null;
      var imgEl = model.querySelector('img');
      var viewBtns = Array.prototype.slice.call(stage.querySelectorAll('[data-orbit-view]'));
      var ANGLES = [
        { key: 'front', src: 'assets/img/perangkat-clear.png', deg: 0 },
        { key: 'right', src: 'assets/img/perangkat-kanan.png', deg: 90 },
        { key: 'back',  src: 'assets/img/perangkat-belakang.png', deg: 180 },
        { key: 'left',  src: 'assets/img/perangkat-kiri.png', deg: 270 }
      ];

      function render() {
        var normDeg = ((rotY % 360) + 360) % 360;
        var idx = Math.floor(((normDeg + 45) % 360) / 90);
        var localY = normDeg - idx * 90;
        if (localY > 180) localY -= 360;
        if (imgEl && ANGLES[idx]) {
          if (imgEl.getAttribute('src') !== ANGLES[idx].src) {
            imgEl.setAttribute('src', ANGLES[idx].src);
          }
        }
        model.style.transform =
          'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + (localY * 0.45).toFixed(2) + 'deg)';
        if (shadow) {
          var scaleX = 0.88 + 0.12 * Math.abs(Math.cos((localY * Math.PI) / 180));
          var shiftX = Math.sin((localY * Math.PI) / 180) * 12;
          shadow.style.transform = 'translateX(' + shiftX.toFixed(1) + 'px) scaleX(' + scaleX.toFixed(3) + ')';
        }
      }

      viewBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (stage.dataset.has3d === '1') return;
          var key = btn.getAttribute('data-orbit-view');
          var found = ANGLES.filter(function (a) { return a.key === key; })[0];
          if (!found) return;
          stopSpin();
          rotY = found.deg;
          rotX = 0;
          render();
          viewBtns.forEach(function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
          });
        });
      });

      function stopSpin() {
        spinning = false;
        viewport.classList.remove('is-spinning');
        if (rafId) { window.cancelAnimationFrame(rafId); rafId = null; }
        if (spinBtn) {
          spinBtn.setAttribute('aria-pressed', 'false');
          var lbl = spinBtn.querySelector('span:last-child');
          if (lbl) lbl.textContent = window.eloraLang === 'en' ? 'Auto spin' : 'Putar otomatis';
        }
      }

      function tick() {
        if (!spinning) return;
        rotY = (rotY + 0.55) % 360;
        render();
        rafId = window.requestAnimationFrame(tick);
      }

      function startSpin() {
        if (prefersReduced) return;
        spinning = true;
        viewport.classList.add('is-spinning');
        if (spinBtn) {
          spinBtn.setAttribute('aria-pressed', 'true');
          var lbl = spinBtn.querySelector('span:last-child');
          if (lbl) lbl.textContent = window.eloraLang === 'en' ? 'Pause spin' : 'Hentikan putaran';
        }
        tick();
      }

      viewport.addEventListener('pointerdown', function (e) {
        if (spinning) stopSpin();
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        startRotX = rotX;
        startRotY = rotY;
        viewport.classList.add('is-dragging');
        if (viewport.setPointerCapture) viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        rotY = startRotY + dx * 0.65;
        rotX = Math.max(-24, Math.min(24, startRotX - dy * 0.25));
        render();
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        viewport.classList.remove('is-dragging');
      }

      viewport.addEventListener('pointerup', endDrag);
      viewport.addEventListener('pointercancel', endDrag);
      viewport.addEventListener('dblclick', function () {
        stopSpin();
        rotX = 0;
        rotY = 0;
        render();
      });

      stage.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); stopSpin(); rotY -= 15; render(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); stopSpin(); rotY += 15; render(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); stopSpin(); rotX = Math.min(24, rotX + 6); render(); }
        if (e.key === 'ArrowDown') { e.preventDefault(); stopSpin(); rotX = Math.max(-24, rotX - 6); render(); }
      });

      if (spinBtn) {
        spinBtn.addEventListener('click', function () {
          if (spinning) stopSpin(); else startSpin();
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          stopSpin();
          rotX = 0;
          rotY = 0;
          render();
        });
      }

      // Pengaman offline: bila 3D tidak aktif dalam 1,5 detik, tampilkan cadangan 4-sudut 2D
      window.setTimeout(function () {
        if (stage.dataset.has3d !== '1') viewport.classList.add('is-fallback');
      }, 1500);
    });
  }

  /* ----------------------------------------------------------------------
     3c3. Galeri Multi-Sisi Produk (#perangkat)
     ---------------------------------------------------------------------- */
  function initDeviceGallery() {
    var group = document.querySelector('[data-device-gallery]');
    var img = document.getElementById('device-gallery-img');
    if (!group || !img) return;

    var btns = Array.prototype.slice.call(group.querySelectorAll('[data-gallery-src]'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-gallery-src');
        if (!src) return;
        img.setAttribute('src', src);
        btns.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
      });
    });
  }

  /* ----------------------------------------------------------------------
     3c4. Pop-up Lightbox Foto Penuh Anggota Tim (#tim)
     ---------------------------------------------------------------------- */
  function initMemberLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    if (!triggers.length) return;

    var overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
      '<div class="lightbox__dialog">' +
        '<button class="lightbox__close" type="button" aria-label="Tutup pratinjau">' +
          '<span class="material-symbols-outlined ico-md" aria-hidden="true">close</span>' +
        '</button>' +
        '<div class="lightbox__stage">' +
          '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Foto sebelumnya">&#8249;</button>' +
          '<img class="lightbox__img" data-no-fallback alt="">' +
          '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Foto berikutnya">&#8250;</button>' +
        '</div>' +
        '<div class="lightbox__caption">' +
          '<span class="t-title text-brand" data-lb-name></span>' +
          '<span class="t-label-sm text-muted" data-lb-role></span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    var closeBtn = overlay.querySelector('.lightbox__close');
    var prevBtn = overlay.querySelector('.lightbox__nav--prev');
    var nextBtn = overlay.querySelector('.lightbox__nav--next');
    var imgEl = overlay.querySelector('.lightbox__img');
    var nameEl = overlay.querySelector('[data-lb-name]');
    var roleEl = overlay.querySelector('[data-lb-role]');
    var currentIdx = 0;
    var lastTrigger = null;

    function showAt(idx) {
      currentIdx = (idx + triggers.length) % triggers.length;
      var btn = triggers[currentIdx];
      var src = btn.getAttribute('data-lightbox-src') || '';
      var name = btn.getAttribute('data-lightbox-name') || '';
      var role = btn.getAttribute('data-lightbox-role') || '';
      if (window.eloraLang === 'en') {
        role = role.replace('Tim Peneliti & Pengembang', 'Research & Development Team');
      }
      imgEl.src = src;
      imgEl.alt = name;
      nameEl.textContent = name;
      roleEl.textContent = role;
    }

    function openAt(idx, trigger) {
      lastTrigger = trigger || triggers[idx];
      showAt(idx);
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      if (!overlay.classList.contains('is-open')) return;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    triggers.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { openAt(idx, btn); });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { showAt(currentIdx - 1); });
    nextBtn.addEventListener('click', function () { showAt(currentIdx + 1); });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!overlay.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showAt(currentIdx - 1);
      if (e.key === 'ArrowRight') showAt(currentIdx + 1);
    });
  }

  /* ----------------------------------------------------------------------
     Inisialisasi
     ---------------------------------------------------------------------- */
  function init() {
    initIconFont();
    initScrollProgress();
    initHeaderScroll();
    initMobileNav();
    initScrollSpy();
    initReveal();
    initCounters();
    initTiltCards();
    initProductOrbit();
    initDeviceGallery();
    initMemberLightbox();
    initTabs();
    initAccordion();
    initCopyButtons();
    initInstallChecklist();
    initImageFallback();
    initDownload();
    initForm();
    initYear();
    initDevWarnings();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
