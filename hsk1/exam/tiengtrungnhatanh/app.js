/* Luyện HSK 1 – ứng dụng tĩnh, chạy được khi mở thẳng index.html */
var HSK1 = (function () {
  'use strict';
  var G = window.HSKGrade, app = document.getElementById('app'), KEY = 'hsk1-v2', DATA = {}, wait = {}, api = { index: [] };
  var ST = read(), L = null, S = null, tab = 0, warn = false;
  function read() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.les) return s; } catch (e) { } return { set: { pm: 'new', k: 1 }, les: {}, last: 0 }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); return true; } catch (e) { return false; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /* {字|zì} -> ruby; từ đã học ở bài trước mang lớp k */
  function R(h) { return String(h == null ? '' : h).replace(/\{([^|{}]*)\|([^}]*)\}/g, function (_, w, p) { return '<ruby' + (known[w] ? ' class="k"' : '') + '>' + w + '<rt>' + p + '</rt></ruby>'; }); }
  function raw(h) { return G.plain(h); }
  var known = {};
  function setKnown(n) { known = {}; api.index.forEach(function (x) { if (x.no < n) x.vocab.forEach(function (w) { known[w] = 1; }); }); }
  /* xáo trộn có hạt giống: cùng lượt làm bài thì thứ tự giữ nguyên */
  function rng(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function perm(n, key) { var r = rng(S.seed + '|' + key), a = [], i, j, t; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fresh() { return { seed: Math.random().toString(36).slice(2, 10), ans: {}, own: {}, done: {}, retry: {}, tab: 0 }; }
  function lesson(n) { var x = ST.les[n]; if (!x) x = ST.les[n] = { best: null, cur: fresh() }; return x; }
  function each(sec, f) { sec.ex.forEach(function (e) { e.items.forEach(function (it) { f(it, e); }); }); }

  /* ---------- chấm ---------- */
  function has(it) { var a = S.ans[it.id]; return a !== undefined && a !== '' && !(Array.isArray(a) && !a.length); }
  function check(it) {
    var a = S.ans[it.id], r;
    if (!has(it)) return { st: 'none' };
    if (it.t === 'mcq' || it.t === 'tf') r = { st: a === it.a ? 'ok' : 'bad' };
    else if (it.t === 'bank') r = { st: a === it.a ? 'ok' : 'bad' };
    else if (it.t === 'type') r = { st: it.a.some(function (x) { return G.norm(x) === G.norm(a); }) ? 'ok' : 'bad' };
    else if (it.t === 'order') r = { st: a.length === it.tk.length && it.acc.indexOf(a.map(function (i) { return it.tv[i]; }).join('')) >= 0 ? 'ok' : 'bad' };
    else if (it.t === 'para') r = G.para(it, a);
    else r = G.write(it, a);
    if (r.st === 'near' && S.own[it.id] !== undefined) r.self = S.own[it.id] ? 'ok' : 'bad';
    return r;
  }
  function good(r) { return r.st === 'ok' || r.self === 'ok'; }
  function tally(sec) { var ok = 0, n = 0, d = 0; each(sec, function (it) { n++; if (has(it)) d++; if (good(check(it))) ok++; }); return { ok: ok, n: n, d: d }; }
  function total() { var t = { ok: 0, n: 0, d: 0, g: 0 }; L.sections.forEach(function (s) { var x = tally(s); t.n += x.n; t.d += x.d; if (S.done[s.num]) { t.ok += x.ok; t.g++; } }); return t; }
  /* Điểm của bài là điểm nộp lần đầu của từng phần (S.first), nên làm lại câu sai không làm tăng điểm và không làm mất kết quả */
  function firstOk(s) { var f = S.first && S.first[s.num]; return f === undefined || f === null ? tally(s).ok : f; }
  function mark(s) { if (!S.first) S.first = {}; if (!S.retry[s.num]) S.first[s.num] = tally(s).ok; }
  function pending() { return L.sections.filter(function (s) { return !S.done[s.num]; }); }
  function score() { var ok = 0, n = 0; L.sections.forEach(function (s) { ok += firstOk(s); n += tally(s).n; }); return Math.round(100 * ok / n); }
  function record() {
    var x = lesson(L.no), p;
    if (pending().length) return;
    p = score();
    if (S.logged !== p) { if (x.best == null || p > x.best) x.best = p; x.last = p; S.logged = p; }
  }

  /* ---------- âm thanh: một trình phát, chỉ tải khi bấm ---------- */
  var au = null, auBtn = null, rate = 1;
  function play(f, btn, slow) {
    if (!au) { au = new Audio(); au.preload = 'none'; au.addEventListener('ended', stopUI); au.addEventListener('error', function () { if (auBtn) { auBtn.classList.remove('on'); say(auBtn, 'Không tải được âm thanh.'); } }); }
    if (auBtn === btn && !au.paused) { au.pause(); stopUI(); return; }
    stopUI(); auBtn = btn; btn.classList.add('on'); say(btn, '');
    if (au.getAttribute('src') !== 'audio/' + f) au.src = 'audio/' + f;
    au.currentTime = 0; rate = slow ? 0.75 : 1; au.defaultPlaybackRate = rate; au.playbackRate = rate;
    var p = au.play(); if (p) p.catch(function () { stopUI(); });
  }
  function say(b, t) { var p = b.closest('.au'); p = p && p.querySelector('.msg'); if (p) p.textContent = t; }
  function stopUI() { if (auBtn) auBtn.classList.remove('on'); }
  function halt() { if (au) au.pause(); stopUI(); }
  function auHTML(f) { return '<div class="au"><button type="button" class="play" data-au="' + f + '"><i></i>Nghe</button><button type="button" class="play slow" data-au="' + f + '" data-slow="1"><i></i>Chậm</button><span class="msg" role="status"></span></div>'; }

  /* ---------- từng loại câu ---------- */
  function item(it, e, no, g) {
    var r = g ? check(it) : null, a = S.ans[it.id], h = '', cls = r ? (good(r) ? ' ok' : r.st === 'near' && !r.self ? ' near' : ' bad') : '';
    h += '<li class="q' + cls + (it.hide && !g ? ' hidepy' : '') + '" id="q-' + it.id.replace('.', '-') + '"><div class="no">' + no + '</div><div class="bd">';
    if (it.au) h += auHTML(it.au);
    if (it.t !== 'order' || it.gloss) h += '<div class="qt">' + (it.t === 'order' ? '' : R(it.q).replace(/_{3,}/, '<span class="blank">' + (it.t === 'bank' && a ? esc(a) : '　　') + '</span>')) + (it.gloss ? '<small>' + (it.t === 'order' ? '' : it.t === 'type' || it.hide ? ' – ' : ' ') + it.gloss + '</small>' : '') + '</div>';
    if (it.t === 'mcq') h += opts(it, a, g);
    else if (it.t === 'tf') h += '<div class="opts two">' + [true, false].map(function (v) { return opt(it, v, v ? 'Đúng' : 'Sai', a, g, 'lat'); }).join('') + '</div>';
    else if (it.t === 'bank') h += '<select data-q="' + it.id + '" aria-label="Chọn đáp án câu ' + no + '"' + (g ? ' disabled' : '') + '><option value="">Chọn…</option>' + perm(e.bv.length, 'b' + e.items[0].id).map(function (i) { return '<option value="' + esc(e.bv[i]) + '"' + (a === e.bv[i] ? ' selected' : '') + '>' + esc(e.bv[i]) + '</option>'; }).join('') + '</select>';
    else if (it.t === 'type') h += '<input type="text" lang="zh" autocomplete="off" autocapitalize="off" spellcheck="false" data-q="' + it.id + '" aria-label="Viết chữ Hán câu ' + no + '" value="' + esc(a || '') + '"' + (g ? ' disabled' : '') + '>';
    else if (it.t === 'order') h += order(it, a || [], g, no);
    else h += (it.hint && !g ? '<div class="hint">' + R(it.hint) + '</div>' : '') + '<textarea lang="zh" rows="' + (it.t === 'para' ? 4 : 1) + '" spellcheck="false" data-q="' + it.id + '" aria-label="Trả lời câu ' + no + '"' + (g ? ' disabled' : '') + '>' + esc(a || '') + '</textarea>';
    if (g) h += feedback(it, r);
    return h + '</div></li>';
  }
  function opt(it, v, html, a, g, cls) {
    var c = g ? (v === it.a ? ' right' : v === a ? ' wrong' : '') : '';
    return '<label class="opt ' + (cls || '') + c + '"><input type="radio" name="' + it.id + '" data-q="' + it.id + '" value="' + v + '"' + (a === v ? ' checked' : '') + (g ? ' disabled' : '') + '><span>' + html + (g && v === it.a ? '<b class="tag">đáp án</b>' : '') + '</span></label>';
  }
  function opts(it, a, g) {
    var lat = it.lat || it.hide || !/[\u4e00-\u9fff]/.test(it.o.join(''));
    return '<div class="opts' + (it.pic ? ' pics' : it.o.length > 3 ? ' two' : '') + (it.noruby && !g ? ' hidepy' : '') + '">' + perm(it.o.length, it.id).map(function (i) {
      var o = it.o[i];
      return opt(it, i, it.pic ? '<span class="tile" role="img" aria-label="' + (g ? esc(o[0]) : 'Tranh') + '" style="background-image:url(assets/tranh-' + pad(L.no) + '.webp);background-position:' + o[1] + '"></span>' + (g ? '<em>' + esc(o[0]) + '</em>' : '') : R(o), a, g, lat ? 'lat' : '');
    }).join('') + '</div>';
  }
  function order(it, a, g, no) {
    var p = perm(it.tk.length, it.id); if (it.acc.indexOf(p.map(function (i) { return it.tv[i]; }).join('')) >= 0) p.reverse();
    function chip(i, on) { return '<button type="button" class="chip" data-o="' + it.id + '" data-i="' + i + '" data-on="' + (on ? 1 : 0) + '"' + (g ? ' disabled' : '') + '>' + R(it.tk[i]) + '</button>'; }
    return '<div class="line" aria-label="Câu đã xếp">' + (a.map(function (i) { return chip(i, 1); }).join('') || '<span class="ph">Bấm các từ bên dưới theo thứ tự</span>') + '</div><div class="pool">' + p.filter(function (i) { return a.indexOf(i) < 0; }).map(function (i) { return chip(i, 0); }).join('') + '</div>';
  }
  function key(it) {
    if (it.t === 'mcq') return it.pic ? '' : R(it.o[it.a]);
    if (it.t === 'bank') return esc(it.a);
    if (it.t === 'order') return it.acc[0];
    return it.model ? R(it.model) : '';
  }
  function feedback(it, r) {
    var h = '<div class="fb" role="status">', s = r.st;
    var pass = good(r);
    h += '<b class="v">' + (pass ? 'Đúng' : s === 'none' ? 'Chưa làm' : s === 'near' && !r.self ? (it.t === 'para' ? 'Đạt yêu cầu tối thiểu – hãy tự đối chiếu' : 'Gần đúng – hãy tự đối chiếu') : 'Chưa đúng') + '</b>';
    if (r.note) h += '<p>Lưu ý: ' + r.note + '.</p>';
    if (r.miss && r.miss.length) h += '<p>Cần sửa: ' + r.miss.map(R).join('; ') + '.</p>';
    if (r.diff && !pass && (s === 'near' || it.t === 'dict' || r.miss.length < 2)) h += '<p class="diff" lang="zh">' + r.diff.map(function (d) { return d[1] ? '<' + (d[1] > 0 ? 'ins' : 'del') + '>' + esc(d[0]) + '</' + (d[1] > 0 ? 'ins' : 'del') + '>' : esc(d[0]); }).join('') + '</p><p class="lg"><del>chữ thừa</del> <ins>chữ thiếu</ins> so với đáp án gần nhất</p>';
    if (it.t === 'write' || it.t === 'para' || it.t === 'dict' || (!pass && it.t !== 'tf' && it.t !== 'type' && key(it))) h += '<p>' + (it.t === 'write' || it.t === 'para' ? 'Câu mẫu' : 'Đáp án') + ': <span class="zh">' + key(it) + '</span></p>';
    if (s === 'near') h += '<div class="self"><span>' + (it.t === 'para' ? 'Đoạn của bạn có đúng ngữ pháp và đủ ý như mẫu không?' : 'Câu của bạn có cùng nghĩa và đúng ngữ pháp không?') + '</span><button type="button" data-self="' + it.id + '" data-v="1" aria-pressed="' + (r.self === 'ok') + '">Tính đúng</button><button type="button" data-self="' + it.id + '" data-v="0" aria-pressed="' + (r.self === 'bad') + '">Tính sai</button></div>';
    if (it.tr) h += '<div class="tr zh">' + it.tr.split('<br>').map(function (x) { return '<p>' + R(x) + '</p>'; }).join('') + '</div>';
    var w = R(it.why || ''); if (w && !/^Đúng\.\s*$/.test(raw(it.why))) h += '<p class="why">' + w + '</p>';
    return h + '</div>';
  }

  /* ---------- màn hình bài học ---------- */
  var TABS = { 'on': 'Ôn', '一': 'Từ', '二': 'Ngữ pháp', '三': 'Đọc', '四': 'Viết', '五': 'Nghe' };
  function label(s) { return s.num === '二' && L.no === 1 ? 'Mẫu câu' : TABS[s.num]; }
  function tabs() { return [{ num: 'on' }].concat(L.sections); }
  function view(keep) {
    var y = window.scrollY, s = tabs()[tab], h, t = total();
    document.title = 'Bài ' + L.no + ' · ' + L.cnp + ' – Luyện HSK 1';
    h = '<header class="bar"><div class="r1"><a href="#/" class="back" aria-label="Về trang chủ">‹</a><div class="ti"><b>Bài ' + L.no + '</b> <span lang="zh">' + L.cnp + '</span></div><span class="pg" title="Số câu đã làm" id="pg">' + t.d + '/' + t.n + '</span><button type="button" class="gear" data-act="set" aria-expanded="false" aria-label="Cài đặt hiển thị">Aa</button></div>'
      + '<nav class="tabs" aria-label="Các phần">' + tabs().map(function (x, i) { return '<button type="button" data-tab="' + i + '"' + (i === tab ? ' aria-current="true"' : '') + (S.done[x.num] ? ' class="dn"' : '') + '>' + label(x) + '</button>'; }).join('') + '</nav>' + panel() + '</header><main class="wrap">';
    if (s.num === 'on') h += review(); else h += section(s);
    app.innerHTML = h + '</main>';
    if (keep) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }
  function panel() {
    function b(k, v, t) { return '<button type="button" data-set="' + k + '" data-v="' + v + '" aria-pressed="' + (String(ST.set[k]) === String(v)) + '">' + t + '</button>'; }
    return '<div class="panel" hidden><div><span>Pinyin</span><div class="seg">' + b('pm', 'off', 'Ẩn') + b('pm', 'new', 'Từ mới') + b('pm', 'all', 'Tất cả') + '</div></div><div><span>Cỡ chữ</span><div class="seg">' + b('k', 0.9, 'Nhỏ') + b('k', 1, 'Vừa') + b('k', 1.2, 'To') + '</div></div><p>“Từ mới” chỉ hiện pinyin cho từ chưa học ở các bài trước.</p></div>';
  }
  function review() {
    return '<section class="hero">' + L.scene + '<div><h1 lang="zh">' + R(L.cn) + '</h1><p>' + esc(L.vi) + '</p></div></section><h2>Từ mới <small>' + L.vocab.length + ' từ</small></h2><table class="vt"><thead><tr><th>Từ</th><th>Pinyin</th><th>Loại</th><th>Nghĩa</th></tr></thead><tbody>' + L.vocab.map(function (v) { return '<tr><td lang="zh">' + raw(v[0]) + '</td><td>' + v[1] + '</td><td>' + v[2] + '</td><td>' + v[3] + '</td></tr>'; }).join('') + '</tbody></table><div class="rv">' + R(L.review).replace(/<span class="tx" data-au="([^"]+)">/g, '<span class="tx"><button type="button" class="ln-au" data-au="$1" aria-label="Nghe câu này"></button>') + '</div><button type="button" class="go" data-tab="1">Bắt đầu làm bài</button>';
  }
  function section(s) {
    var g = !!S.done[s.num], n = 0, t = tally(s), h = '<div class="sh"><h2>' + s.title + '</h2><p>' + (s.listen ? t.n + ' câu. Có thể nghe lại nhiều lần; lời nghe hiện sau khi nộp.' : esc(s.sub)) + '</p></div>';
    if (g) h += '<div class="res"><b>' + t.ok + '/' + t.n + '</b><span>' + Math.round(100 * t.ok / t.n) + '% đúng' + (S.retry[s.num] ? ' (sau khi làm lại)' : '') + '</span><div>' + (t.ok < t.n ? '<button type="button" data-act="wrong">Làm lại câu sai</button>' : '') + '<button type="button" data-act="again">Làm lại từ đầu</button></div></div>';
    s.ex.forEach(function (e, i) {
      h += '<section class="ex"><h3><span>' + (i + 1) + '</span><div>' + R(e.ins) + (e.vi && raw(e.ins) !== e.vi ? '<small>' + e.vi + '</small>' : '') + '</div></h3>';
      if (e.bank) h += '<div class="bank" data-bank="' + e.items[0].id + '">' + bank(e) + '</div>';
      h += '<ol>' + e.items.map(function (it) { return item(it, e, ++n, g); }).join('') + '</ol></section>';
    });
    if (!g) h += '<div class="sub"><p id="left" role="status">' + left(t) + '</p><button type="button" class="go" data-act="submit">Nộp phần này</button></div>';
    else h += next();
    return h;
  }
  /* Nút cuối phần đã nộp: sang phần chưa nộp gần nhất, hoặc hoàn thành khi đã nộp đủ */
  function next() {
    var p = pending(), i, to;
    if (!p.length) return '<button type="button" class="go" data-act="finish">Hoàn thành bài ' + L.no + '</button>';
    for (i = 0; i < p.length && !to; i++) if (tabs().indexOf(p[i]) > tab) to = p[i];
    to = to || p[0];
    return '<p class="todo">Còn ' + p.length + ' phần chưa nộp: ' + p.map(label).join(', ') + '. Nộp đủ ' + L.sections.length + ' phần là hoàn thành bài.</p><button type="button" class="go" data-tab="' + tabs().indexOf(to) + '">Làm tiếp phần ' + label(to) + '</button>';
  }
  function finish() {
    var x = lesson(L.no), p = score(), no = L.no, again = L.sections.some(function (s) { return tally(s).ok < tally(s).n; });
    halt(); record(); save();
    app.querySelector('main').innerHTML = '<section class="end"><p>Bài ' + no + ' · <span lang="zh">' + L.cnp + '</span></p><h2 tabindex="-1">Đã hoàn thành!</h2><b>' + p + '%</b><p>' + (x.best > p ? 'Điểm tốt nhất: ' + x.best + '%. ' : '') + 'Điểm tính theo lần nộp đầu của mỗi phần.</p></section><ul class="parts">'
      + L.sections.map(function (s, i) { var t = tally(s); return '<li><button type="button" data-tab="' + (i + 1) + '"><span>' + label(s) + '</span><span>' + firstOk(s) + '/' + t.n + '</span></button></li>'; }).join('') + '</ul>'
      + (again ? '<p class="todo">Bấm vào một phần để xem đáp án hoặc làm lại câu sai.</p>' : '')
      + (no < api.index.length ? '<a class="go" href="#/bai/' + (no + 1) + '">Sang bài ' + (no + 1) + '</a><a class="go alt" href="#/">Về trang chủ</a>' : '<a class="go" href="#/">Về trang chủ</a>');
    app.querySelectorAll('.tabs [aria-current]').forEach(function (e) { e.removeAttribute('aria-current'); });
    window.scrollTo(0, 0); app.querySelector('.end h2').focus({ preventScroll: true });
  }
  function left(t) { return t.d < t.n ? 'Còn ' + (t.n - t.d) + ' câu chưa làm. Bài làm được tự lưu.' : 'Đã làm hết ' + t.n + ' câu.'; }
  function bank(e) { var u = e.items.map(function (it) { return S.ans[it.id]; }); return perm(e.bv.length, 'b' + e.items[0].id).map(function (i) { return '<span' + (u.indexOf(e.bv[i]) >= 0 ? ' class="used"' : '') + '>' + R(e.bank[i]) + '</span>'; }).join(''); }
  function find(id) { var r; L.sections.forEach(function (s) { each(s, function (it, e) { if (it.id === id) r = { it: it, e: e }; }); }); return r; }
  function touch() { warn = false; var ok = save(), t = total(), x = document.getElementById('pg'), l = document.getElementById('left'); if (x) x.textContent = t.d + '/' + t.n; if (l) l.textContent = ok ? left(tally(tabs()[tab])) : 'Trình duyệt không cho lưu bài làm. Đừng đóng trang trước khi nộp.'; }

  /* ---------- trang chủ ---------- */
  var filt = 'all', word = '';
  /* fin: đã nộp đủ 5 phần. Bài hoàn thành ở bản cũ có thể chưa có điểm, mở bài ra thì điểm được tính */
  function state(n) {
    var x = ST.les[n], c = x && x.cur, d = c ? Object.keys(c.ans).length : 0, sent = c ? Object.keys(c.done).length : 0, best = x ? x.best : null, fin = best != null || sent >= 5;
    return { best: best, fin: fin, sent: sent, doing: !!c && sent < 5 && d + sent > 0, d: d };
  }
  function vn(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function cards() {
    var w = vn(word.trim()), l = api.index.filter(function (x) { var s = state(x.no); if (filt === 'doing' && !s.doing) return false; if (filt === 'done' && !s.fin) return false; if (filt === 'new' && (s.doing || s.fin)) return false; return !w || vn('bai ' + x.no + ' ' + x.cnp + ' ' + x.vi + ' ' + x.vocab.join(' ')).indexOf(w) >= 0; });
    return l.map(function (x) {
      var s = state(x.no);
      return '<a class="card" href="#/bai/' + x.no + '"><img src="assets/lesson-' + pad(x.no) + '.webp" alt="" loading="lazy" width="320" height="180"><div><small>Bài ' + x.no + ' · ' + x.words + ' từ · ' + x.count + ' câu</small><b lang="zh">' + x.cnp + '</b><span>' + esc(x.vi) + '</span><em class="' + (s.fin ? 'dn' : '') + '">' + (s.fin ? '✓ Đã xong' + (s.best != null ? ' · ' + s.best + '%' : '') : s.doing ? 'Đang làm ' + s.d + '/' + x.count + ' câu · đã nộp ' + s.sent + '/5 phần' : 'Chưa làm') + '</em></div></a>';
    }).join('') || '<p class="none">Không có bài phù hợp.</p>';
  }
  function home() {
    halt(); L = null; document.title = 'Luyện HSK 1 (3.0) – 15 bài';
    var dn = api.index.filter(function (x) { return state(x.no).fin; }).length, c = ST.last && api.index[ST.last - 1], st = c && state(c.no);
    if (c && st.fin && !st.doing && api.index[c.no]) c = api.index[c.no]; // bài gần nhất đã xong thì gợi ý bài sau
    app.innerHTML = '<main class="wrap home"><header><h1>Luyện HSK 1 <small>bản 3.0</small></h1><p>15 bài: từ vựng, ngữ pháp, bài khoá, viết và nghe. Đã xong ' + dn + '/15 bài.</p>' + (c ? '<a class="go" href="#/bai/' + c.no + '">Tiếp tục bài ' + c.no + ' · <span lang="zh">' + c.cnp + '</span></a>' : '<a class="go" href="#/bai/1">Bắt đầu bài 1</a>') + '</header><div class="find"><input type="search" id="kw" placeholder="Tìm bài, từ hoặc nghĩa…" aria-label="Tìm bài học" value="' + esc(word) + '"><div class="seg">' + [['all', 'Tất cả'], ['new', 'Chưa làm'], ['doing', 'Đang làm'], ['done', 'Đã xong']].map(function (f) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (filt === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div></div><div class="cards" id="cards">' + cards() + '</div><footer>Bản học cá nhân. Nội dung và âm thanh gốc: Trung tâm Hán ngữ Nhật Anh, theo giáo trình 新HSK教程 1. Tiến độ lưu trên trình duyệt này.</footer></main>';
    window.scrollTo(0, 0);
  }

  /* ---------- điều hướng, sự kiện ---------- */
  function get(n, f) {
    if (DATA[n]) return f(DATA[n]);
    wait[n] = f; var s = document.createElement('script'); s.src = 'data/bai' + pad(n) + '.js';
    s.onerror = function () { app.innerHTML = '<main class="wrap"><p class="none">Không tải được dữ liệu bài ' + n + '. <a href="#/">Về trang chủ</a></p></main>'; s.remove(); };
    document.head.appendChild(s);
  }
  function route() {
    var m = /^#\/bai\/(\d+)/.exec(location.hash), n = m && +m[1]; halt();
    if (!n || n > 15 || n < 1) return home();
    get(n, function (d) { if (location.hash.indexOf('#/bai/' + n) !== 0) return; L = d; S = lesson(n).cur; tab = S.tab || 0; ST.last = n; setKnown(n); record(); save(); view(); });
  }
  function apply() { document.body.className = 'pm-' + ST.set.pm; document.documentElement.style.setProperty('--k', ST.set.k); }
  function go(i) { halt(); tab = i; S.tab = i; warn = false; save(); view(); }
  app.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return; var d = b.dataset, s = L && tabs()[tab], x, a, p;
    if (d.au) return play(d.au, b, d.slow);
    if (d.f) { filt = d.f; return home(); }
    if (d.tab) return go(+d.tab);
    if (d.set) { ST.set[d.set] = d.set === 'k' ? +d.v : d.v; save(); apply(); app.querySelectorAll('[data-set="' + d.set + '"]').forEach(function (e) { e.setAttribute('aria-pressed', e === b); }); return; }
    if (d.o) {
      x = find(d.o); a = (S.ans[d.o] || []).slice(); if (d.on === '1') a.splice(a.indexOf(+d.i), 1); else a.push(+d.i);
      if (a.length) S.ans[d.o] = a; else delete S.ans[d.o];
      p = b.closest('.bd'); p.querySelector('.line').remove(); p.querySelector('.pool').outerHTML = order(x.it, a, false);
      var nx = p.querySelector('.pool .chip') || p.querySelector('.line .chip'); if (nx) nx.focus({ preventScroll: true });
      return touch();
    }
    if (d.self) { S.own[d.self] = d.v === '1'; mark(s); record(); save(); return view(true); }
    if (d.act === 'set') { p = app.querySelector('.panel'); p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); return; }
    if (d.act === 'finish') return finish();
    if (d.act === 'submit') {
      a = tally(s);
      if (a.d < a.n && !warn) {
        warn = true; document.getElementById('left').textContent = 'Còn ' + (a.n - a.d) + ' câu chưa làm. Bấm lần nữa để nộp luôn.'; b.textContent = 'Vẫn nộp';
        return;
      }
      halt(); S.done[s.num] = 1; warn = false; mark(s); record(); save(); return view();
    }
    if (d.act === 'again' || d.act === 'wrong') {
      halt(); if (d.act === 'again') { if (S.first) delete S.first[s.num]; } else if (!S.first || S.first[s.num] === undefined) mark(s);
      each(s, function (it) { if (d.act === 'again' || !good(check(it))) { delete S.ans[it.id]; delete S.own[it.id]; } });
      delete S.done[s.num]; delete S.logged;
      if (d.act === 'wrong') S.retry[s.num] = 1; else { delete S.retry[s.num]; S.seed = S.seed.slice(0, 8) + Math.random().toString(36).slice(2, 6); }
      save(); view();
    }
  });
  function input(ev) {
    var t = ev.target, id = t.dataset && t.dataset.q;
    if (t.id === 'kw') { word = t.value; document.getElementById('cards').innerHTML = cards(); return; }
    if (!id || !L) return; var v = t.value;
    if (t.type === 'radio') v = v === 'true' ? true : v === 'false' ? false : +v;
    if (v === '') delete S.ans[id]; else S.ans[id] = v;
    if (t.tagName === 'SELECT') { var x = find(id), k = t.closest('.ex').querySelector('.bank'); if (k) k.innerHTML = bank(x.e); var bl = t.closest('.bd').querySelector('.blank'); if (bl) bl.textContent = v || '　　'; }
    touch();
  }
  app.addEventListener('input', input);
  api.load = function (n, d) { DATA[n] = d; var f = wait[n]; delete wait[n]; if (f) f(d); };
  api.start = function () { apply(); window.addEventListener('hashchange', route); route(); };
  return api;
})();
