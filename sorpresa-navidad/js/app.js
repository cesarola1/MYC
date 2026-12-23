/* =====================================================
   Descubre tu sorpresa · lógica de la página
   ===================================================== */
(function () {
  'use strict';

  const C = window.CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const rand = (a, b) => a + Math.random() * (b - a);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const vib = (n = 12) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------------------------------------------------
     FONDO: bokeh, guirnalda, corazones, nieve
     --------------------------------------------------- */
  function buildBg() {
    const bg = $('#bg'), cols = ['255,210,120', '255,120,150', '255,170,90', '255,240,200'];
    for (let i = 0; i < 16; i++) {
      const b = document.createElement('i'), s = rand(18, 70);
      b.className = 'bokeh';
      b.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;width:${s}px;height:${s}px;--c:${cols[i % 4]};animation-delay:${rand(0, 6).toFixed(1)}s;animation-duration:${rand(5, 10).toFixed(1)}s`;
      bg.appendChild(b);
    }
  }
  function buildGarland() {
    const svg = $('#garland'), w = Math.max(innerWidth, 320), swags = Math.max(3, Math.round(w / 130)), sw = w / swags;
    const cols = ['#ffd57e', '#ff5a78', '#fff4d6', '#ff9a3c', '#7ee0a0'];
    let html = '', k = 0;
    svg.setAttribute('viewBox', `0 0 ${w} 70`);
    for (let s = 0; s < swags; s++) {
      const x0 = s * sw, x1 = x0 + sw, xm = (x0 + x1) / 2;
      html += `<path d="M${x0} 2 Q${xm} 50 ${x1} 2" fill="none" stroke="#244a30" stroke-width="1.5"/>`;
      for (let j = 1; j < 6; j++) {
        const t = j / 6, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xm + t * t * x1, y = (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * 50 + t * t * 2, c = cols[k % cols.length];
        html += `<circle class="bulb" cx="${x.toFixed(1)}" cy="${(y + 4).toFixed(1)}" r="3.1" fill="${c}" style="color:${c};animation-delay:${((k * 0.27) % 2).toFixed(2)}s"/>`;
        k++;
      }
    }
    svg.innerHTML = html;
  }
  function floatingHearts() {
    const box = $('#hearts');
    setInterval(() => {
      if (document.hidden || box.childElementCount > 9) return;
      const h = document.createElement('i');
      h.textContent = Math.random() < .8 ? '♥' : '♡';
      h.style.cssText = `left:${rand(2, 96)}%;font-size:${rand(10, 24).toFixed(0)}px;animation-duration:${rand(7, 12).toFixed(1)}s;--dx:${rand(-40, 40).toFixed(0)}px`;
      box.appendChild(h);
      setTimeout(() => h.remove(), 12500);
    }, reduce ? 3000 : 1300);
  }
  function snow() {
    const cv = $('#snow'), ctx = cv.getContext('2d');
    let w, h, d, flakes = [];
    function init() {
      d = Math.min(window.devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
      cv.width = w * d; cv.height = h * d; cv.style.width = w + 'px'; cv.style.height = h + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
      flakes = Array.from({ length: reduce ? 20 : 64 }, () => ({ x: rand(0, w), y: rand(0, h), r: rand(.8, 3), v: rand(.3, 1.1), a: rand(0, 6.28), s: rand(.01, .04), o: rand(.4, .9) }));
    }
    init(); addEventListener('resize', init);
    (function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const f of flakes) {
        f.y += f.v; f.a += f.s; f.x += Math.sin(f.a) * .45;
        if (f.y > h + 6) { f.y = -6; f.x = rand(0, w); }
        ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(frame);
    })();
  }

  /* ---------------------------------------------------
     EFECTOS: confeti, corazones y fuegos artificiales
     --------------------------------------------------- */
  const fx = $('#fx'), fctx = fx.getContext('2d');
  let parts = [], fxOn = false, FW = 0, FH = 0;
  function sizeFx() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    FW = innerWidth; FH = innerHeight;
    fx.width = FW * d; fx.height = FH * d; fx.style.width = FW + 'px'; fx.style.height = FH + 'px';
    fctx.setTransform(d, 0, 0, d, 0, 0);
  }
  sizeFx(); addEventListener('resize', sizeFx);
  const COLS = ['#ff4d6d', '#ff8fa3', '#ffd27a', '#ffffff', '#ff2e4d', '#7bd88f', '#ffb3c1', '#ffe9a8'];
  function heartPath(c, s) {
    c.beginPath(); c.moveTo(0, s * .3);
    c.bezierCurveTo(0, -s * .25, -s, -s * .25, -s, s * .3);
    c.bezierCurveTo(-s, s * .8, 0, s * 1.0, 0, s * 1.25);
    c.bezierCurveTo(0, s * 1.0, s, s * .8, s, s * .3);
    c.bezierCurveTo(s, -s * .25, 0, -s * .25, 0, s * .3);
    c.fill();
  }
  function burst(x, y, n = 90, o = {}) {
    if (reduce) n = Math.round(n / 3);
    for (let i = 0; i < n; i++) {
      const a = rand(0, 6.283), s = (o.speed || 8) * (.3 + Math.random());
      const r = Math.random();
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (o.up || 5), g: .2, size: rand(5, 11), rot: rand(0, 6), vr: rand(-.3, .3),
        color: COLS[(Math.random() * COLS.length) | 0], shape: r < .35 ? 'heart' : r < .7 ? 'rect' : 'circle', life: 1, decay: rand(.006, .013), drag: .985 });
    }
    runFx();
  }
  function firework(x, y, color) {
    const col = color || COLS[(Math.random() * COLS.length) | 0], n = reduce ? 20 : 54;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + rand(-.05, .05), s = rand(2.5, 6.5);
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: .06, size: rand(1.5, 3), color: col, shape: 'spark', life: 1, decay: rand(.012, .02), drag: .965 });
    }
    runFx();
  }
  function rainHearts(ms = 2500) {
    const end = performance.now() + ms;
    (function drop() {
      if (performance.now() > end) return;
      parts.push({ x: rand(0, FW), y: -12, vx: rand(-.6, .6), vy: rand(1.5, 3.5), g: .01, size: rand(6, 12), rot: rand(0, 6), vr: rand(-.05, .05),
        color: COLS[(Math.random() * 3) | 0], shape: Math.random() < .6 ? 'heart' : 'rect', life: 1, decay: .0025, drag: 1 });
      runFx(); setTimeout(drop, reduce ? 160 : 55);
    })();
  }
  function runFx() { if (fxOn) return; fxOn = true; requestAnimationFrame(fxLoop); }
  function fxLoop() {
    fctx.clearRect(0, 0, FW, FH);
    parts = parts.filter(p => p.life > 0 && p.y < FH + 40);
    for (const p of parts) {
      p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy; p.life -= p.decay;
      fctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
      fctx.fillStyle = p.color;
      if (p.shape === 'spark') {
        fctx.globalCompositeOperation = 'lighter';
        fctx.beginPath(); fctx.arc(p.x, p.y, p.size, 0, 6.283); fctx.fill();
        fctx.globalCompositeOperation = 'source-over';
      } else {
        p.rot += p.vr || 0;
        fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.rot);
        if (p.shape === 'heart') heartPath(fctx, p.size * .8);
        else if (p.shape === 'rect') fctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .6);
        else { fctx.beginPath(); fctx.arc(0, 0, p.size / 2.2, 0, 6.283); fctx.fill(); }
        fctx.restore();
      }
    }
    fctx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(fxLoop); else { fxOn = false; fctx.clearRect(0, 0, FW, FH); }
  }

  /* ---------------------------------------------------
     NAVEGACIÓN
     --------------------------------------------------- */
  let current = 'inicio';
  function go(id) {
    if (!$('#' + id)) return;
    current = id;
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    $$('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.go === id));
    const sc = $('#' + id); sc.scrollTop = 0;
    $('#tabbar [data-go="sorpresa"]').classList.remove('nudge');
    if (id === 'historia') { revealTimeline(); countUp(); }
    vib(8);
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-go]');
    if (t) go(t.dataset.go);
  });

  /* ---------------------------------------------------
     ICONOS
     --------------------------------------------------- */
  function iconHTML(ic) {
    if (!ic) return '';
    if (ic.indexOf('svg:') === 0) return `<svg class="ico" viewBox="${ic.indexOf('candy') > 0 ? '0 0 56 64' : '0 0 60 56'}"><use href="#${ic.slice(4)}"/></svg>`;
    const em = Array.from(ic);
    return em.length > 2 && !/\s/.test(ic) && /[\u{1F300}-\u{1FAFF}]/u.test(ic) && ic.length > 4 ? `<span class="fruits">${esc(ic)}</span>` : esc(ic);
  }
  function giftInner(g, noIcon, noName) {
    return `<i class="spark a"></i><i class="spark b"></i><span class="g-body"></span><span class="g-lid"></span>` +
      `<svg class="g-bow" viewBox="0 0 120 70"><use href="#bow"/></svg>` +
      `<span class="g-tag${noName ? ' noname' : ''}"><span class="g-ico">${noIcon ? '' : iconHTML(g.icono)}</span>${noName ? '' : `<b>${esc(g.nombre)}</b>`}<em>♥</em></span><span class="g-check">✓</span>`;
  }

  /* ---------------------------------------------------
     NUESTRA HISTORIA
     --------------------------------------------------- */
  let io;
  function renderHistoria() {
    let h = C.historia || {};
    if (Array.isArray(h)) h = h[0] || {};
    const box = $('#timeline'); box.classList.add('solo');
    box.innerHTML = `<article class="tl"><div class="tl-card">` +
      (h.foto ? `<img src="${esc(h.foto)}" alt="" loading="lazy" onerror="this.remove()">` : '') +
      (h.titulo ? `<h3>${esc(h.titulo)}</h3>` : '') +
      `<p class="story">${esc(h.texto || '')}</p></div></article>`;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .15 });
    }
    const c = $('#counter');
    if (C.fechaInicio) {
      const d = new Date(C.fechaInicio + 'T00:00:00');
      if (!isNaN(d)) { c.hidden = false; c.dataset.days = Math.max(0, Math.floor((Date.now() - d) / 864e5)); c.innerHTML = 'Llevamos <b>0</b> días juntos ♥'; }
    }
  }
  function revealTimeline() {
    $$('#timeline .tl').forEach((el, i) => {
      if (el.classList.contains('in')) return;
      if (io) io.observe(el); else setTimeout(() => el.classList.add('in'), i * 200);
    });
  }
  function countUp() {
    const c = $('#counter'); if (c.hidden || c.dataset.done) return;
    c.dataset.done = 1;
    const n = +c.dataset.days, b = $('b', c), t0 = performance.now(), dur = 1800;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      b.textContent = Math.round(n * e).toLocaleString('es-MX');
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------------------------------------------------
     NUESTROS TESOROS (regalos)
     --------------------------------------------------- */
  const gifts = C.regalos || [];
  const openedSet = new Set(store.get('regalos-abiertos', []));
  function renderGifts() {
    const grid = $('#giftGrid');
    grid.innerHTML = gifts.map((g, i) =>
      `<button class="gift s-${esc(g.estilo || 'red')}${openedSet.has(i) ? ' opened' : ''}" data-i="${i}" style="--d:${(i * .45 % 3).toFixed(2)}s" aria-label="Abrir regalo ${i + 1}">${giftInner(g, false, true)}</button>`).join('');
    updateGiftCount();
  }
  function updateGiftCount() {
    $('#giftCount').textContent = `(${openedSet.size}/${gifts.length})`;
  }
  $('#giftGrid').addEventListener('click', e => {
    const b = e.target.closest('.gift'); if (!b) return;
    openGift(+b.dataset.i);
  });

  function showModal(m) { m.classList.remove('hide'); m.classList.add('show'); }
  function hideModal(m) {
    if (!m.classList.contains('show')) return;
    m.classList.remove('show'); m.classList.add('hide');
    setTimeout(() => m.classList.remove('hide'), 300);
  }

  let giftBusy = false;
  function openGift(i) {
    const g = gifts[i]; if (!g || giftBusy) return;
    giftBusy = true; vib(18);
    const m = $('#giftModal'), inner = $('#giftInner');
    inner.classList.remove('go');
    const mg = $('#mGift');
    mg.className = `gift mg s-${g.estilo || 'red'}`;
    mg.innerHTML = giftInner(g, true);
    $('#mEmoji span').innerHTML = iconHTML(g.icono);
    $('#mTitle').textContent = g.nombre;
    $('#mText').textContent = g.mensaje || '';
    const ph = $('#mPhoto');
    if (g.foto) { ph.hidden = false; ph.onerror = () => { ph.hidden = true; }; ph.src = g.foto; } else ph.hidden = true;
    inner.scrollTop = 0;
    showModal(m);
    void inner.offsetWidth;
    requestAnimationFrame(() => inner.classList.add('go'));
    setTimeout(() => {
      const r = $('#mEmoji').getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 120); vib([20, 30, 20]);
    }, 1200);
    setTimeout(() => { burst(FW * .18, FH * .4, 40, { up: 3 }); burst(FW * .82, FH * .4, 40, { up: 3 }); }, 1700);
    setTimeout(() => { giftBusy = false; }, 1900);
    openedSet.add(i); store.set('regalos-abiertos', Array.from(openedSet));
    const el = $(`#giftGrid .gift[data-i="${i}"]`); if (el) setTimeout(() => el.classList.add('opened'), 600);
    updateGiftCount();
  }
  function closeGift() {
    if (giftBusy) return;
    hideModal($('#giftModal')); $('#giftInner').classList.remove('go');
    if (openedSet.size === gifts.length && !store.get('todos', false)) {
      store.set('todos', true);
      setTimeout(() => { toast('¡Abriste todos los regalos! Ya puedes ir a la Sorpresa Final 🎁'); $('#tabbar [data-go="sorpresa"]').classList.add('nudge'); rainHearts(1800); }, 500);
    }
  }
  $('#mClose').addEventListener('click', closeGift);
  $('#giftModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeGift(); });

  /* ---------------------------------------------------
     RAZONES
     --------------------------------------------------- */
  const razones = C.razones || [];
  const seen = new Set(store.get('razones-vistas', []));
  function renderRazones() {
    $('#rzGrid').innerHTML = razones.map((r, i) =>
      `<button class="rz${seen.has(i) ? ' seen' : ''}" data-i="${i}" style="--d:${(i * .3 % 2.4).toFixed(2)}s" aria-label="Razón ${i + 1}"><svg viewBox="0 0 32 29"><use href="#heart"/></svg><b>${i + 1}</b></button>`).join('');
    updateRz();
  }
  function updateRz() { $('#rzCount').textContent = `(${seen.size}/${razones.length})`; }
  $('#rzGrid').addEventListener('click', e => {
    const b = e.target.closest('.rz'); if (!b) return;
    const i = +b.dataset.i, rc = b.getBoundingClientRect();
    $('#rzNum').textContent = i + 1; $('#rzText').textContent = razones[i];
    vib(15); showModal($('#rzModal'));
    burst(rc.left + rc.width / 2, rc.top + rc.height / 2, 36, { speed: 6 });
    seen.add(i); store.set('razones-vistas', Array.from(seen));
    b.classList.add('seen'); updateRz();
    if (seen.size === razones.length) setTimeout(() => { toast('¡Descubriste todas las razones! 💖'); rainHearts(2200); }, 900);
  });
  $('#rzClose').addEventListener('click', () => hideModal($('#rzModal')));
  $('#rzModal').addEventListener('click', e => { if (e.target === e.currentTarget) hideModal($('#rzModal')); });

  /* ---------------------------------------------------
     CARTA
     --------------------------------------------------- */
  let typeTimer = null, typed = false;
  function setupLetter() {
    const L = C.carta || {};
    $('#envTo').textContent = L.sobre || 'Para ti ♥';
    $('#letterSign').textContent = L.firma || '';
    const env = $('#env');
    const open = () => {
      if (env.classList.contains('open')) return;
      env.classList.add('open'); vib(20); $('#envHint').style.opacity = 0;
      setTimeout(() => burst(env.getBoundingClientRect().left + env.offsetWidth / 2, env.getBoundingClientRect().top + 30, 50, { speed: 6 }), 900);
      setTimeout(showPaper, 1900);
    };
    env.addEventListener('click', open);
    env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
    $('#refold').addEventListener('click', () => {
      clearInterval(typeTimer); $('#paper').hidden = true; $('#paper').classList.remove('show');
      $('#envZone').hidden = false; env.classList.remove('open'); $('#envHint').style.opacity = 1; typed = false;
      $('#carta').scrollTop = 0;
    });
    $('#paper').addEventListener('click', e => { if (e.target.closest('button')) return; finishType(); });
  }
  function showPaper() {
    const p = $('#paper'); $('#envZone').hidden = true; p.hidden = false; p.classList.remove('show'); void p.offsetWidth; p.classList.add('show');
    $('#carta').scrollTop = 0;
    const text = (C.carta && C.carta.texto) || '', el = $('#letterText'), sign = $('#letterSign');
    el.textContent = ''; sign.classList.remove('in'); el.classList.add('typing');
    let i = 0; clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      i += 1; el.textContent = text.slice(0, i);
      if (i >= text.length) finishType();
      else if (i % 6 === 0) { const sc = $('#carta'); if (sc.scrollHeight - sc.scrollTop - sc.clientHeight < 150) sc.scrollTop = sc.scrollHeight; }
    }, 30);
  }
  function finishType() {
    clearInterval(typeTimer);
    const el = $('#letterText'); el.textContent = (C.carta && C.carta.texto) || ''; el.classList.remove('typing');
    $('#letterSign').classList.add('in'); typed = true;
  }

  /* ---------------------------------------------------
     SORPRESA FINAL
     --------------------------------------------------- */
  const PASS = String(C.contrasena || '28122026');
  let unlocked = false, pw = '', pwBusy = false, fwTimer = null;
  function setupFinal() {
    const g = $('#finalGift');
    g.innerHTML = giftInner({ nombre: 'Sorpresa Final', icono: '' }) + '<svg class="final-lock lock" viewBox="0 0 64 80"><use href="#padlock"/></svg>';
    g.addEventListener('click', () => { if (unlocked) showPhoto(); else openPw(); });
    $('#seeAgain').addEventListener('click', showPhoto);
    $('#pwHint').textContent = C.pista || '';
    $('#pwDots').innerHTML = '<i></i>'.repeat(PASS.length);
    $('#pwPad').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      pressKey(b.dataset.k);
    });
    $('#pwClose').addEventListener('click', () => hideModal($('#pwModal')));
    $('#pwModal').addEventListener('click', e => { if (e.target === e.currentTarget) hideModal($('#pwModal')); });
    document.addEventListener('keydown', e => {
      if (!$('#pwModal').classList.contains('show')) return;
      if (/^\d$/.test(e.key)) pressKey(e.key); else if (e.key === 'Backspace') pressKey('del'); else if (e.key === 'Escape') hideModal($('#pwModal'));
    });
  }
  function drawDots(cls) {
    const dots = $('#pwDots'); dots.className = 'pw-dots' + (cls ? ' ' + cls : '');
    $$('i', dots).forEach((d, i) => d.classList.toggle('on', i < pw.length));
  }
  function pwMsg(t, c) { const m = $('#pwMsg'); m.textContent = t; m.className = 'pw-msg' + (c ? ' ' + c : ''); }
  function openPw() {
    pw = ''; pwBusy = false; drawDots(); pwMsg('Escribe la contraseña');
    $('#pwLock').classList.remove('open'); showModal($('#pwModal')); vib(10);
  }
  function pressKey(k) {
    if (pwBusy) return;
    if (k === 'del') { pw = pw.slice(0, -1); drawDots(); vib(6); return; }
    if (pw.length >= PASS.length) return;
    pw += k; drawDots(); vib(8);
    if (pw.length === PASS.length) checkPw();
  }
  async function checkPw() {
    pwBusy = true;
    await sleep(180);
    if (pw === PASS) {
      drawDots('ok'); pwMsg('¡Correcto! ♥', 'good'); $('#pwLock').classList.add('open'); vib([30, 40, 60]);
      const r = $('#pwLock').getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 60, { speed: 6 });
      await sleep(1300);
      hideModal($('#pwModal'));
      await sleep(350);
      revealFinal();
    } else {
      drawDots('bad'); pwMsg('Contraseña incorrecta, inténtalo otra vez', 'bad'); vib([60, 40, 60]);
      await sleep(850);
      pw = ''; drawDots(); pwMsg('Escribe la contraseña'); pwBusy = false;
    }
  }
  async function revealFinal() {
    unlocked = true;
    const g = $('#finalGift'); g.classList.add('opened');
    $('#seeAgain').hidden = false; $('#finalHint').textContent = '¡Tu regalo está abierto! ♥';
    const r = g.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .4;
    burst(cx, cy, 140, { speed: 10 }); firework(cx, cy - 80);
    await sleep(500);
    showPhoto();
  }

  /* foto sorpresa */
  let photoSrc, photoTried = false;
  function loadImg(src) { return new Promise(res => { const im = new Image(); im.onload = () => res(src); im.onerror = () => res(null); im.src = src; }); }
  async function resolvePhoto() {
    if (photoTried) return photoSrc; photoTried = true;
    const base = ['photos/sorpresa.jpg', 'photos/sorpresa.jpeg', 'photos/sorpresa.png', 'photos/sorpresa.webp', 'photos/sorpresa.heic', 'photos/sorpresa.JPG', 'photos/sorpresa.PNG'];
    const list = [C.fotoSorpresa].concat(base).filter((v, i, a) => v && a.indexOf(v) === i);
    for (const s of list) { const ok = await loadImg(s); if (ok) { photoSrc = ok; break; } }
    return photoSrc;
  }
  async function showPhoto() {
    const src = await resolvePhoto();
    const img = $('#pImg'), ph = $('#pPh');
    if (src) { img.src = src; img.hidden = false; ph.hidden = true; } else { img.hidden = true; ph.hidden = false; }
    $('#pCap').textContent = C.textoFoto || '';
    showModal($('#photoModal'));
    vib([20, 30, 20]);
    clearInterval(fwTimer);
    let n = 0;
    const shoot = () => { firework(rand(FW * .15, FW * .85), rand(FH * .12, FH * .45)); if (Math.random() < .5) firework(rand(FW * .15, FW * .85), rand(FH * .12, FH * .45)); };
    setTimeout(shoot, 300); setTimeout(() => { rainHearts(2600); }, 600);
    fwTimer = setInterval(() => { shoot(); if (++n > 7) clearInterval(fwTimer); }, 900);
  }
  $('#pClose').addEventListener('click', () => { clearInterval(fwTimer); hideModal($('#photoModal')); });

  /* ---------------------------------------------------
     MÚSICA
     --------------------------------------------------- */
  const audio = $('#audio');
  let playlist = [], idx = -1, repeat = store.get('repeat', 'all'), shuffle = store.get('shuffle', false), errRun = 0;

  const DB = {
    _db: null,
    open() {
      if (this._db) return Promise.resolve(this._db);
      return new Promise((res, rej) => {
        if (!window.indexedDB) return rej(new Error('sin indexedDB'));
        const r = indexedDB.open('regalo-navidad', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id', autoIncrement: true });
        r.onsuccess = () => { this._db = r.result; res(r.result); };
        r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error('bloqueado'));
      });
    },
    async tx(mode, fn) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const t = db.transaction('songs', mode), rq = fn(t.objectStore('songs'));
        t.oncomplete = () => res(rq && rq.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
      });
    },
    all() { return this.tx('readonly', s => s.getAll()); },
    add(rec) { return this.tx('readwrite', s => s.add(rec)); },
    del(id) { return this.tx('readwrite', s => s.delete(id)); }
  };

  const niceName = f => String(f || '').split('/').pop().replace(/\.[a-z0-9]{2,4}$/i, '').replace(/[_-]+/g, ' ').trim() || 'Canción';
  async function loadPlaylist() {
    playlist = (C.canciones || []).filter(s => s && (s.archivo || s.file)).map(s => ({ title: s.titulo || s.title || niceName(s.archivo || s.file), artist: s.artista || s.artist || '', src: s.archivo || s.file, fixed: true }));
    try {
      const saved = await DB.all();
      (saved || []).forEach(r => playlist.push({ title: r.title, artist: 'Agregada por ti', src: URL.createObjectURL(r.blob), id: r.id }));
    } catch (e) { /* sin almacenamiento: solo sesión */ }
    renderPlaylist(); updatePill();
  }

  function fmt(t) { if (!isFinite(t)) return '0:00'; const m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + String(s).padStart(2, '0'); }
  function setPlaying(on) {
    document.body.classList.toggle('is-playing', on);
    document.body.classList.toggle('is-paused', !on);
  }
  function updatePill() {
    const s = playlist[idx] || (playlist.length ? playlist[0] : null);
    const name = s ? s.title : 'Nuestra Canción';
    const box = $('#songName'), sp = box.firstElementChild;
    sp.textContent = name;
    requestAnimationFrame(() => {
      const diff = sp.scrollWidth - box.clientWidth;
      box.classList.toggle('scroll', diff > 4); box.style.setProperty('--shift', -(diff + 12) + 'px');
    });
    $('#mpTitle').textContent = s ? s.title : 'Sin canciones todavía';
    $('#mpArtist').textContent = s ? (s.artist || 'Nuestra canción ♥') : 'Toca “Agregar canción”';
  }
  function renderPlaylist() {
    const ul = $('#mpList');
    if (!playlist.length) { ul.innerHTML = '<li class="mp-empty" style="cursor:default">Aún no hay canciones.<br>Toca <b>＋ Agregar canción</b> y elige las que quieras de tu teléfono.</li>'; return; }
    ul.innerHTML = playlist.map((s, i) =>
      `<li data-i="${i}" class="${i === idx ? 'cur' : ''}"><span class="mp-n">${i + 1}</span><span class="eq"><i></i><i></i><i></i></span>` +
      `<div class="mp-t"><b>${esc(s.title)}</b><span>${esc(s.artist || (s.fixed ? 'Nuestra lista' : ''))}</span></div>` +
      (s.fixed ? '' : `<button class="mp-del" data-del="${i}" aria-label="Quitar">✕</button>`) + '</li>').join('');
  }
  function playIndex(i) {
    if (!playlist.length) return;
    idx = (i + playlist.length) % playlist.length;
    const s = playlist[idx];
    audio.src = s.src;
    const p = audio.play();
    if (p && p.catch) p.catch(() => setPlaying(false));
    updatePill(); renderPlaylist(); mediaSession(s);
  }
  function next(auto) {
    if (!playlist.length) return;
    if (shuffle && playlist.length > 1) { let n; do { n = Math.floor(Math.random() * playlist.length); } while (n === idx); playIndex(n); }
    else playIndex(idx < 0 ? 0 : idx + 1);
  }
  function prev() {
    if (!playlist.length) return;
    if (audio.currentTime > 4) { audio.currentTime = 0; return; }
    playIndex(idx < 0 ? 0 : idx - 1);
  }
  function toggle() {
    if (!playlist.length) { openPanel(); toast('Agrega tu canción con el botón ＋'); return; }
    if (idx < 0) { playIndex(0); return; }
    if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(() => {}); } else audio.pause();
  }
  function mediaSession(s) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist || 'Nuestra Canción ♥', album: 'Descubre tu sorpresa' });
      navigator.mediaSession.setActionHandler('play', toggle); navigator.mediaSession.setActionHandler('pause', toggle);
      navigator.mediaSession.setActionHandler('nexttrack', () => next()); navigator.mediaSession.setActionHandler('previoustrack', prev);
    } catch (e) {}
  }
  audio.addEventListener('play', () => { setPlaying(true); errRun = 0; });
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('ended', () => {
    if (repeat === 'one') { audio.currentTime = 0; audio.play().catch(() => {}); }
    else if (repeat === 'off' && !shuffle && idx === playlist.length - 1) setPlaying(false);
    else next(true);
  });
  audio.addEventListener('error', () => {
    const s = playlist[idx]; if (!s) return;
    errRun++;
    toast(`No pude abrir “${s.title}”. Revisa que el archivo esté en la carpeta music`);
    if (errRun < playlist.length) setTimeout(() => next(true), 1200); else { setPlaying(false); errRun = 0; }
  });
  audio.addEventListener('timeupdate', () => {
    const d = audio.duration, t = audio.currentTime;
    $('#mpCur').textContent = fmt(t); $('#mpDur').textContent = fmt(d);
    if (isFinite(d) && d > 0 && !seeking) { const v = (t / d) * 1000; $('#mpSeek').value = v; $('#mpSeek').style.setProperty('--p', (v / 10) + '%'); }
  });
  audio.addEventListener('loadedmetadata', () => { $('#mpDur').textContent = fmt(audio.duration); });
  let seeking = false;
  const seek = $('#mpSeek');
  seek.addEventListener('input', () => { seeking = true; seek.style.setProperty('--p', (seek.value / 10) + '%'); if (isFinite(audio.duration)) $('#mpCur').textContent = fmt(audio.duration * seek.value / 1000); });
  seek.addEventListener('change', () => { if (isFinite(audio.duration)) audio.currentTime = audio.duration * seek.value / 1000; seeking = false; });

  function openPanel() { const p = $('#musicPanel'); p.classList.add('open'); p.setAttribute('aria-hidden', 'false'); }
  function closePanel() { const p = $('#musicPanel'); p.classList.remove('open'); p.setAttribute('aria-hidden', 'true'); }
  $('#pillOpen').addEventListener('click', openPanel);
  $('#pillPlay').addEventListener('click', toggle);
  $('#pillNext').addEventListener('click', () => { vib(10); if (playlist.length) next(); else openPanel(); });
  $('#mpClose').addEventListener('click', closePanel);
  $('#mpScrim').addEventListener('click', closePanel);
  $('#mpPlay').addEventListener('click', toggle);
  $('#mpNext').addEventListener('click', () => next());
  $('#mpPrev').addEventListener('click', prev);
  function paintModes() {
    $('#mpShuffle').classList.toggle('on', shuffle);
    const r = $('#mpRepeat'); r.classList.toggle('on', repeat !== 'off'); $('b', r).textContent = repeat === 'one' ? '1' : '';
  }
  $('#mpShuffle').addEventListener('click', () => { shuffle = !shuffle; store.set('shuffle', shuffle); paintModes(); toast(shuffle ? 'Aleatorio activado' : 'Aleatorio desactivado'); });
  $('#mpRepeat').addEventListener('click', () => {
    repeat = repeat === 'all' ? 'one' : repeat === 'one' ? 'off' : 'all'; store.set('repeat', repeat); paintModes();
    toast(repeat === 'all' ? 'Repetir toda la lista' : repeat === 'one' ? 'Repetir esta canción' : 'Sin repetir');
  });
  $('#mpList').addEventListener('click', async e => {
    const del = e.target.closest('[data-del]');
    if (del) {
      e.stopPropagation();
      const i = +del.dataset.del, s = playlist[i]; if (!s) return;
      try { if (s.id != null) await DB.del(s.id); } catch (er) {}
      const wasCur = i === idx; URL.revokeObjectURL(s.src); playlist.splice(i, 1);
      if (wasCur) { audio.pause(); audio.removeAttribute('src'); idx = -1; if (playlist.length) playIndex(Math.min(i, playlist.length - 1)); else setPlaying(false); }
      else if (i < idx) idx--;
      renderPlaylist(); updatePill(); toast('Canción quitada'); return;
    }
    const li = e.target.closest('li[data-i]'); if (li) playIndex(+li.dataset.i);
  });
  $('#mpAdd').addEventListener('click', () => $('#mpFile').click());
  $('#mpFile').addEventListener('change', async e => {
    const files = Array.from(e.target.files || []); e.target.value = '';
    if (!files.length) return;
    let saved = 0, first = playlist.length;
    for (const f of files) {
      const title = niceName(f.name);
      let id = null;
      try { id = await DB.add({ title, blob: f }); saved++; } catch (er) {}
      playlist.push({ title, artist: 'Agregada por ti', src: URL.createObjectURL(f), id });
    }
    renderPlaylist(); updatePill();
    toast(saved === files.length ? (files.length > 1 ? `${files.length} canciones agregadas ♥` : 'Canción agregada ♥') : 'Agregada (solo funcionará mientras la página esté abierta)');
    if (idx < 0 || audio.paused) playIndex(first);
  });

  /* ---------------------------------------------------
     ENTRADA
     --------------------------------------------------- */
  let started = false;
  function start() {
    if (started) return; started = true; vib(25);
    const ig = $('#introGift').getBoundingClientRect();
    burst(ig.left + ig.width / 2, ig.top + ig.height / 2, 130, { speed: 10 });
    $('#intro').classList.add('out'); document.body.classList.add('entered');
    if (playlist.length) playIndex(0);
    setTimeout(() => { const e = $('#intro'); e && e.remove(); }, 1000);
    setTimeout(() => { for (let i = 0; i < 3; i++) setTimeout(() => firework(rand(FW * .2, FW * .8), rand(FH * .15, FH * .4)), i * 350); }, 500);
  }

  /* ---------------------------------------------------
     INICIO
     --------------------------------------------------- */
  buildBg(); buildGarland(); snow(); floatingHearts();
  addEventListener('resize', buildGarland);
  $('#introGift').innerHTML = giftInner({ nombre: 'Para ti', icono: '❤️' });
  $('#startBtn').addEventListener('click', start);
  $('#intro').addEventListener('click', start);
  renderHistoria(); renderGifts(); renderRazones(); setupLetter(); setupFinal(); paintModes(); setPlaying(false);
  loadPlaylist();
})();
