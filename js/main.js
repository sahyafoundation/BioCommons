// Mobile menu toggle
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a') && menu.classList.contains('open')) {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
    }
  });
})();

// Community partners grid (data lives in js/partners.js)
(function () {
  var grid = document.getElementById('partner-grid');
  var note = document.getElementById('partners-note');
  if (!grid) return;
  var list = Array.isArray(window.BIOCOMMONS_PARTNERS) ? window.BIOCOMMONS_PARTNERS : [];
  var slots = Number(window.BIOCOMMONS_PARTNER_SLOTS) || 0;

  list.forEach(function (p) {
    if (!p || !p.name) return;
    var li = document.createElement('li');
    li.className = 'partner';
    var box = document.createElement(p.url ? 'a' : 'div');
    box.className = p.url ? '' : 'static';
    if (p.url) { box.href = p.url; box.target = '_blank'; box.rel = 'noopener'; }
    if (p.logo) {
      var img = document.createElement('img');
      img.src = p.logo; img.alt = p.name + ' logo'; img.loading = 'lazy';
      box.appendChild(img);
    }
    var name = document.createElement('span');
    name.textContent = p.name;
    box.appendChild(name);
    li.appendChild(box);
    grid.appendChild(li);
  });

  for (var i = list.length; i < slots; i++) {
    var li = document.createElement('li');
    li.className = 'partner';
    li.setAttribute('aria-hidden', 'true');
    var s = document.createElement('div');
    s.className = 'slot';
    s.textContent = 'Partner logo coming soon';
    li.appendChild(s);
    grid.appendChild(li);
  }

  if (note && list.length) note.textContent = 'BioCommons 2026 is made possible with these community partners.';
})();
