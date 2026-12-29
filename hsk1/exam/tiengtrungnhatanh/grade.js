/* Chấm câu viết. Dùng chung cho trang web và bộ kiểm thử. */
(function (root) {
  'use strict';
  var D = '零一二三四五六七八九';
  function num(n) {
    if (n < 10) return D[n];
    if (n < 100) return (n > 19 ? D[Math.floor(n / 10)] : '') + '十' + (n % 10 ? D[n % 10] : '');
    if (n < 1000) return D[Math.floor(n / 100)] + '百' + (n % 100 ? (n % 100 < 10 ? '零' + D[n % 10] : D[Math.floor(n % 100 / 10)] + '十' + (n % 10 ? D[n % 10] : '')) : '');
    return String(n);
  }
  /* bỏ dấu câu, đổi số sang chữ Hán */
  function norm(s) {
    s = String(s == null ? '' : s).normalize('NFKC');
    s = s.replace(/(\d{1,2}):(\d\d)/g, function (_, h, m) { return h + '点' + (m === '00' ? '' : m === '30' ? '半' : +m < 10 ? '零' + (+m) + '分' : m + '分'); });
    s = s.replace(/\d+/g, function (d, i, w) {
      if (d.length > 3 || (d.length > 1 && d[0] === '0')) return d;
      return +d === 2 && /^[个口本只杯斤件点块家]/.test(w.slice(i + d.length)) ? '两' : num(+d);
    });
    return s.replace(/[^\u4e00-\u9fff0-9A-Za-z]/g, '').toLowerCase();
  }
  /* các cách viết tương đương trong phạm vi HSK 1 */
  var F = [[/[您妳]/g, '你'], [/[她它]/g, '他'], [/哪里/g, '哪儿'], [/这里/g, '这儿'], [/那里/g, '那儿'], [/星期天|周日|礼拜天|礼拜日/g, '星期日'], [/礼拜|周(?=[一二三四五六])/g, '星期'],
    [/汉语/g, '中文'], [/([前后外上下])面/g, '$1边'], [/里[边面]/g, '里'], [/(家|店|学校)里/g, '$1'], [/面条儿/g, '面条'], [/点儿/g, '点'], [/玩儿/g, '玩'], [/这边/g, '这儿']];
  function fold(s) { return F.reduce(function (a, f) { return a.replace(f[0], f[1]); }, norm(s)); }
  function lcs(a, b) {
    var m = [], i, j;
    for (i = 0; i <= a.length; i++) m.push(new Array(b.length + 1).fill(0));
    for (i = a.length - 1; i >= 0; i--) for (j = b.length - 1; j >= 0; j--) m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
    return m;
  }
  /* so câu của người học với đáp án gần nhất: [ký tự, 0 đúng | -1 thừa | 1 thiếu] */
  function diff(a, b) {
    var m = lcs(a, b), i = 0, j = 0, r = [];
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i] === b[j]) { r.push([a[i], 0]); i++; j++; }
      else if (j >= b.length || (i < a.length && m[i + 1][j] >= m[i][j + 1])) r.push([a[i++], -1]);
      else r.push([b[j++], 1]);
    }
    return r;
  }
  /* trả về {st:'ok'|'near'|'bad', note, diff, miss} */
  function write(it, raw) {
    var u = norm(raw), f = fold(raw), i, best = null, bs = -1, list = it.model ? [plain(it.model)].concat(it.acc) : it.acc; /* câu mẫu đứng đầu: khi bằng điểm thì so với câu mẫu */
    if (!u) return { st: 'bad', miss: ['chưa có câu trả lời'] };
    if (it.acc.indexOf(u) >= 0) return { st: 'ok' };
    for (i = 0; i < list.length; i++) {
      if (fold(list[i]) === f) {
        var model = norm(plain(it.model || '')), n = [];
        if (/她/.test(model) && !/她/.test(u) && /[他它]/.test(u)) n.push('“cô ấy” viết là 她');
        if (/他/.test(model) && !/他/.test(u) && /[她它]/.test(u)) n.push('“anh ấy” viết là 他');
        if (/它/.test(model) && !/它/.test(u) && /[她他]/.test(u)) n.push('“nó” (đồ vật, con vật) viết là 它');
        if (/您/.test(model) && !/您/.test(u) && /你/.test(u)) n.push('nói với người lớn tuổi nên dùng 您');
        return { st: 'ok', note: n.join('; ') };
      }
      var g = fold(list[i]), l = lcs(f, g)[0][0], s = 2 * l / (f.length + g.length);
      if (s > bs) { bs = s; best = g; }
    }
    var miss = (it.need || []).filter(function (x) { var re = new RegExp(x[0]); return !re.test(u) && !re.test(raw) && !re.test(f); }).map(function (x) { return x[1]; });
    return { st: it.t === 'write' && !miss.length && bs >= 0.7 && !repeat(u) ? 'near' : 'bad', diff: diff(f, best), miss: miss };
  }
  function repeat(u) { return /(.)\1\1/.test(u.replace(/[零一二三四五六七八九0-9]/g, '#').replace(/#+/g, '#')) || /(..+?)\1\1/.test(u); }
  /* đoạn văn: máy chỉ kiểm yêu cầu tối thiểu, người học tự đối chiếu rồi mới tính điểm */
  function para(it, raw) {
    var u = norm(raw), han = (u.match(/[\u4e00-\u9fff]/g) || []).length, miss = [];
    var ss = String(raw || '').split(/[。！？!?\n.]+/).map(norm).filter(function (x) { return x.length > 1; });
    if (!u) return { st: 'bad', miss: ['chưa có câu trả lời'] };
    if (han < it.min) miss.push('viết ít nhất ' + it.min + ' chữ Hán (hiện có ' + han + ')');
    if (ss.length < it.sent) miss.push('viết ít nhất ' + it.sent + ' câu, có dấu câu (hiện có ' + ss.length + ')');
    if (new Set(ss).size < ss.length) miss.push('bỏ câu bị lặp');
    if (repeat(u)) miss.push('bỏ chữ bị lặp liên tiếp');
    if ((String(raw).match(/[A-Za-zÀ-ỹ]/g) || []).length > han * 0.3) miss.push('viết bằng chữ Hán');
    it.need.forEach(function (x) { if (!new RegExp(x[0]).test(raw) && !new RegExp(x[0]).test(u)) miss.push(x[1]); });
    return { st: miss.length ? 'bad' : 'near', miss: miss };
  }
  function plain(h) { return String(h).replace(/\{([^|{}]*)\|[^}]*\}/g, '$1').replace(/<[^>]+>/g, ''); }
  root.HSKGrade = { norm: norm, fold: fold, diff: diff, write: write, para: para, plain: plain };
})(typeof window === 'undefined' ? module.exports : window);
