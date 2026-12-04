(function () {
  var D = window.KHABAR, E = D.episode;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  $('ep-title').textContent = E.title;
  $('ep-intro').textContent = E.intro;

  var pl = $('player');
  if (E.audio) {
    var a = el('audio'); a.controls = true; a.preload = 'metadata'; a.src = E.audio; pl.appendChild(a);
    var meta = el('div', 'meta', 'MP3 · ' + (E.durationLabel || '') + ' · '); var dl = el('a', '', 'download'); dl.href = E.audio; dl.setAttribute('download', ''); meta.appendChild(dl); pl.appendChild(meta);
  } else {
    pl.appendChild(el('p', 'none', 'الملف الصوتي لم يُنتَج بعد. سيظهر هنا بعد تشغيل مسار n8n.'));
  }

  var sc = $('script'); sc.classList.add('script');
  sc.appendChild(el('h2', '', 'نص الحلقة'));
  sc.appendChild(el('p', '', E.intro));
  E.sections.forEach(function (s) {
    sc.appendChild(el('h3', '', s.title));
    s.items.forEach(function (t) { sc.appendChild(el('p', '', t)); });
  });
  sc.appendChild(el('p', 'muted', E.closing));

  var desk = $('desk-list');
  E.sections.forEach(function (s) {
    var d = el('div', 'desk-sec'); d.appendChild(el('h3', '', s.title + ' (' + s.items.length + ')'));
    var ul = el('ul'); s.items.forEach(function (t) { ul.appendChild(el('li', '', t)); }); d.appendChild(ul); desk.appendChild(d);
  });

  $('merged-note').textContent = D.mergedNote;
  var m = $('merged');
  D.merged.forEach(function (c) {
    var box = el('div', 'merge');
    var names = c.items.map(function (i) { return i.source; });
    box.appendChild(el('b', '', 'خبر واحد من ' + (names.length === 2 ? 'مصدرين' : names.length + ' مصادر')));
    var ul = el('ul');
    c.items.forEach(function (i) {
      var li = el('li'); var a = el('a', '', i.title); a.href = i.url; a.target = '_blank'; a.rel = 'noopener';
      li.appendChild(a); li.appendChild(el('span', 'src', '  — ' + i.source)); ul.appendChild(li);
    });
    box.appendChild(ul); m.appendChild(box);
  });

  var fl = $('feeds-list');
  D.feeds.forEach(function (f) { var li = el('li'); li.appendChild(el('b', '', f.name)); li.appendChild(el('code', '', f.url)); fl.appendChild(li); });

  var steps = [
    ['الجدولة', 'كل يوم 7 صباحاً (أو زر التشغيل اليدوي).'],
    ['قراءة RSS', 'ست خلاصات عربية.'],
    ['التوحيد', 'كل خبر يتحول إلى: مصدر، عنوان، ملخص، رابط، وقت.'],
    ['دمج نفس الخبر', 'تجميع العناوين المتشابهة، ولا يُقبل إلا الخبر المنقول من مصدرين.'],
    ['Gemini يختار', 'يختار أهم 5 أخبار.'],
    ['Gemini يكتب', 'يكتب نصاً إذاعياً بالفصحى من الوقائع فقط.'],
    ['Gemini يقرأ', 'يحوّل النص إلى صوت WAV.'],
    ['تيليجرام', 'يرسل الصوت والنص وملف episode.json.']
  ];
  var st = $('steps'); steps.forEach(function (s) { var li = el('li'); li.appendChild(el('b', '', s[0] + ': ')); li.appendChild(document.createTextNode(s[1])); st.appendChild(li); });

  var tabs = document.querySelectorAll('[role=tab]');
  function show(id) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.tab === id)); });
    document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.id !== id; });
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.tab); }); });
  var h = location.hash.slice(1); if (h && document.getElementById(h)) show(h);
})();
