(() => {
'use strict';

const $ = (s) => document.querySelector(s);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};
const KEY = {
  prog: (id) => 'cbn:prog:' + id,
  done: (id) => 'cbn:done:' + id,
  time: (id) => 'cbn:time:' + id,
  custom: 'cbn:custom', sound: 'cbn:sound', seen: 'cbn:howto',
};

// ---------------- 색 도우미 ----------------
const hexToRgb = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const rgbToHex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const lum = (c) => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];

// ---------------- 도형 그리기 → 칸 변환 ----------------
function makeG(ctx, pal) {
  const fillPath = (c) => { ctx.fillStyle = pal[c]; ctx.fill(); };
  const path = (p) => { ctx.beginPath(); ctx.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); };
  const rr = (x, y, w, h, r) => {
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  const clipWith = (build, fn) => { ctx.save(); build(); ctx.clip(); fn(); ctx.restore(); };
  return {
    fill(c) { ctx.fillStyle = pal[c]; ctx.fillRect(-5, -5, 110, 110); },
    rect(x, y, w, h, c) { ctx.fillStyle = pal[c]; ctx.fillRect(x, y, w, h); },
    circle(x, y, r, c) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); fillPath(c); },
    ellipse(x, y, rx, ry, c, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot * Math.PI / 180, 0, Math.PI * 2); fillPath(c); },
    poly(p, c) { path(p); ctx.closePath(); fillPath(c); },
    rrect(x, y, w, h, r, c) { rr(x, y, w, h, r); fillPath(c); },
    line(p, w, c) {
      path(p); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = pal[c]; ctx.stroke();
    },
    arc(x, y, r, a0, a1, w, c) {
      ctx.beginPath(); ctx.arc(x, y, r, a0 * Math.PI / 180, a1 * Math.PI / 180);
      ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.strokeStyle = pal[c]; ctx.stroke();
    },
    clipRect(x, y, w, h, fn) { clipWith(() => { ctx.beginPath(); ctx.rect(x, y, w, h); }, fn); },
    clipEllipse(x, y, rx, ry, fn) { clipWith(() => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }, fn); },
    clipPoly(p, fn) { clipWith(() => { path(p); ctx.closePath(); }, fn); },
  };
}

function rasterize(pic) {
  const W = pic.size, H = pic.size, R = 8, N = W * R;
  const cv = document.createElement('canvas'); cv.width = N; cv.height = N;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.save(); ctx.scale(N / 100, N / 100); pic.draw(makeG(ctx, pic.palette)); ctx.restore();
  const img = ctx.getImageData(0, 0, N, N).data;
  const keys = Object.keys(pic.palette);
  const rgb = keys.map((k) => hexToRgb(pic.palette[k]));
  const memo = new Map();
  const nearest = (r, g, b) => {
    const key = (r << 16) | (g << 8) | b;
    let v = memo.get(key);
    if (v !== undefined) return v;
    let bd = Infinity; v = 0;
    for (let i = 0; i < rgb.length; i++) {
      const c = rgb[i], d = (c[0] - r) ** 2 + (c[1] - g) ** 2 + (c[2] - b) ** 2;
      if (d < bd) { bd = d; v = i; }
    }
    memo.set(key, v); return v;
  };
  const raw = new Uint8Array(W * H), cnt = new Uint16Array(keys.length);
  for (let cy = 0; cy < H; cy++) for (let cx = 0; cx < W; cx++) {
    cnt.fill(0);
    for (let py = 1; py < R - 1; py++) for (let px = 1; px < R - 1; px++) {
      const o = ((cy * R + py) * N + cx * R + px) * 4;
      cnt[nearest(img[o], img[o + 1], img[o + 2])]++;
    }
    let best = 0; for (let i = 1; i < cnt.length; i++) if (cnt[i] > cnt[best]) best = i;
    raw[cy * W + cx] = best;
  }
  // 실제로 쓰인 색만 남기고, 같은 색은 합치기
  const palette = [], map = new Map(), hexIdx = new Map();
  const used = new Set(raw);
  keys.forEach((k, i) => {
    if (!used.has(i)) return;
    const hex = pic.palette[k].toLowerCase();
    if (!hexIdx.has(hex)) { hexIdx.set(hex, palette.length); palette.push(hex); }
    map.set(i, hexIdx.get(hex));
  });
  const data = new Uint8Array(W * H);
  for (let i = 0; i < data.length; i++) data[i] = map.get(raw[i]);
  return { w: W, h: H, palette, data };
}

