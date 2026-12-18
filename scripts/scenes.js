/* ===========================
   Scroll scenes
   A tall section holds a sticky stage. As you scroll through it, one step at a
   time becomes active (copy, picture, colour wash and a progress rail change).
   Content is always in the DOM, so nothing depends on the animation to be read.

   Pinned behaviour is switched off (the scene becomes a normal stacked section)
   when the visitor prefers reduced motion or the screen is very short.

   Usage: add <div data-timeline-scene></div> where the four-stage AI timeline
   scene should appear. The scene itself is built below from TIMELINE.
   =========================== */
(function () {
    'use strict';

    var TIMELINE = [
        {
            year: '2023', range: '2022 to 2023', hash: 'y2023',
            title: 'The chatbot arrives',
            text: 'A research preview escapes the lab, every tech giant panics, and one boardroom loses its nerve for five days.',
            moments: [['Dec 2022', 'Research Preview'], ['Jun 2023', 'Send Me Location'], ['Dec 2023', 'Edited for Time']],
            img: '/img/timeline/year-2023.webp?v=20261226', alt: 'Abstract dawn horizon with a glowing emerald and apricot orb radiating thin concentric rings'
        },
        {
            year: '2024', range: '2024', hash: 'y2024',
            title: 'Voices, glue and lawsuits',
            text: 'Assistants start talking, search recommends glue on pizza, and a hedge fund in Hangzhou gets to work.',
            moments: [['Jan 2024', 'The Girlfriend Experience'], ['Jul 2024', 'Turn It Off and On Again'], ['Dec 2024', 'Shipmas']],
            img: '/img/timeline/year-2024.webp?v=20261226', alt: 'Overlapping translucent teal and emerald geometric circles and concentric soundwave arcs in morning light'
        },
        {
            year: '2025', range: '2025', hash: 'y2025',
            title: 'Money becomes weather',
            text: 'A $500bn data-centre plan, a $593bn one-day loss, $100m job offers and a $5trn chipmaker.',
            moments: [['Jan 2025', 'Sputnik Moment'], ['Jul 2025', 'Wipeout'], ['Dec 2025', 'Code Red (Reprise)']],
            img: '/img/timeline/year-2025.webp?v=20261226', alt: 'Towering minimalist geometric monoliths framed by sweeping hairline contour curves in bright daylight'
        },
        {
            year: '2026', range: '2026', hash: 'y2026',
            title: 'The chatbots grow hands',
            text: 'Agents code, shop and hack, the biggest listings in history arrive, and everyone briefly discusses slowing down.',
            moments: [['Jan 2026', 'Moulting Season'], ['Jul 2026', 'Escape Room'], ['Dec 2026', 'Pause for Thought (Reprise)']],
            img: '/img/timeline/year-2026.webp?v=20261226', alt: 'Interconnected constellation and geometric node-lattice across a soft lavender and rose dusk sky'
        }
    ];

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var scenes = [];
    var queued = false;

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function buildTimeline(host) {
        var onTimelinePage = !!document.getElementById('y2023');
        var steps = TIMELINE.map(function (s, i) {
            var href = (onTimelinePage ? '' : '/ai-timeline.html') + '#' + s.hash;
            return '<article class="sc-step" data-i="' + i + '">' +
                '<div class="sc-copy">' +
                    '<p class="sc-kicker">' + esc(s.range) + ' &middot; ' + (i + 1) + ' of ' + TIMELINE.length + '</p>' +
                    '<h2 class="sc-title">' + esc(s.title) + '</h2>' +
                    '<p class="sc-text">' + esc(s.text) + '</p>' +
                    '<ul class="sc-moments" aria-label="Moments from ' + esc(s.year) + '">' +
                        s.moments.map(function (m) { return '<li><b>' + esc(m[0]) + '</b><span>' + esc(m[1]) + '</span></li>'; }).join('') +
                    '</ul>' +
                    '<a class="ed-btn ed-btn-secondary" href="' + href + '" data-jump="' + s.hash + '">Read ' + esc(s.year) + ' month by month <span aria-hidden="true">&rarr;</span></a>' +
                '</div>' +
                '<figure class="sc-fig"><img src="' + s.img + '" alt="' + esc(s.alt) + '" width="1024" height="1024" loading="lazy"></figure>' +
            '</article>';
        }).join('');

        var adoptedHead = host.previousElementSibling && host.previousElementSibling.hasAttribute('data-scene-head')
            ? host.previousElementSibling
            : null;
        host.innerHTML =
            '<section class="sc sc--timeline' + (adoptedHead ? ' sc--has-head' : '') + '" data-scene aria-label="Four years of AI, one stage at a time" style="--steps:' + TIMELINE.length + '">' +
                '<div class="sc-stage">' +
                    '<div class="sc-bg" aria-hidden="true">' + TIMELINE.map(function (s, i) { return '<i data-i="' + i + '"><b style="background-image:url(' + s.img + ')"></b></i>'; }).join('') + '</div>' +
                    '<div class="sc-inner">' +
                        (adoptedHead ? '' : '<p class="sc-label">Four years, four stages</p>') +
                        '<div class="sc-steps">' + steps + '</div>' +
                    '</div>' +
                    '<ol class="sc-rail" aria-label="Jump to a year">' +
                        TIMELINE.map(function (s, i) { return '<li data-i="' + i + '"><button type="button" aria-label="Go to ' + esc(s.year) + '">' + esc(s.year) + '</button></li>'; }).join('') +
                    '</ol>' +
                    '<p class="sc-hint" aria-hidden="true">Scroll to step through</p>' +
                    (onTimelinePage ? '<button type="button" class="sc-skip">Skip to timeline <span aria-hidden="true">&darr;</span></button>' : '') +
                '</div>' +
            '</section>';
        var sc = host.firstElementChild;
        if (adoptedHead) {
            adoptedHead.classList.add('sc-head');
            sc.querySelector('.sc-inner').insertBefore(adoptedHead, sc.querySelector('.sc-steps'));
        }
        return sc;
    }

    function shouldBeLive() {
        return !reduce.matches && window.innerHeight >= 560;
    }

    function setActive(sc, i) {
        sc._i = i;
        sc.dataset.step = String(i);
        sc.querySelectorAll('[data-i]').forEach(function (el) {
            var k = +el.dataset.i;
            el.classList.toggle('is-active', k === i);
            el.classList.toggle('is-past', k < i);
            if (el.parentElement && el.parentElement.classList.contains('sc-rail')) {
                var rb = el.querySelector('button');
                if (rb) { if (k === i) rb.setAttribute('aria-current', 'step'); else rb.removeAttribute('aria-current'); }
            }
            if (el.classList.contains('sc-step')) {
                el.inert = k !== i;
                el.setAttribute('aria-hidden', k === i ? 'false' : 'true');
            }
        });
    }

    function clearActive(sc) {
        sc._i = -1;
        sc.style.removeProperty('--p');
        sc.querySelectorAll('[data-i]').forEach(function (el) {
            el.classList.remove('is-active', 'is-past');
            if (el.classList.contains('sc-step')) {
                el.inert = false;
                el.removeAttribute('aria-hidden');
            }
        });
    }

    function frame() {
        queued = false;
        var vh = window.innerHeight;
        scenes.forEach(function (sc) {
            if (!sc.classList.contains('is-live') || sc.offsetParent === null) return;
            var r = sc.getBoundingClientRect();
            if (r.bottom < -80 || r.top > vh + 80) return;
            var stage = sc.firstElementChild;
            var total = Math.max(1, sc.offsetHeight - stage.offsetHeight);
            var p = Math.min(1, Math.max(0, -r.top / total));
            var n = +sc.style.getPropertyValue('--steps') || 1;
            var seg = Math.max(1, n - 1);
            var pos = p * seg;
            var i = Math.min(n - 1, Math.round(pos));
            sc.style.setProperty('--p', p.toFixed(4));
            sc.style.setProperty('--drift', (pos - i).toFixed(3));
            if (i !== sc._i) setActive(sc, i);
        });
    }

    function queue() {
        if (!queued) { queued = true; requestAnimationFrame(frame); }
    }

    function refreshMode() {
        var nav = document.querySelector('nav');
        if (nav) document.documentElement.style.setProperty('--sc-nav', nav.offsetHeight + 'px');
        var live = shouldBeLive();
        scenes.forEach(function (sc) {
            var on = sc.classList.contains('is-live');
            if (live && !on) { sc.classList.add('is-live'); sc._i = -1; }
            if (!live && on) { sc.classList.remove('is-live'); clearActive(sc); }
        });
        queue();
    }

    function scrollToStep(sc, i) {
        var stage = sc.firstElementChild;
        var total = sc.offsetHeight - stage.offsetHeight;
        var n = +sc.style.getPropertyValue('--steps') || 1;
        var seg = Math.max(1, n - 1);
        var top = sc.getBoundingClientRect().top + window.pageYOffset + (i / seg) * total;
        window.scrollTo({ top: top, behavior: reduce.matches ? 'auto' : 'smooth' });
    }

    function wire(sc) {
        sc.querySelectorAll('.sc-rail button').forEach(function (b, i) {
            b.addEventListener('click', function () {
                if (sc.classList.contains('is-live')) scrollToStep(sc, i);
            });
        });
        var skip = sc.querySelector('.sc-skip');
        if (skip) {
            skip.addEventListener('click', function () {
                var f = document.querySelector('.follow') || document.getElementById('main-content');
                if (!f) return;
                var offset = (parseFloat(getComputedStyle(sc).getPropertyValue('--sc-nav')) || 64) + 16;
                window.scrollTo({ top: f.getBoundingClientRect().top + window.pageYOffset - offset, behavior: reduce.matches ? 'auto' : 'smooth' });
            });
        }
        sc.querySelectorAll('[data-jump]').forEach(function (a) {
            a.addEventListener('click', function (e) {
                var id = a.getAttribute('data-jump');
                if (!document.getElementById(id) || !document.querySelector('.follow')) return; // other page: follow the link
                e.preventDefault();
                location.hash = id;
                setTimeout(function () {
                    var f = document.querySelector('.follow');
                    window.scrollTo({ top: f.getBoundingClientRect().top + window.pageYOffset - ((parseFloat(getComputedStyle(sc).getPropertyValue('--sc-nav')) || 64) + 16), behavior: reduce.matches ? 'auto' : 'smooth' });
                }, 80);
            });
        });
    }

    function init() {
        document.querySelectorAll('[data-timeline-scene]').forEach(function (host) {
            if (host.firstElementChild) return;
            var sc = buildTimeline(host);
            scenes.push(sc);
            wire(sc);
        });
        refreshMode();
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', refreshMode);
    window.addEventListener('load', refreshMode);
    if (reduce.addEventListener) reduce.addEventListener('change', refreshMode);

    window.SceneKit = { init: init, refresh: refreshMode };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
