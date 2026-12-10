/* BioCommons site scripts. No build step: plain JavaScript. */
(function () {
  document.documentElement.classList.remove('no-js');
  var ROOT = document.body.getAttribute('data-root') || '';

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
        img.src = p.logo; img.alt = ''; img.loading = 'lazy';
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
        ? '<div class="ph"><img src="' + ROOT + 'assets/butterfly.svg" alt=""></div>'
        : '<div class="ph" style="background-image:url(\'' + ROOT + 'assets/meetups/' + m.id + '/thumb/' + m.cover + '\')" role="img" aria-label="Group photo, ' + esc(m.place) + ' meetup"></div>';
      a.innerHTML = ph + '<div class="tx"><div class="dt">' + (m.upcoming ? 'Up next · ' : '') + esc(m.shortDate) + '</div><div class="pl">' + esc(m.place) + '</div><div class="vn">' +
        esc(m.upcoming ? 'State meetup, BioCommons 2026' : m.venue.split(',')[0]) + '</div></div>';
      li.appendChild(a); road.appendChild(li);
    });
  }

  // ---- Meetups archive page ----
  var arch = document.getElementById('archive');
  var photos = window.MEETUP_PHOTOS || {};
  if (arch && Array.isArray(window.MEETUPS)) {
    var cats = [['group', 'Group photos'], ['field', 'Field activities'], ['poster', 'Posters']];
    var idx = 0;
    window.MEETUPS.forEach(function (m) {
      if (m.upcoming) return;
      var list = photos[m.id] || [];
      var sec = document.createElement('section');
      sec.className = 'meetup' + (idx++ % 2 ? '' : ' alt'); sec.id = m.id;
      sec.setAttribute('aria-labelledby', m.id + '-h');
      var osm = 'https://www.openstreetmap.org/?mlat=' + m.lat + '&amp;mlon=' + m.lng + '#map=16/' + m.lat + '/' + m.lng;
      var tabs = '', panels = '';
      cats.forEach(function (c) {
        var items = list.filter(function (p) { return p.cat === c[0]; });
        if (!items.length) return;
        var sel = tabs === '';
        var tid = m.id + '-t-' + c[0], pid = m.id + '-p-' + c[0];
        tabs += '<button type="button" role="tab" id="' + tid + '" aria-controls="' + pid + '" aria-selected="' + sel + '" tabindex="' + (sel ? '0' : '-1') + '">' + c[1] + '<span class="n">' + items.length + '</span></button>';
        panels += '<div role="tabpanel" id="' + pid + '" aria-labelledby="' + tid + '"' + (sel ? '' : ' hidden') + '><div class="gallery ' + (c[0] === 'poster' ? 'posters' : c[0]) + '">' +
          items.map(function (p) {
            var cap = esc(p.caption);
            return '<button type="button" data-full="' + ROOT + 'assets/meetups/' + m.id + '/' + p.file + '" data-cap="' + cap + '" aria-label="Open photo: ' + cap + '">' +
              '<img src="' + ROOT + 'assets/meetups/' + m.id + '/thumb/' + p.file + '" alt="' + cap + '" loading="lazy" width="' + p.w + '" height="' + p.h + '"></button>';
          }).join('') + '</div></div>';
      });
      sec.innerHTML = '<div class="wrap"><div class="meetup-head"><div><p class="kicker">Meetup ' + m.no + ' · ' + esc(m.place) + '</p>' +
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
  var lbItems = [], lbIndex = 0;
  function showLb(i) {
    lbIndex = (i + lbItems.length) % lbItems.length;
    var it = lbItems[lbIndex], img = lb.querySelector('img');
    img.src = it.getAttribute('data-full');
    img.alt = it.getAttribute('data-cap');
    lb.querySelector('figcaption').textContent = it.getAttribute('data-cap') + ' · ' + (lbIndex + 1) + ' of ' + lbItems.length;
  }
  function closeLb() {
    lb.classList.remove('open'); document.body.style.overflow = '';
    if (lb._opener) lb._opener.focus();
  }
  if (lb) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.gallery button');
      if (!b) return;
      lbItems = Array.prototype.slice.call(b.closest('.gallery').querySelectorAll('button'));
      lb._opener = b;
      lb.classList.add('open'); document.body.style.overflow = 'hidden';
      var single = lbItems.length < 2;
      lb.querySelector('.pv').hidden = single; lb.querySelector('.nx').hidden = single;
      showLb(lbItems.indexOf(b));
      lb.querySelector('.x').focus();
    });
    lb.querySelector('.x').addEventListener('click', closeLb);
    lb.querySelector('.pv').addEventListener('click', function () { showLb(lbIndex - 1); });
    lb.querySelector('.nx').addEventListener('click', function () { showLb(lbIndex + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
      else if (e.key === 'ArrowRight') showLb(lbIndex + 1);
      else if (e.key === 'Tab') {
        // keep focus inside the viewer
        var f = Array.prototype.filter.call(lb.querySelectorAll('button'), function (x) { return !x.hidden; });
        var i = f.indexOf(document.activeElement);
        var n = f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length];
        n.focus(); e.preventDefault();
      }
    });
  }

  // ---- Map (Leaflet + OpenStreetMap) ----
  var mapEl = document.getElementById('map');
  if (mapEl && window.L && Array.isArray(window.MEETUPS)) {
    var fb = mapEl.querySelector('.map-fallback'); if (fb) fb.remove();
    var only = mapEl.getAttribute('data-only');
    var pts = window.MEETUPS.filter(function (m) { return !only || m.id === only; });
    var map = L.map(mapEl, { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    var bounds = [];
    pts.forEach(function (m) {
      var icon = L.divIcon({ className: '', html: '<div class="pin ' + (m.upcoming ? 'next' : 'past') + '"><span>' + m.no + '</span></div>', iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26] });
      var link = m.upcoming ? '<a href="' + ROOT + '2026/">BioCommons 2026</a>' : '<a href="#' + m.id + '">Photos and details</a>';
      if (only) link = '<a href="https://www.openstreetmap.org/?mlat=' + m.lat + '&amp;mlon=' + m.lng + '#map=17/' + m.lat + '/' + m.lng + '" target="_blank" rel="noopener">Open in OpenStreetMap</a>';
      L.marker([m.lat, m.lng], { icon: icon, title: m.place, alt: m.place }).addTo(map)
        .bindPopup('<b>' + esc(m.place) + '</b><br>' + esc(m.date) + '<br>' + esc(m.venue) + '<br>' + link);
      bounds.push([m.lat, m.lng]);
    });
    if (bounds.length === 1) map.setView(bounds[0], 15);
    else map.fitBounds(bounds, { padding: [30, 30] });
  }

  // ---- Card carousel: auto-advances, pauses on hover, focus or touch ----
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-carousel]').forEach(function (wrap) {
    var track = wrap.querySelector('.carousel-track');
    var section = wrap.closest('section');
    var prev = section.querySelector('.c-prev'), next = section.querySelector('.c-next');
    function step() {
      var card = track.querySelector('li');
      return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300;
    }
    function atEnd() { return track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
    function go(dir) {
      if (dir > 0 && atEnd()) track.scrollTo({ left: 0, behavior: 'smooth' });
      else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      else track.scrollBy({ left: dir * step(), behavior: 'smooth' });
    }
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    });
    if (REDUCED) return;
    var paused = false, timer;
    function pause() { paused = true; }
    function resume() { paused = false; }
    section.addEventListener('mouseenter', pause);
    section.addEventListener('mouseleave', resume);
    section.addEventListener('focusin', pause);
    section.addEventListener('focusout', resume);
    track.addEventListener('touchstart', function () { pause(); clearTimeout(timer); timer = setTimeout(resume, 6000); }, { passive: true });
    setInterval(function () {
      if (!paused && !document.hidden) go(1);
    }, 3500);
  });

  // ---- Days to go (BioCommons 2026: 12–13 Dec 2026, IST) ----
  var cd = document.getElementById('countdown');
  if (cd) {
    var start = new Date('2026-12-12T09:00:00+05:30'), end = new Date('2026-12-13T18:00:00+05:30'), now = new Date();
    var days = Math.ceil((start - now) / 86400000);
    if (now > end) cd.textContent = 'Thank you for joining us';
    else if (now >= start) cd.textContent = 'Happening now';
    else cd.textContent = days === 1 ? '1 day to go' : days + ' days to go';
  }
})();