// ---------------- 그림 목록 ----------------
const compiled = new Map();
function customList() { try { return JSON.parse(store.get(KEY.custom) || '[]'); } catch (e) { return []; } }
function allPics() {
  return [...customList().map((c) => ({ ...c, custom: true, cat: '내 사진' })), ...window.CBN_PICTURES];
}
function compile(pic) {
  if (compiled.has(pic.id)) return compiled.get(pic.id);
  let out;
  if (pic.custom) {
    const data = new Uint8Array(pic.w * pic.h);
    for (let i = 0; i < data.length; i++) data[i] = pic.data.charCodeAt(i) - 48;
    out = { w: pic.w, h: pic.h, palette: pic.palette.slice(), data };
  } else out = rasterize(pic);
  out.rgb = out.palette.map(hexToRgb);
  out.gray = out.rgb.map((c) => { const v = Math.round(234 + lum(c) / 255 * 19); return `rgb(${v},${v},${v})`; });
  out.thumbGray = out.rgb.map((c) => { const v = Math.round(205 + lum(c) / 255 * 45); return `rgb(${v},${v},${v})`; });
  out.light = out.rgb.map((c) => `rgb(${c.map((v) => Math.round(v * 0.5 + 255 * 0.5)).join(',')})`);
  out.ink = out.rgb.map((c) => (lum(c) > 160 ? '#2b3440' : '#ffffff'));
  compiled.set(pic.id, out);
  return out;
}
function loadPainted(id, n) {
  const arr = new Uint8Array(n), s = store.get(KEY.prog(id));
  if (s && s.length === n) for (let i = 0; i < n; i++) arr[i] = s.charCodeAt(i) - 48;
  return arr;
}
const encode = (arr) => { let s = ''; for (let i = 0; i < arr.length; i++) s += String.fromCharCode(48 + arr[i]); return s; };

// ---------------- 소리 ----------------
let actx = null, soundOn = store.get(KEY.sound) !== '0', lastPop = 0, quiet = false;
function tone(freq, dur = 0.08, type = 'sine', vol = 0.1, delay = 0) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.03);
  } catch (e) { /* ignore */ }
}
const sfx = {
  pop() { if (quiet) return; const now = performance.now(); if (now - lastPop < 45) return; lastPop = now; tone(620 + Math.random() * 260, 0.06, 'sine', 0.07); },
  wrong() { tone(180, 0.14, 'triangle', 0.09); },
  colorDone() { [660, 880, 1100].forEach((f, i) => tone(f, 0.12, 'sine', 0.08, i * 0.08)); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.09, i * 0.12)); },
  click() { tone(900, 0.04, 'sine', 0.05); },
};
function syncSound() { $('#btnSound').textContent = soundOn ? '🔊' : '🔇'; }
$('#btnSound').onclick = () => { soundOn = !soundOn; store.set(KEY.sound, soundOn ? '1' : '0'); syncSound(); sfx.click(); };
syncSound();

// ---------------- 모달 ----------------
const openModal = (id) => $('#' + id).classList.add('show');
const closeModal = (id) => $('#' + id).classList.remove('show');
document.querySelectorAll('.modal').forEach((m) => {
  m.addEventListener('click', (e) => {
    if (e.target === m && m.id !== 'complete') m.classList.remove('show');
    if (e.target.closest('[data-close]')) m.classList.remove('show');
  });
});
$('#btnHowto').onclick = () => openModal('howto');

let toastTimer = 0;
function toast(msg, ms = 1800) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

