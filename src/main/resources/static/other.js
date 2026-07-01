(function () {
    'use strict';

    function initMobileMenu() {
        var btn = document.getElementById('menuBtn');
        var navLinks = document.getElementById('navLinks');
        if (!btn || !navLinks) return;
        btn.addEventListener('click', function () { navLinks.classList.toggle('show'); });
        navLinks.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') navLinks.classList.remove('show');
        });
    }

    function initScrollReveal() {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    }

    function preloadBelowFoldImages() {
        if (!('requestIdleCallback' in window)) return;
        requestIdleCallback(function () {
            document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
                if (img.complete) return;
                var preload = new Image();
                preload.src = img.currentSrc || img.src;
            });
        }, { timeout: 2000 });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initMobileMenu();
        initScrollReveal();
        preloadBelowFoldImages();
    });
})();
