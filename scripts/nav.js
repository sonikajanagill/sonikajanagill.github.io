/* ===========================
   Shared Navigation Component
   Single source of truth for site-wide nav.
   Include via <script src="/scripts/nav.js?v=20261226"></script>
   and add <div id="nav-placeholder"></div> in <body>.
   =========================== */

// Set theme immediately to prevent flash of wrong theme
(function() {
    const theme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
})();

(function () {
    const navHTML = `
    <a href="#main-content" class="skip-to-content">Skip to content</a>
    <nav role="navigation" aria-label="Main navigation">
        <div class="nav-container">
            <a href="/" class="nav-logo">
                <img src="/img/brand/sj-monogram.svg?v=20261226" alt="Sonika Janagill" class="logo-monogram">
                <span class="nav-home-text">Sonika Janagill</span>
            </a>
            <ul class="nav-links" id="nav-links">
                <li>
                    <button class="theme-toggle js-theme-toggle" aria-label="Toggle dark mode">
                        <svg class="theme-icon theme-icon-light" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
                        <svg class="theme-icon theme-icon-dark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    </button>
                </li>
            </ul>
            <button class="nav-menu-btn" id="nav-menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="menu-overlay">
                <span class="nav-menu-label">Menu</span>
                <span class="nav-menu-icon" aria-hidden="true"><span></span><span></span><span></span></span>
            </button>
        </div>
    </nav>
    <div class="menu-overlay" id="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden="true">
        <div class="menu-inner">
            <ul class="menu-list" aria-label="Pages">
                <li><a href="/"><span class="menu-num">01</span>Home</a></li>
                <li><a href="/articles/"><span class="menu-num">02</span>Articles</a></li>
                <li><a href="/speaking/"><span class="menu-num">03</span>Speaking</a></li>
                <li><a href="/mentoring.html"><span class="menu-num">04</span>Mentoring</a></li>
                <li><a href="/about.html"><span class="menu-num">05</span>About</a></li>
                <li><a href="/ai-timeline.html"><span class="menu-num">06</span>AI timeline</a></li>
                <li><a href="/contact.html"><span class="menu-num">07</span>Contact</a></li>
            </ul>
            <div class="menu-side">
                <div>
                    <h2>Sonika Janagill</h2>
                    <p>Google Developer Expert in Cloud AI &amp; Google Cloud. I build production AI systems and write down what actually works.</p>
                </div>
                <div>
                    <h2>Elsewhere</h2>
                    <ul aria-label="Elsewhere">
                        <li><a href="https://linkedin.com/in/sonikaj" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">&#8599;</span></a></li>
                        <li><a href="https://github.com/sonikajanagill" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">&#8599;</span></a></li>
                        <li><a href="https://g.dev/sonika" target="_blank" rel="noopener noreferrer">Google Developer profile <span aria-hidden="true">&#8599;</span></a></li>
                        <li><a href="https://medium.sonikajanagill.com" target="_blank" rel="noopener noreferrer">Medium <span aria-hidden="true">&#8599;</span></a></li>
                        <li><a href="/feed.xml">RSS <span aria-hidden="true">&#8599;</span></a></li>
                        <li><a href="mailto:hello@sonikajanagill.com">hello@sonikajanagill.com</a></li>
                    </ul>
                </div>
                <button class="menu-theme js-theme-toggle theme-toggle" aria-label="Toggle dark mode" style="width:auto;height:auto;border-radius:999px;padding:.5rem 1rem;gap:.6rem">
                    <svg class="theme-icon theme-icon-light" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
                    <svg class="theme-icon theme-icon-dark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                    <span>Light / dark</span>
                </button>
            </div>
        </div>
    </div>`;

    // Inject into placeholder
    const placeholder = document.getElementById('nav-placeholder');
    if (placeholder) {
        placeholder.outerHTML = navHTML;
    }

    // Initialise active link, hamburger menu, theme toggle, and shared footer links
    document.addEventListener('DOMContentLoaded', function () {
        // Highlight current page in navigation
        const path = window.location.pathname.replace(/index\.html$/, '');
        document.querySelectorAll('#nav-links a[href], .menu-list a[href]').forEach(function (link) {
            const href = link.getAttribute('href').replace(/index\.html$/, '');
            if (href === path || (href.endsWith('/') && href !== '/' && path.startsWith(href))) {
                link.setAttribute('aria-current', 'page');
            }
        });

        // Inject canonical social links into shared footer once
        const footerContent = document.querySelector('footer[role="contentinfo"] .footer-content');
        if (footerContent && !footerContent.querySelector('.footer-links')) {
            const socialHTML = `
                <ul class="footer-links" aria-label="Social links">
                    <li><a href="https://linkedin.com/in/sonikaj" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                    <li><a href="https://github.com/sonikajanagill" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a href="https://medium.sonikajanagill.com" target="_blank" rel="noopener noreferrer">Medium</a></li>
                    <li><a href="https://dev.to/sonikaj" target="_blank" rel="noopener noreferrer">Dev.to</a></li>
                    <li><a href="https://topmate.io/sonikaj" target="_blank" rel="noopener noreferrer">Topmate</a></li>
                    <li><a href="/feed.xml">RSS</a></li>
                    <li><a href="/for-ai.html">For AI</a></li>
                </ul>`;
            footerContent.insertAdjacentHTML('afterbegin', socialHTML);
        }

        // Disclaimer, appended once to the copyright line on every page
        const copyright = document.querySelector('footer .footer-content p');
        if (copyright && !copyright.dataset.disclaimer) {
            copyright.dataset.disclaimer = '1';
            copyright.append(' Views are my own.');
        }

        // Full-screen menu
        // Header is invisible at the top; gains a soft surface once the page scrolls under it
        const scrollNav = document.querySelector('nav[role="navigation"]');
        if (scrollNav) {
            const onScroll = () => scrollNav.classList.toggle('is-scrolled', window.scrollY > 8);
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }
        const menuBtn = document.getElementById('nav-menu-btn');
        const menu = document.getElementById('menu-overlay');
        if (menuBtn && menu) {
            const navEl = document.querySelector('nav[role="navigation"]');
            const focusables = () => Array.from(menu.querySelectorAll('a[href], button')).filter(el => el.offsetParent !== null);
            function setNavH() {
                if (navEl) document.documentElement.style.setProperty('--nav-h', navEl.offsetHeight + 'px');
            }
            function openMenu() {
                setNavH();
                menu.classList.add('active');
                menu.setAttribute('aria-hidden', 'false');
                menuBtn.classList.add('active');
                menuBtn.setAttribute('aria-expanded', 'true');
                menuBtn.setAttribute('aria-label', 'Close menu');
                document.body.style.overflow = 'hidden';
                const first = menu.querySelector('.menu-list a');
                if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 50);
            }
            function closeMenu(returnFocus) {
                menu.classList.remove('active');
                menu.setAttribute('aria-hidden', 'true');
                menuBtn.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
                menuBtn.setAttribute('aria-label', 'Open menu');
                document.body.style.overflow = '';
                if (returnFocus) menuBtn.focus();
            }
            menuBtn.addEventListener('click', function () {
                menu.classList.contains('active') ? closeMenu(false) : openMenu();
            });
            // Clicking the empty area around the content closes it
            menu.addEventListener('click', function (e) {
                if (e.target === menu || e.target.classList.contains('menu-inner')) closeMenu(true);
            });
            document.addEventListener('keydown', function (e) {
                if (!menu.classList.contains('active')) return;
                if (e.key === 'Escape') { closeMenu(true); return; }
                if (e.key === 'Tab') {
                    // Keep focus inside the menu and the button that closes it
                    const items = [menuBtn].concat(focusables());
                    const i = items.indexOf(document.activeElement);
                    if (e.shiftKey && (i <= 0)) { e.preventDefault(); items[items.length - 1].focus(); }
                    else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
                }
            });
            menu.querySelectorAll('a').forEach(function (l) {
                l.addEventListener('click', function () { closeMenu(false); });
            });
            window.addEventListener('resize', setNavH);
        }

        // Theme toggle (header and menu buttons); the label says what the button will do
        function syncThemeLabels() {
            var dark = document.documentElement.getAttribute('data-theme') === 'dark';
            document.querySelectorAll('.js-theme-toggle').forEach(function (b) {
                b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
            });
        }
        syncThemeLabels();
        document.querySelectorAll('.js-theme-toggle').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                syncThemeLabels();
            });
        });
    });
})();