// ---------------- 갤러리 ----------------
const CATS = ['전체', '동물', '음식', '풍경', '기타', '내 사진', '완성'];
let curCat = '전체';
function renderChips() {
  const box = $('#chips'); box.innerHTML = '';
  for (const c of CATS) {
    const b = document.createElement('button');
    b.className = 'chip' + (c === curCat ? ' on' : ''); b.textContent = c;
    b.onclick = () => { curCat = c; renderChips(); renderGallery(); };
    box.appendChild(b);
  }
}
function diffOf(c) {
  const n = Math.max(c.w, c.h);
  return n <= 24 ? ['쉬움', 'easy'] : n <= 32 ? ['보통', 'mid'] : ['어려움', 'hard'];
}
function drawThumb(canvas, c, painted, full) {
  const cell = Math.max(2, Math.ceil(180 / Math.max(c.w, c.h)));
  canvas.width = c.w * cell; canvas.height = c.h * cell;
  const x = canvas.getContext('2d');
  for (let y = 0; y < c.h; y++) for (let xx = 0; xx < c.w; xx++) {
    const i = y * c.w + xx, t = c.data[i];
    x.fillStyle = full || painted[i] === t + 1 ? c.palette[t] : c.thumbGray[t];
    x.fillRect(xx * cell, y * cell, cell, cell);
  }
}
function renderGallery() {
  const wrap = $('#cards'); wrap.innerHTML = '';
  if (curCat === '전체' || curCat === '내 사진') {
    const mk = document.createElement('button');
    mk.className = 'card make-card';
    mk.innerHTML = '<span class="big">📷</span><b>내 사진으로 만들기</b><small>사진을 색칠 그림으로 바꿔요</small>';
    mk.onclick = openMaker;
    wrap.appendChild(mk);
  }
  for (const pic of allPics()) {
    const done = store.get(KEY.done(pic.id)) === '1';
    if (curCat === '완성') { if (!done) continue; } else if (curCat !== '전체' && pic.cat !== curCat) continue;
    const c = compile(pic), n = c.w * c.h, painted = loadPainted(pic.id, n);
    let ok = 0; for (let i = 0; i < n; i++) if (painted[i] === c.data[i] + 1) ok++;
    const pct = done ? 100 : Math.floor(ok / n * 100);
    const card = document.createElement('button'); card.className = 'card';
    const cv = document.createElement('canvas'); cv.className = 'thumb';
    drawThumb(cv, c, painted, done);
    card.appendChild(cv);
    const [dl, dc] = pic.custom ? [`${c.w}×${c.h}`, 'mine'] : diffOf(c);
    const meta = document.createElement('div'); meta.className = 'meta';
    meta.innerHTML = `<b></b><div class="meta-row"><span class="badge ${dc}">${dl}</span><span>${c.palette.length}색 · ${pct}%</span></div><div class="bar"><i style="width:${pct}%"></i></div>`;
    meta.querySelector('b').textContent = pic.title;
    card.appendChild(meta);
    if (done) { const d = document.createElement('span'); d.className = 'done-mark'; d.textContent = '🏅'; card.appendChild(d); }
    if (pic.custom) {
      const del = document.createElement('span'); del.className = 'del'; del.textContent = '🗑'; del.title = '지우기';
      del.onclick = (e) => {
        e.stopPropagation();
        if (!confirm(`'${pic.title}' 그림을 지울까요?`)) return;
        store.set(KEY.custom, JSON.stringify(customList().filter((p) => p.id !== pic.id)));
        [KEY.prog, KEY.done, KEY.time].forEach((k) => store.del(k(pic.id)));
        compiled.delete(pic.id); renderGallery();
      };
      card.appendChild(del);
    }
    card.onclick = () => { sfx.click(); openPic(pic.id); };
    wrap.appendChild(card);
  }
  if (curCat === '완성' && !wrap.children.length) {
    wrap.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#8a94a0;font-size:17px;margin-top:40px">아직 완성한 그림이 없어요. 하나 골라서 칠해볼까요? 🖍</p>';
  }
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
}

// ---------------- 색칠 상태 ----------------
let P = null;
let fillMode = false, panMode = false;
let saveTimer = 0;

function openPic(id) {
  const pic = allPics().find((p) => p.id === id);
  if (!pic) return;
  const c = compile(pic), n = c.w * c.h, painted = loadPainted(id, n);
  const counts = new Array(c.palette.length).fill(0), left = counts.slice();
  let ok = 0;
  for (let i = 0; i < n; i++) { const t = c.data[i]; counts[t]++; if (painted[i] === t + 1) ok++; else left[t]++; }
  P = { id, pic, c, w: c.w, h: c.h, data: c.data, painted, counts, left, ok, n, sel: 0, startTs: Date.now(), finished: ok === n };
  const first = left.findIndex((v) => v > 0);
  P.sel = first < 0 ? 0 : first;
  setTool(null);
  $('#pTitle').textContent = pic.title;
  showScreen('play');
  buildPalette();
  resize(); fitView(); updateProgress();
  if (P.finished) setTimeout(() => showComplete(false), 250);
  else if (P.ok === 0) toast('아래에서 색을 고르고 같은 번호 칸을 칠해요 🖌', 2600);
}

