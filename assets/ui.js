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
