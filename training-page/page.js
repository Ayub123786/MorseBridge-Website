// 1. Hide session dates that have passed. 2. Fill "Next sessions" from the rows. 3. Filter. 4. Video controls.
(function () {
  var n = new Date(), p = function (x) { return String(x).padStart(2, '0'); };
  var today = n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate());
  var all = [];
  document.querySelectorAll('[data-dates]').forEach(function (el) {
    var row = el.closest('.row'), link = row.querySelector('a.btn');
    el.querySelectorAll('time').forEach(function (t) {
      if (t.dateTime < today) t.remove();
      else if (link) all.push({ d: t.dateTime, label: t.textContent, name: row.querySelector('h4').textContent, url: link.href });
    });
    if (!el.querySelector('time')) { el.textContent = 'Date to be confirmed'; el.classList.add('tbc'); }
  });
  all.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  all.slice(0, 4).forEach(function (s) {
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    [['strong', s.label.replace(/ \d{4}$/, '')], ['span', s.name], ['i', 'Register']].forEach(function (x) {
      var e = document.createElement(x[0]); e.textContent = x[1]; a.appendChild(e);
    });
    li.appendChild(a); document.getElementById('next-list').appendChild(li);
  });
  document.getElementById('next').hidden = !all.length;

  var tabs = document.querySelectorAll('.tabs button');
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.querySelectorAll('[data-track]').forEach(function (s) { s.hidden = !!b.dataset.f && s.id !== b.dataset.f; });
    });
  });

  var hero = document.getElementById('hero'), sound = document.getElementById('sound');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { hero.removeAttribute('autoplay'); hero.pause(); }
  sound.addEventListener('click', function () {
    hero.muted = !hero.muted; if (!hero.muted) { hero.currentTime = 0; hero.play(); }
    sound.textContent = hero.muted ? 'Play with sound' : 'Mute'; sound.setAttribute('aria-pressed', !hero.muted);
  });
  document.querySelectorAll('[data-play]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = document.getElementById(b.dataset.play); hero.muted = true; sound.textContent = 'Play with sound'; sound.setAttribute('aria-pressed', false);
      v.controls = true; v.play(); b.remove();
    });
  });
})();