function saveNow() {
  if (!P) return;
  clearTimeout(saveTimer);
  if (!store.set(KEY.prog(P.id), encode(P.painted))) toast('저장 공간이 부족해요 😢');
}
const saveSoon = () => { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 400); };
function addTime() {
  if (!P) return;
  const prev = +store.get(KEY.time(P.id)) || 0;
  store.set(KEY.time(P.id), String(prev + Math.min(Date.now() - P.startTs, 6 * 3600e3)));
  P.startTs = Date.now();
}
function leave() {
  if (P) { saveNow(); addTime(); }
  P = null; showScreen('gallery'); renderGallery();
}
$('#btnBack').onclick = () => { sfx.click(); leave(); };
window.addEventListener('pagehide', () => { if (P) { saveNow(); addTime(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && P) { saveNow(); addTime(); } });

function buildPalette() {
  const box = $('#palette'); box.innerHTML = '';
  P.c.palette.forEach((hex, k) => {
    const b = document.createElement('button');
    b.className = 'sw'; b.dataset.k = k;
    b.innerHTML = `<span style="background:${hex};color:${P.c.ink[k]}"></span>`;
    b.onclick = () => selectColor(k, true);
    box.appendChild(b);
    updateSwatch(k);
  });
  selectColor(P.sel, false);
}
function updateSwatch(k) {
  const b = $('#palette').children[k]; if (!b) return;
  const pct = P.counts[k] ? (P.counts[k] - P.left[k]) / P.counts[k] * 100 : 100;
  b.style.setProperty('--p', pct.toFixed(1));
  b.classList.toggle('done', P.left[k] === 0);
  b.firstChild.textContent = P.left[k] === 0 ? '✓' : String(k + 1);
  b.title = `${k + 1}번 색 · 남은 칸 ${P.left[k]}`;
}
function selectColor(k, user) {
  P.sel = k;
  [...$('#palette').children].forEach((b, i) => b.classList.toggle('sel', i === k));
  const el = $('#palette').children[k];
  if (el) el.scrollIntoView({ behavior: user ? 'smooth' : 'auto', inline: 'center', block: 'nearest' });
  if (user) { sfx.click(); if (P.left[k] === 0) toast(`${k + 1}번 색은 다 칠했어요 ✓`); }
  dirty();
}
function updateProgress() {
  const pct = Math.floor(P.ok / P.n * 100);
  $('#pPct').textContent = pct + '%';
  $('#pBar').style.width = (P.ok / P.n * 100) + '%';
}

function setTool(t) {
  fillMode = t === 'fill' ? !fillMode : false;
  panMode = t === 'pan' ? !panMode : false;
  $('#tFill').classList.toggle('on', fillMode);
  $('#tPan').classList.toggle('on', panMode);
}
$('#tFill').onclick = () => { setTool('fill'); sfx.click(); if (fillMode) toast('🪣 이어진 같은 번호 칸을 한 번에 칠해요'); };
$('#tPan').onclick = () => { setTool('pan'); sfx.click(); if (panMode) toast('✋ 한 손가락으로 그림을 움직여요'); };
$('#tReset').onclick = () => {
  if (!P || !confirm('이 그림을 처음부터 다시 칠할까요?')) return;
  resetPic();
};
function resetPic() {
  P.painted.fill(0); P.ok = 0; P.finished = false;
  P.left = P.counts.slice();
  store.del(KEY.done(P.id)); store.del(KEY.time(P.id)); P.startTs = Date.now();
  saveNow(); P.c.palette.forEach((_, k) => updateSwatch(k));
  selectColor(0, false); updateProgress(); fitView();
}

// 칸 하나 칠하기. tap=true 이면 틀린 색도 칠해짐(흐리게 표시)
function paintCell(i, tap) {
  const t = P.data[i], p = P.painted[i];
  if (p === t + 1) return false;
  if (t === P.sel) {
    P.painted[i] = t + 1; P.left[t]--; P.ok++;
    sfx.pop(); dirty(); saveSoon();
    if (P.left[t] === 0) onColorDone(t); else updateSwatch(t);
    updateProgress();
    return true;
  }
  if (tap && p !== P.sel + 1) {
    P.painted[i] = P.sel + 1; sfx.wrong(); dirty(); saveSoon();
    if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) { /* ignore */ }
  }
  return false;
}
function floodFill(i0) {
  const t = P.data[i0];
  if (t !== P.sel) { paintCell(i0, true); return; }
  const seen = new Uint8Array(P.n), stack = [i0]; seen[i0] = 1;
  let changed = 0;
  quiet = true;
  while (stack.length) {
    const i = stack.pop();
    if (paintCell(i, false)) changed++;
    const x = i % P.w, y = (i / P.w) | 0;
    const nb = [];
    if (x > 0) nb.push(i - 1); if (x < P.w - 1) nb.push(i + 1);
    if (y > 0) nb.push(i - P.w); if (y < P.h - 1) nb.push(i + P.w);
    for (const j of nb) if (!seen[j] && P.data[j] === t) { seen[j] = 1; stack.push(j); }
  }
  quiet = false;
  if (changed && !P.finished) tone(520, 0.2, 'triangle', 0.09);
}
function onColorDone(t) {
  updateSwatch(t);
  if (P.ok === P.n) { complete(); return; }
  sfx.colorDone();
  toast(`${t + 1}번 색 완성! 🎉`);
  let next = -1;
  for (let d = 1; d <= P.left.length; d++) { const k = (t + d) % P.left.length; if (P.left[k] > 0) { next = k; break; } }
  if (next >= 0) selectColor(next, false);
}
function complete() {
  P.finished = true; saveNow(); addTime();
  store.set(KEY.done(P.id), '1');
  sfx.win();
  setTimeout(() => showComplete(true), 350);
}

// ---------------- 캔버스 ----------------
const cv = $('#board'), ctx = cv.getContext('2d');
const view = { s: 10, ox: 0, oy: 0, min: 2, max: 80 };
let cw = 0, ch = 0, dpr = 1, needDraw = false, flash = null;
const dirty = () => { if (!needDraw) { needDraw = true; requestAnimationFrame(draw); } };

