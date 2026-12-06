/* 量盾 · 全站通用交互 assets/ui.js
   只做各页内联脚本之外的事情：公告条收起/关闭、导航阴影、移动菜单辅助操作 */
(function () {
    'use strict';

    var doc = document.documentElement;
    var banner = document.getElementById('announce');
    var closeBtn = document.getElementById('announceClose');
    var bannerH = 0;

    function pageY() {
        return window.pageYOffset || doc.scrollTop || 0;
    }

    function measure() {
        bannerH = (banner && !doc.classList.contains('announce-dismissed')) ? (banner.offsetHeight || 0) : 0;
    }

    /* 1. 向下滚动后收起公告条，回到顶部再展开 */
    var scrolled = false;
    function onScroll() {
        if (!bannerH) return;
        var y = pageY();
        if (!scrolled && y > bannerH + 8) {
            scrolled = true;
            doc.classList.add('announce-scrolled');
        } else if (scrolled && y < bannerH - 8) {
            scrolled = false;
            doc.classList.remove('announce-scrolled');
        }
    }

    /* 2. 关闭公告条并记住选择 */
    function dismissBanner() {
        if (!banner) return;
        try { localStorage.setItem('ld.announce.6.5.0', '1'); } catch (e) {}
        banner.classList.add('is-closing');
        window.setTimeout(function () {
            doc.classList.add('announce-dismissed');
            doc.classList.remove('announce-scrolled');
            banner.classList.remove('is-closing');
            banner.setAttribute('hidden', '');
            bannerH = 0;
            scrolled = false;
        }, 260);
    }

    if (banner) {
        measure();
        if (closeBtn) closeBtn.addEventListener('click', dismissBanner);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', function () { measure(); onScroll(); }, { passive: true });
        window.addEventListener('load', function () { measure(); onScroll(); });
        onScroll();
    }

    /* 3. 顶部导航滚动后的投影 */
    var header = document.querySelector('body > header');
    if (header) {
        var syncHeader = function () {
            header.classList.toggle('is-scrolled', pageY() > 6);
        };
        syncHeader();
        window.addEventListener('scroll', syncHeader, { passive: true });
    }

    /* 4. 移动菜单：Esc 关闭、点空白关闭、宽度变化自动收起、滚动锁 */
    var toggle = document.getElementById('mobileMenuToggle');
    var menu = document.getElementById('mobileMenu');
    if (toggle && menu) {
        var isOpen = function () {
            return !menu.classList.contains('hidden') && window.getComputedStyle(menu).display !== 'none';
        };
        var setIcon = function (name) {
            var icon = toggle.querySelector('i[data-lucide]');
            if (icon) icon.setAttribute('data-lucide', name);
            if (window.lucide) window.lucide.createIcons();
        };
        var closeMenu = function () {
            if (!isOpen()) return;
            menu.classList.add('hidden');
            toggle.setAttribute('aria-expanded', 'false');
            setIcon('menu');
            document.body.classList.remove('menu-open');
        };

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' || e.key === 'Esc') closeMenu();
        });
        document.addEventListener('click', function (e) {
            if (!isOpen()) return;
            if (menu.contains(e.target) || toggle.contains(e.target)) return;
            closeMenu();
        });
        window.addEventListener('resize', function () {
            if (isOpen() && window.getComputedStyle(menu).display === 'none') closeMenu();
        });

        var sync = function () {
            var open = isOpen();
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            document.body.classList.toggle('menu-open', open);
        };
        if (window.MutationObserver) {
            new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['class'] });
        }
        sync();
    }
})();


/* lucide 图标集已移除品牌图标 github，这里用等价内联 SVG 兜底，避免按钮里出现空白 */
(function () {
    'use strict';
    var D1 = 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4';
    var D2 = 'M9 18c-4.51 2-5-2-7-2';
    function swap() {
        var nodes = document.querySelectorAll('i[data-lucide="github"]');
        Array.prototype.forEach.call(nodes, function (el) {
            var ns = 'http://www.w3.org/2000/svg';
            var svg = document.createElementNS(ns, 'svg');
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke', 'currentColor');
            svg.setAttribute('stroke-width', '2');
            svg.setAttribute('stroke-linecap', 'round');
            svg.setAttribute('stroke-linejoin', 'round');
            svg.setAttribute('aria-hidden', 'true');
            svg.setAttribute('class', (el.getAttribute('class') || '') + ' lucide lucide-github');
            var p1 = document.createElementNS(ns, 'path');
            p1.setAttribute('d', D1);
            var p2 = document.createElementNS(ns, 'path');
            p2.setAttribute('d', D2);
            svg.appendChild(p1);
            svg.appendChild(p2);
            if (el.parentNode) el.parentNode.replaceChild(svg, el);
        });
    }
    if (document.readyState === 'complete') swap();
    else window.addEventListener('load', function () { setTimeout(swap, 60); });
})();
