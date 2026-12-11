/* BioCommons site scripts. No build step: plain JavaScript. */
(function () {
  document.documentElement.classList.remove('no-js');
  var ROOT = document.body.getAttribute('data-root') || '';
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ---- Mobile menu ----
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); }
    });
  }

  // ---- Flapping butterflies: <span class="bfly" data-bf></span> ----
  // Each butterfly is the brand SVG split into two halves that rotate like wings.
  function buildButterfly(el) {
    var src = ROOT + 'assets/butterfly.svg';
    el.setAttribute('aria-hidden', el.getAttribute('aria-label') ? 'false' : 'true');
    el.innerHTML = '<span class="half l"><img src="' + src + '" alt=""></span>' +
                   '<span class="half r"><img src="' + src + '" alt=""></span>';
    // small random offset so several butterflies don't flap in sync
    var d = (Math.random() * -1.2).toFixed(2) + 's';
    el.querySelectorAll('.half').forEach(function (h) { h.style.animationDelay = d; });
  }
  document.querySelectorAll('[data-bf]').forEach(buildButterfly);

  // ---- Community partners (data in js/partners.js) ----
  var grid = document.getElementById('partner-grid');
  if (grid && Array.isArray(window.BIOCOMMONS_PARTNERS)) {
    window.BIOCOMMONS_PARTNERS.forEach(function (p) {
      if (!p || !p.name) return;
      var li = document.createElement('li');
      li.className = 'partner';
      var box = document.createElement(p.url ? 'a' : 'div');
      box.className = (p.url ? '' : 'static') + (p.dark ? ' dark' : '');
      if (p.url) { box.href = p.url; box.target = '_blank'; box.rel = 'noopener'; }
      if (p.logo) {
        var lb = document.createElement('div');
        lb.className = 'logo-box';
        var img = document.createElement('img');
        img.src = p.logo; img.alt = p.name + ' logo'; img.loading = 'lazy';
        lb.appendChild(img); box.appendChild(lb);
        var nm = document.createElement('span'); nm.textContent = p.name; box.appendChild(nm);
      } else {
        var t = document.createElement('div'); t.className = 'text-only'; t.textContent = p.name; box.appendChild(t);
      }
      li.appendChild(box); grid.appendChild(li);
    });
  }

  // ---- Road to Thrissur (home page) ----
  var road = document.getElementById('road');
  if (road && Array.isArray(window.MEETUPS)) {
    window.MEETUPS.forEach(function (m) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'stop' + (m.upcoming ? ' next' : '');
      a.href = m.upcoming ? ROOT + '2026/' : ROOT + 'meetups/#' + m.id;
      var ph = m.upcoming
        ? '<div class="ph"><span class="bfly" data-bf></span></div>'
        : '<div class="ph" style="background-image:url(\'' + ROOT + 'assets/meetups/' + m.id + '/thumb/' + m.cover + '\')" role="img" aria-label="Group photo, ' + esc(m.place) + ' meetup"></div>';
      a.innerHTML = ph + '<div class="tx"><div class="dt">' + esc(m.shortDate) + '</div><div class="pl">' + esc(m.place) + '</div><div class="vn">' +
        esc(m.upcoming ? 'State meetup with BioCommons 2026' : m.venue.split(',')[0]) + '</div><span class="tag">' + (m.upcoming ? 'Up next' : 'Archive') + '</span></div>';
      li.appendChild(a); road.appendChild(li);
    });
    road.querySelectorAll('[data-bf]').forEach(buildButterfly);
  }

  // ---- Meetups archive page ----
  var arch = document.getElementById('archive');
  var photos = window.MEETUP_PHOTOS || {};
  var lbItems = [], lbIndex = 0;
  if (arch && Array.isArray(window.MEETUPS)) {
    var cats = [['group', 'Group photos'], ['field', 'Field activities'], ['poster', 'Posters']];
    var idx = 0;
    window.MEETUPS.forEach(function (m) {
      if (m.upcoming) return;
      var list = photos[m.id] || [];
      var sec = document.createElement('section');
      sec.className = 'meetup' + (idx++ % 2 ? ' alt' : ''); sec.id = m.id;
      sec.setAttribute('aria-labelledby', m.id + '-h');
      var osm = 'https://www.openstreetmap.org/?mlat=' + m.lat + '&amp;mlon=' + m.lng + '#map=16/' + m.lat + '/' + m.lng;
      var tabs = '', panels = '';
      cats.forEach(function (c, i) {
        var items = list.filter(function (p) { return p.cat === c[0]; });
        if (!items.length) return;
        var sel = tabs === '';
        tabs += '<button type="button" role="tab" id="' + m.id + '-t-' + c[0] + '" aria-controls="' + m.id + '-p-' + c[0] + '" aria-selected="' + sel + '" tabindex="' + (sel ? '0' : '-1') + '">' + c[1] + '<span class="n">' + items.length + '</span></button>';
        panels += '<div role="tabpanel" id="' + m.id + '-p-' + c[0] + '" aria-labelledby="' + m.id + '-t-' + c[0] + '"' + (sel ? '' : ' hidden') + '><div class="gallery ' + (c[0] === 'poster' ? 'posters' : c[0]) + '">' +
          items.map(function (p) {
            var cap = esc(p.caption);
            return '<button type="button" data-full="' + ROOT + 'assets/meetups/' + m.id + '/' + p.file + '" data-cap="' + cap + '" aria-label="Open photo: ' + cap + '">' +
              '<img src="' + ROOT + 'assets/meetups/' + m.id + '/thumb/' + p.file + '" alt="' + cap + '" loading="lazy" width="' + p.w + '" height="' + p.h + '"></button>';
          }).join('') + '</div></div>';
      });
      sec.innerHTML = '<div class="wrap"><div class="meetup-head reveal"><div><span class="meetup-no">Meetup ' + m.no + ' · ' + esc(m.place) + '</span>' +
        '<h2 id="' + m.id + '-h">' + esc(m.title) + '</h2><p class="lede">' + esc(m.summary) + '</p></div>' +
        '<ul class="info"><li><span class="k">Date</span><span>' + esc(m.date) + '</span></li>' +
        (m.time ? '<li><span class="k">Time</span><span>' + esc(m.time) + '</span></li>' : '') +
        '<li><span class="k">Venue</span><span>' + esc(m.venue) + '</span></li>' +
        '<li><span class="k">Organised by</span><span>' + esc(m.organisers) + '</span></li>' +
        '<li><span class="k">GPS</span><span><a href="' + osm + '" target="_blank" rel="noopener">' + m.lat.toFixed(5) + ', ' + m.lng.toFixed(5) + '</a></span></li></ul></div>' +
        (tabs ? '<div class="tabs" role="tablist" aria-label="' + esc(m.place) + ' photos">' + tabs + '</div>' + panels : '') + '</div>';
      arch.appendChild(sec);
    });
    // tabs: click and arrow keys
    function selectTab(t) {
      t.parentElement.querySelectorAll('[role="tab"]').forEach(function (b) {
        var on = b === t;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      });
    }
    arch.addEventListener('click', function (e) {
      var t = e.target.closest('[role="tab"]');
      if (t) selectTab(t);
    });
    arch.addEventListener('keydown', function (e) {
      var t = e.target.closest('[role="tab"]');
      if (!t || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var all = Array.prototype.slice.call(t.parentElement.querySelectorAll('[role="tab"]'));
      var next = all[(all.indexOf(t) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      selectTab(next); next.focus(); e.preventDefault();
    });
    // the archive is built after load, so jump to #meetup links once it exists
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  // ---- Lightbox for any .gallery ----
  var lb = document.getElementById('lightbox');
  function showLb(i) {
    lbIndex = (i + lbItems.length) % lbItems.length;
    var it = lbItems[lbIndex];
    lb.querySelector('img').src = it.getAttribute('data-full');
    lb.querySelector('img').alt = it.getAttribute('data-cap');
    lb.querySelector('figcaption').textContent = it.getAttribute('data-cap') + '  ·  ' + (lbIndex + 1) + ' / ' + lbItems.length;
  }
  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; if (lb._opener) lb._opener.focus(); }
  if (lb) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.gallery button');
      if (!b) return;
      lbItems = Array.prototype.slice.call(b.closest('.gallery').querySelectorAll('button'));
      lb._opener = b;
      lb.classList.add('open'); document.body.style.overflow = 'hidden';
      showLb(lbItems.indexOf(b));
      lb.querySelector('.x').focus();
    });
    lb.querySelector('.x').addEventListener('click', closeLb);
    lb.querySelector('.pv').addEventListener('click', function () { showLb(lbIndex - 1); });
    lb.querySelector('.nx').addEventListener('click', function () { showLb(lbIndex + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
      if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    });
  }

  // ---- Map (Leaflet + OpenStreetMap) ----
  var mapEl = document.getElementById('map');
  if (mapEl && window.L && Array.isArray(window.MEETUPS)) {
    var only = mapEl.getAttribute('data-only');
    var pts = window.MEETUPS.filter(function (m) { return !only || m.id === only; });
    var map = L.map(mapEl, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    var bounds = [];
    pts.forEach(function (m) {
      var icon = L.divIcon({ className: '', html: '<div class="pin ' + (m.upcoming ? 'next' : 'past') + '"><span>' + m.no + '</span></div>', iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] });
      var link = m.upcoming ? '<a href="' + ROOT + '2026/">BioCommons 2026 →</a>' : '<a href="#' + m.id + '">Photos and details →</a>';
      if (only) link = '<a href="https://www.openstreetmap.org/?mlat=' + m.lat + '&mlon=' + m.lng + '#map=17/' + m.lat + '/' + m.lng + '" target="_blank" rel="noopener">Open in OpenStreetMap →</a>';
      L.marker([m.lat, m.lng], { icon: icon, title: m.place, alt: m.place }).addTo(map)
        .bindPopup('<b>' + esc(m.place) + '</b><br>' + esc(m.date) + '<br>' + esc(m.venue) + '<br>' + link);
      bounds.push([m.lat, m.lng]);
    });
    if (bounds.length === 1) map.setView(bounds[0], 15);
    else map.fitBounds(bounds, { padding: [40, 40] });
    var fb = mapEl.querySelector('.map-fallback'); if (fb) fb.remove();
  }

  // ---- Reveal on scroll ----
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !REDUCED) {
    document.documentElement.classList.add('rv');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(function (el) { io.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Days to go (BioCommons 2026 starts 12 Dec 2026, IST) ----
  var cd = document.getElementById('countdown');
  if (cd) {
    var start = new Date('2026-12-12T09:00:00+05:30'), end = new Date('2026-12-13T16:00:00+05:30'), now = new Date();
    var days = Math.ceil((start - now) / 86400000);
    if (now > end) cd.textContent = 'Thank you for joining BioCommons 2026';
    else if (now >= start) cd.textContent = 'Happening now · Thrissur';
    else cd.textContent = days === 1 ? '1 day to go' : days + ' days to go';
  }
})();