function resize() {
  const r = $('#stage').getBoundingClientRect();
  const pw = cw, ph = ch;
  cw = r.width; ch = r.height; dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
  cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
  if (P && pw && ph) { view.ox += (cw - pw) / 2; view.oy += (ch - ph) / 2; limits(); clampView(); }
  dirty();
}
window.addEventListener('resize', () => { if (P) resize(); });
function limits() {
  const fit = Math.min(cw / P.w, ch / P.h) * 0.94;
  view.min = fit * 0.6; view.max = Math.max(fit * 2, 70);
  return fit;
}
function fitView() {
  const s = limits();
  view.s = s; view.ox = (cw - P.w * s) / 2; view.oy = (ch - P.h * s) / 2; dirty();
}
function clampView() {
  const gw = P.w * view.s, gh = P.h * view.s, m = 80;
  view.ox = Math.min(cw - m, Math.max(m - gw, view.ox));
  view.oy = Math.min(ch - m, Math.max(m - gh, view.oy));
}
function zoomAt(px, py, f) {
  const ns = Math.max(view.min, Math.min(view.max, view.s * f));
  const gx = (px - view.ox) / view.s, gy = (py - view.oy) / view.s;
  view.s = ns; view.ox = px - gx * ns; view.oy = py - gy * ns; clampView(); dirty();
}
let anim = 0;
function animateTo(s, cx, cy, dur = 450) {
  cancelAnimationFrame(anim);
  const s0 = view.s, gx0 = (cw / 2 - view.ox) / s0, gy0 = (ch / 2 - view.oy) / s0, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
    const ss = s0 + (s - s0) * e, gx = gx0 + (cx - gx0) * e, gy = gy0 + (cy - gy0) * e;
    view.s = ss; view.ox = cw / 2 - gx * ss; view.oy = ch / 2 - gy * ss; dirty();
    if (k < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}
$('#zIn').onclick = () => zoomAt(cw / 2, ch / 2, 1.5);
$('#zOut').onclick = () => zoomAt(cw / 2, ch / 2, 1 / 1.5);
$('#zFit').onclick = () => { const fit = limits(); animateTo(fit, P.w / 2, P.h / 2); };

function draw() {
  needDraw = false;
  if (!P) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#e8edf2'; ctx.fillRect(0, 0, cw, ch);
  const { s, ox, oy } = view, { w, h, data, painted, c } = P, sel = P.sel;
  const x0 = Math.max(0, Math.floor(-ox / s)), x1 = Math.min(w - 1, Math.floor((cw - ox) / s));
  const y0 = Math.max(0, Math.floor(-oy / s)), y1 = Math.min(h - 1, Math.floor((ch - oy) / s));
  ctx.save();
  ctx.shadowColor = 'rgba(30,40,60,.18)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#fff'; ctx.fillRect(ox, oy, w * s, h * s);
  ctx.restore();
  if (x1 < x0 || y1 < y0) return;
  const showNum = s >= 13 && !P.finished, hl = '#c2cbd4';
  // 1) 칠하지 않은 칸
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * w + x, t = data[i], p = painted[i];
    if (p === t + 1) continue;
    ctx.fillStyle = p ? c.light[p - 1] : t === sel ? hl : c.gray[t];
    ctx.fillRect(ox + x * s, oy + y * s, s + 0.5, s + 0.5);
  }
  // 2) 격자선
  if (s >= 9 && !P.finished) {
    ctx.beginPath();
    for (let x = x0; x <= x1 + 1; x++) { const X = Math.round(ox + x * s) + 0.5; ctx.moveTo(X, oy + y0 * s); ctx.lineTo(X, oy + (y1 + 1) * s); }
    for (let y = y0; y <= y1 + 1; y++) { const Y = Math.round(oy + y * s) + 0.5; ctx.moveTo(ox + x0 * s, Y); ctx.lineTo(ox + (x1 + 1) * s, Y); }
    ctx.strokeStyle = 'rgba(60,72,88,.16)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // 3) 맞게 칠한 칸
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * w + x, t = data[i];
    if (painted[i] !== t + 1) continue;
    ctx.fillStyle = c.palette[t];
    ctx.fillRect(ox + x * s - 0.25, oy + y * s - 0.25, s + 0.75, s + 0.75);
  }
  // 4) 번호
  if (showNum) {
    const fs = Math.min(26, Math.floor(s * 0.5));
    ctx.font = `600 ${fs}px system-ui, -apple-system, 'Malgun Gothic', sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * w + x, t = data[i], p = painted[i];
      if (p === t + 1) continue;
      ctx.fillStyle = p ? '#b3261e' : t === sel ? '#1f2d3a' : '#97a1ab';
      ctx.fillText(String(t + 1), ox + (x + 0.5) * s, oy + (y + 0.54) * s);
    }
  }
  // 5) 찾기 표시
  if (flash) {
    const k = (performance.now() - flash.t0) / 1600;
    if (k >= 1) flash = null;
    else {
      const x = flash.i % w, y = (flash.i / w) | 0, r = s * (0.9 + 0.5 * Math.abs(Math.sin(k * Math.PI * 3)));
      ctx.beginPath(); ctx.arc(ox + (x + 0.5) * s, oy + (y + 0.5) * s, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(224,57,43,${1 - k * 0.6})`; ctx.lineWidth = 3.5; ctx.stroke();
      dirty();
    }
  }
}

// ---------------- 찾기 ----------------
$('#tHint').onclick = () => {
  if (!P || P.finished) return;
  if (P.left[P.sel] === 0) {
    const k = P.left.findIndex((v) => v > 0);
    if (k < 0) return; selectColor(k, false);
  }
  const cx = (cw / 2 - view.ox) / view.s, cy = (ch / 2 - view.oy) / view.s;
  let best = -1, bd = Infinity;
  for (let i = 0; i < P.n; i++) {
    if (P.data[i] !== P.sel || P.painted[i] === P.sel + 1) continue;
    const d = ((i % P.w) + 0.5 - cx) ** 2 + (((i / P.w) | 0) + 0.5 - cy) ** 2;
    if (d < bd) { bd = d; best = i; }
  }
  if (best < 0) return;
  sfx.click();
  const target = Math.min(view.max, Math.max(view.s, 30));
  animateTo(target, (best % P.w) + 0.5, ((best / P.w) | 0) + 0.5);
  flash = { i: best, t0: performance.now() + 300 }; dirty();
  toast(`${P.sel + 1}번 칸이 ${P.left[P.sel]}개 남았어요`);
};

// ---------------- 입력 ----------------
const ptrs = new Map();
let gest = null, spaceDown = false;
const local = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
function cellAt(pt) {
  const x = Math.floor((pt.x - view.ox) / view.s), y = Math.floor((pt.y - view.oy) / view.s);
  if (x < 0 || y < 0 || x >= P.w || y >= P.h) return -1;
  return y * P.w + x;
}
function beginPaint(pt) {
  if (P.finished) { gest = { type: 'none' }; return; }
  const i = cellAt(pt);
  if (fillMode) { if (i >= 0) floodFill(i); gest = { type: 'none' }; return; }
  if (i >= 0) paintCell(i, true);
  gest = { type: 'paint', last: pt };
}
function paintTo(pt) {
  const a = gest.last, dx = pt.x - a.x, dy = pt.y - a.y;
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (view.s * 0.4)));
  for (let k = 1; k <= steps && P; k++) {
    const i = cellAt({ x: a.x + dx * k / steps, y: a.y + dy * k / steps });
    if (i >= 0) paintCell(i, false);
  }
  if (gest) gest.last = pt;
}
function startPinch() {
  if (gest && gest.timer) clearTimeout(gest.timer);
  const [a, b] = [...ptrs.values()];
  gest = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, s: view.s, ox: view.ox, oy: view.oy };
}
cv.addEventListener('pointerdown', (e) => {
  if (!P) return;
  cancelAnimationFrame(anim);
  try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  const pt = local(e); ptrs.set(e.pointerId, pt);
  if (ptrs.size === 2) { startPinch(); return; }
  if (ptrs.size > 2) return;
  if ((e.pointerType === 'mouse' && e.button !== 0) || panMode || spaceDown) { gest = { type: 'pan', last: pt }; return; }
  if (e.pointerType === 'mouse') { beginPaint(pt); return; }
  // 터치: 두 번째 손가락이 올 수 있으니 잠깐 기다림
  gest = { type: 'pending', start: pt, last: pt, timer: setTimeout(() => {
    if (gest && gest.type === 'pending') { const cur = gest.last; beginPaint(gest.start); if (gest && gest.type === 'paint') paintTo(cur); }
  }, 90) };
});
cv.addEventListener('pointermove', (e) => {
  if (!P || !ptrs.has(e.pointerId)) return;
  const pt = local(e); ptrs.set(e.pointerId, pt);
  if (!gest) return;
  if (gest.type === 'pinch' && ptrs.size >= 2) {
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const ns = Math.max(view.min, Math.min(view.max, gest.s * d / gest.d));
    const gx = (gest.mx - gest.ox) / gest.s, gy = (gest.my - gest.oy) / gest.s;
    view.s = ns; view.ox = mx - gx * ns; view.oy = my - gy * ns; clampView(); dirty();
  } else if (gest.type === 'pan') {
    view.ox += pt.x - gest.last.x; view.oy += pt.y - gest.last.y; gest.last = pt; clampView(); dirty();
  } else if (gest.type === 'paint') {
    paintTo(pt);
  } else if (gest.type === 'pending') {
    gest.last = pt;
    if (Math.hypot(pt.x - gest.start.x, pt.y - gest.start.y) > 14) {
      clearTimeout(gest.timer); beginPaint(gest.start); if (gest && gest.type === 'paint') paintTo(pt);
    }
  }
});
function endPointer(e) {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId);
  if (!gest) return;
  if (gest.type === 'pending') { clearTimeout(gest.timer); if (P && e.type === 'pointerup') beginPaint(gest.start); }
  if (ptrs.size === 0) gest = null;
  else if (gest && gest.type === 'pinch' && ptrs.size < 2) gest = { type: 'none' };
}
cv.addEventListener('pointerup', endPointer);
cv.addEventListener('pointercancel', endPointer);
cv.addEventListener('contextmenu', (e) => e.preventDefault());
cv.addEventListener('wheel', (e) => {
  if (!P) return;
  e.preventDefault();
  const pt = local(e);
  if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) zoomAt(pt.x, pt.y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)));
  else { view.ox -= e.deltaX; clampView(); dirty(); }
}, { passive: false });
window.addEventListener('keydown', (e) => {
  if (!P || e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') { spaceDown = true; e.preventDefault(); }
  else if (e.key === '+' || e.key === '=') zoomAt(cw / 2, ch / 2, 1.4);
  else if (e.key === '-') zoomAt(cw / 2, ch / 2, 1 / 1.4);
  else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const n = P.c.palette.length; selectColor((P.sel + (e.key === 'ArrowRight' ? 1 : n - 1)) % n, true);
  }
});
window.addEventListener('keyup', (e) => { if (e.code === 'Space') spaceDown = false; });

// ---------------- 완성 ----------------
function renderFull(canvas, cell) {
  const { w, h, data, c } = P;
  canvas.width = w * cell; canvas.height = h * cell;
  const x = canvas.getContext('2d');
  for (let i = 0; i < data.length; i++) { x.fillStyle = c.palette[data[i]]; x.fillRect((i % w) * cell, ((i / w) | 0) * cell, cell, cell); }
}
function fmtTime(ms) {
  const sec = Math.round(ms / 1000), m = Math.floor(sec / 60), s = sec % 60;
  return m >= 60 ? `${Math.floor(m / 60)}시간 ${m % 60}분` : m ? `${m}분 ${s}초` : `${s}초`;
}
function showComplete(celebrate) {
  if (!P) return;
  const canvas = $('#cCanvas'), cell = Math.max(2, Math.ceil(300 / Math.max(P.w, P.h)));
  const { w, h, data, c } = P;
  canvas.width = w * cell; canvas.height = h * cell;
  const x = canvas.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, canvas.width, canvas.height);
  const order = [...data.keys()].sort((a, b) => data[a] - data[b] || a - b);
  const t0 = performance.now(), dur = celebrate ? 1800 : 900;
  let shown = 0;
  const step = (now) => {
    const upto = Math.min(order.length, Math.floor((now - t0) / dur * order.length));
    for (; shown < upto; shown++) { const i = order[shown]; x.fillStyle = c.palette[data[i]]; x.fillRect((i % w) * cell, ((i / w) | 0) * cell, cell, cell); }
    if (shown < order.length) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  const time = +store.get(KEY.time(P.id)) || 0;
  $('#cTitle').textContent = celebrate ? '🎉 완성했어요!' : `🏅 ${P.pic.title}`;
  $('#cInfo').textContent = `${P.n.toLocaleString()}칸 · ${c.palette.length}가지 색` + (time > 1000 ? ` · 걸린 시간 ${fmtTime(time)}` : '');
  openModal('complete');
  if (celebrate) confetti();
}
$('#cHome').onclick = () => { closeModal('complete'); leave(); };
$('#cAgain').onclick = () => { closeModal('complete'); resetPic(); };
$('#cSave').onclick = () => {
  const cnv = document.createElement('canvas');
  renderFull(cnv, Math.max(8, Math.ceil(800 / Math.max(P.w, P.h))));
  const a = document.createElement('a');
  a.download = `${P.pic.title}.png`; a.href = cnv.toDataURL('image/png'); a.click();
};
function confetti() {
  const box = $('#confetti'), cols = ['#ff6a45', '#ffd54f', '#4cc38a', '#4ea8ff', '#b06ee8', '#ff80ab'];
  for (let k = 0; k < 90; k++) {
    const i = document.createElement('i');
    i.style.left = Math.random() * 100 + 'vw';
    i.style.background = cols[k % cols.length];
    i.style.animationDuration = 2 + Math.random() * 2 + 's';
    i.style.animationDelay = Math.random() * 0.6 + 's';
    i.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(i);
  }
  setTimeout(() => { box.innerHTML = ''; }, 5000);
}

// ---------------- 내 사진으로 만들기 ----------------
let makerImg = null;
function openMaker() {
  makerImg = null;
  $('#drop').classList.remove('has'); $('#mPreview').removeAttribute('src');
  $('#mFile').value = ''; $('#mName').value = ''; $('#mMake').disabled = true;
  $('#mMake').textContent = '만들기 ✨';
  openModal('maker');
}
$('#mFile').addEventListener('change', () => {
  const f = $('#mFile').files[0]; if (!f) return;
  const url = URL.createObjectURL(f), img = new Image();
  img.onload = () => {
    makerImg = img; $('#mPreview').src = url; $('#drop').classList.add('has'); $('#mMake').disabled = false;
    if (!$('#mName').value) $('#mName').value = f.name.replace(/\.[^.]+$/, '').slice(0, 14);
  };
  img.onerror = () => alert('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.');
  img.src = url;
});
function downscale(img, w, h) {
  let src = img, sw = img.naturalWidth, sh = img.naturalHeight;
  while (sw / 2 >= w * 2 && sh / 2 >= h * 2) {
    const c = document.createElement('canvas'); c.width = Math.round(sw / 2); c.height = Math.round(sh / 2);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height);
    src = c; sw = c.width; sh = c.height;
  }
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const x = out.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
  x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h);
  return x.getImageData(0, 0, w, h).data;
}
function kmeans(px, n, k) {
  let seed = 20261207;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const C = new Float32Array(k * 3), dist = new Float32Array(n).fill(Infinity);
  const d2 = (i, c) => (px[i * 3] - C[c * 3]) ** 2 + (px[i * 3 + 1] - C[c * 3 + 1]) ** 2 + (px[i * 3 + 2] - C[c * 3 + 2]) ** 2;
  const first = Math.floor(rnd() * n); C.set(px.subarray(first * 3, first * 3 + 3), 0);
  for (let c = 1; c < k; c++) {
    let sum = 0;
    for (let i = 0; i < n; i++) { const d = d2(i, c - 1); if (d < dist[i]) dist[i] = d; sum += dist[i]; }
    let r = rnd() * sum, pick = n - 1;
    for (let i = 0; i < n; i++) { r -= dist[i]; if (r <= 0) { pick = i; break; } }
    C.set(px.subarray(pick * 3, pick * 3 + 3), c * 3);
  }
  const asg = new Uint8Array(n);
  for (let it = 0; it < 16; it++) {
    let moved = 0;
    for (let i = 0; i < n; i++) {
      let best = 0, bd = Infinity;
      for (let c = 0; c < k; c++) { const d = d2(i, c); if (d < bd) { bd = d; best = c; } }
      if (asg[i] !== best) { asg[i] = best; moved++; }
    }
    const sum = new Float64Array(k * 3), cnt = new Uint32Array(k);
    for (let i = 0; i < n; i++) { const c = asg[i]; cnt[c]++; sum[c * 3] += px[i * 3]; sum[c * 3 + 1] += px[i * 3 + 1]; sum[c * 3 + 2] += px[i * 3 + 2]; }
    for (let c = 0; c < k; c++) if (cnt[c]) for (let j = 0; j < 3; j++) C[c * 3 + j] = sum[c * 3 + j] / cnt[c];
    if (it > 0 && moved === 0) break;
  }
  return { C, asg };
}
$('#mMake').onclick = () => {
  if (!makerImg) return;
  const btn = $('#mMake'); btn.disabled = true; btn.textContent = '만드는 중… 🎨';
  setTimeout(() => {
    try {
      const size = +$('#mSize').value, k = +$('#mColors').value;
      const ar = makerImg.naturalWidth / makerImg.naturalHeight;
      const w = ar >= 1 ? size : Math.max(12, Math.round(size * ar));
      const h = ar >= 1 ? Math.max(12, Math.round(size / ar)) : size;
      const img = downscale(makerImg, w, h), n = w * h, px = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { px[i * 3] = img[i * 4]; px[i * 3 + 1] = img[i * 4 + 1]; px[i * 3 + 2] = img[i * 4 + 2]; }
      const { C, asg } = kmeans(px, n, k);
      const used = [...new Set(asg)].map((c) => ({ c, rgb: [C[c * 3], C[c * 3 + 1], C[c * 3 + 2]] }));
      used.sort((a, b) => lum(b.rgb) - lum(a.rgb));
      const remap = new Map(); const palette = [];
      used.forEach((u) => {
        const hex = rgbToHex(u.rgb);
        let idx = palette.indexOf(hex);
        if (idx < 0) { idx = palette.length; palette.push(hex); }
        remap.set(u.c, idx);
      });
      let data = ''; for (let i = 0; i < n; i++) data += String.fromCharCode(48 + remap.get(asg[i]));
      const list = customList(), id = 'my' + Date.now().toString(36);
      const title = ($('#mName').value.trim() || `내 그림 ${list.length + 1}`).slice(0, 14);
      list.unshift({ id, title, w, h, palette, data });
      if (!store.set(KEY.custom, JSON.stringify(list))) { alert('저장 공간이 부족해요. 내 사진 그림을 몇 개 지워 주세요.'); btn.disabled = false; btn.textContent = '만들기 ✨'; return; }
      closeModal('maker'); openPic(id);
    } catch (err) {
      alert('그림을 만들지 못했어요: ' + err.message);
      btn.disabled = false; btn.textContent = '만들기 ✨';
    }
  }, 30);
};

// ---------------- 시작 ----------------
renderChips();
renderGallery();
if (!store.get(KEY.seen)) { openModal('howto'); store.set(KEY.seen, '1'); }
})();
