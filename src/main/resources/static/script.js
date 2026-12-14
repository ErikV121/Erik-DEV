(function () {
    'use strict';

    var ICON = {
        ext: '<svg class="icn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
        gh: '<svg class="icn" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.57.67.48A10 10 0 0 0 12 2z"/></svg>',
        close: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    };

    var CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
    var CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';

    var DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';

    var PROJECTS = [
        {
            id: 'newsient', name: 'Newsient', type: 'personal', status: 'offline',
            purpose: 'AI event-intelligence graph that ingests breaking news, enriches it with AI, and maps relationships in a Neo4j knowledge graph.',
            tags: ['Java', 'Neo4j', 'RabbitMQ', 'Spring AI'],
            highlights: [
                'Built an async pipeline (news-ingestion → ai-service → graph-service) with RabbitMQ queues.',
                'OpenAI-powered entity extraction with semantic deduplication via Neo4j vector search.',
                'Exposed graph query APIs for search, related-event traversal, and recent summaries.'
            ],
            stack: ['Java 25', 'Spring Boot 4.0', 'Spring AI', 'RabbitMQ', 'Neo4j', 'PostgreSQL', 'Docker Compose', 'Jenkins'],
            live: null, repo: 'https://github.com/ErikV121/Newsient-Overview',
            images: []
        },
        {
            id: 'microboot', name: 'MicroBoot', type: 'personal', status: 'source',
            purpose: 'Spring Boot generator that scaffolds production-ready microservice architectures.',
            tags: ['Java', 'Spring Cloud', 'Docker'],
            highlights: [
                'Refactored template loading to use 8KB streaming chunks to prevent memory-overflow exceptions.',
                'Automates scaffolding for API Gateway, Eureka, and Dockerized services.'
            ],
            stack: ['Java 25', 'Spring Boot 4.0', 'Spring Cloud', 'Spring Security 6', 'Docker', 'React.js', 'TypeScript'],
            live: null, repo: 'https://github.com/ErikV121/MicroBoot',
            images: ['/MicroBoot.png']
        },
        {
            id: 'netmon', name: 'Network Monitoring System', type: 'personal', status: 'source',
            purpose: 'Real-time packet dashboard streaming live network metrics over WebSocket.',
            tags: ['Java', 'WebSocket', 'Pcap4J'],
            highlights: [
                'Designed a pipeline from packet capture to WebSocket (STOMP) updates every 1–2 seconds.',
                'Implemented batching to support 1,000+ packets/second without UI freezes.'
            ],
            stack: ['Java 21', 'Spring Boot 3.2', 'Pcap4J', 'Maven', 'Chart.js', 'HTML', 'CSS'],
            live: null, repo: 'https://github.com/ErikV121/network-monitoring-system',
            images: ['/network_monitor.png']
        },
        {
            id: 'matrix', name: 'Distributed Matrix Multiplication', type: 'personal', status: 'source',
            purpose: "Strassen's algorithm for matrix multiplication distributed across worker nodes over TCP/IP.",
            tags: ['Java', 'TCP/IP', 'NIO', 'Multithreading'],
            highlights: [
                'Coordinated multiple worker nodes over TCP/IP to balance load.',
                'Achieved a ~2.4× speedup by scaling from 1 to 4 nodes.'
            ],
            stack: ['Java 21', 'TCP/IP', 'IO/NIO API', 'Log4J', 'Maven', 'Multithreading', 'Distributed Computing'],
            live: null, repo: 'https://github.com/ErikV121/Distributed-Matrix-Multiplication-Using-Strassen-Algorithm',
            images: ['/DistributedMatrix.png']
        },
        {
            id: 'erikdev', name: 'Erik DEV', type: 'personal', status: 'live',
            purpose: 'The codebase for this portfolio — a clean, single-page Spring Boot + Thymeleaf experience.',
            tags: ['Java', 'Spring Boot', 'Thymeleaf'],
            highlights: [
                'Fully responsive design with an interactive project grid.',
                'Server-rendered with Thymeleaf and styled with Tailwind CSS.'
            ],
            stack: ['Java 25', 'Spring Boot 4.0', 'Thymeleaf', 'Maven', 'Tailwind CSS', 'JavaScript'],
            live: 'https://erikdev.app', repo: 'https://github.com/ErikV121/Erik-DEV',
            images: []
        },
        {
            id: 'blog', name: 'Blogified', type: 'personal', status: 'source',
            purpose: 'Secure role-based content platform with Keycloak auth, session management, and CSRF-protected APIs.',
            tags: ['Java', 'Spring MVC', 'Keycloak'],
            highlights: [
                'Role-based access control, session management, and CSRF protection via Keycloak for secured REST APIs.',
                'Optimized MySQL queries with indexed fields and pagination for faster page loads.'
            ],
            stack: ['Java', 'Spring MVC', 'Spring Security', 'Keycloak', 'MySQL', 'Maven'],
            live: null, repo: 'https://github.com/ErikV121/Simple-Blog-App',
            images: []
        },
        {
            id: 'roflow', name: 'ROFlow', type: 'personal', status: 'source',
            purpose: 'Full-stack repair-order platform coordinating service advisors, technicians, and customers through the vehicle inspection lifecycle.',
            tags: ['PHP', 'MySQL', 'Docker'],
            highlights: [
                'Layered repository–service–controller architecture with role-based auth, sessions, and CSRF-protected forms.',
                'Relational SQL schema tracking inspection statuses, customer approvals, and repair-order states.'
            ],
            stack: ['PHP', 'MySQL', 'Docker', 'SQL'],
            live: null, repo: 'https://github.com/ErikV121/ROFlow',
            images: ['/roflow-register.jpg', '/roflow-advisor-1.jpg', '/roflow-advisor-2.jpg', '/roflow-tech-1.jpg']
        },
        {
            id: 'studentlink', name: 'StudentLink', type: 'group', status: 'source',
            purpose: 'Collaborative cloud platform for students to learn, manage and showcase academic projects.',
            tags: ['AWS', 'Next.js', 'DynamoDB'],
            highlights: ['Serverless-only architecture for scalability, project storage and retrieval.'],
            stack: ['AWS S3', 'AWS Lambda', 'DynamoDB', 'IAM', 'API Gateway', 'Amplify', 'Next.js', 'Google OAuth'],
            live: null, repo: 'https://github.com/YetronLives/StudentLink',
            images: ['/StudentLink1.jpg', '/StudentLink2.jpg']
        },
        {
            id: 'lcp', name: 'LCP', type: 'group', status: 'source',
            purpose: 'Web app that gives League of Legends players analytical insights from past matches.',
            tags: ['Next.js', 'TypeScript', 'Supabase'],
            highlights: ['Visualizes complex game data through interactive dashboards to surface player insights.'],
            stack: ['React/Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'OAuth 2.0', 'Edge Functions', 'Riot API'],
            live: null, repo: 'https://github.com/KSU-LCP/LCP',
            images: []
        },
        {
            id: 'chess', name: 'Chess Master Scheduling System', type: 'group', status: 'archived',
            purpose: 'Team-built desktop workflow system coordinating match schedules and player availability.',
            tags: ['Java', 'JavaFX'],
            highlights: ['A desktop GUI application for managing tournament logic and player logistics.'],
            stack: ['Java 8', 'JavaFX', 'Scene Builder'],
            live: null, repo: null,
            images: []
        }
    ];

    var BRAND_LOGO = {
        newsient: '/newsient-logo.png',
        erikdev: '/Erik_DEV.svg'
    };

    var BADGE_LOGOS = {
        newsient: [DEVICON + 'neo4j/neo4j-original.svg'],
        microboot: [DEVICON + 'spring/spring-original.svg'],
        netmon: [DEVICON + 'java/java-original.svg'],
        matrix: [DEVICON + 'java/java-original.svg'],
        erikdev: [DEVICON + 'spring/spring-original.svg'],
        blog: [DEVICON + 'spring/spring-original.svg'],
        roflow: [DEVICON + 'php/php-original.svg'],
        studentlink: [
            DEVICON + 'amazonwebservices/amazonwebservices-original.svg',
            DEVICON + 'nextjs/nextjs-original.svg'
        ],
        lcp: [DEVICON + 'nextjs/nextjs-original.svg'],
        chess: [DEVICON + 'java/java-original.svg']
    };

    var BRAND_PLACEHOLDER = {
        newsient: true,
        erikdev: true
    };

    var LOGO_LABEL = {
        newsient: 'Newsient'
    };

    var overlay = document.getElementById('overlay');
    var modal = document.getElementById('modal');

    function statusPill(p) {
        if (p.status === 'live') return '<span class="status live"><span class="live-dot"></span> Live</span>';
        if (p.status === 'offline') return '<span class="status offline"><span class="offline-dot"></span> Offline</span>';
        if (p.status === 'archived') return '<span class="status archived">Archived</span>';
        return '<span class="status source">GitHub</span>';
    }

    function cardActions(p) {
        var h = '';
        if (p.live) {
            h += '<a class="btn btn-primary btn-sm" href="' + p.live + '" target="_blank" rel="noopener">' + ICON.ext + ' Live</a>';
            if (p.repo) h += '<a class="repo-link" href="' + p.repo + '" target="_blank" rel="noopener" title="Source">' + ICON.gh + '</a>';
        } else if (p.repo) {
            h += '<a class="btn btn-ghost btn-sm" href="' + p.repo + '" target="_blank" rel="noopener">' + ICON.gh + ' GitHub</a>';
        } else {
            h += '<span class="repo-link disabled">' + ICON.gh + ' Archived</span>';
        }
        return h;
    }

    function placeholderTitle(p) {
        if (p.id === 'chess') return 'Chess Master';
        return p.name;
    }

    function slidesHTML(imgs, p) {
        if (!imgs.length) {
            var brandSrc = BRAND_PLACEHOLDER[p.id] && BRAND_LOGO[p.id];
            if (brandSrc) {
                var brandLabel = LOGO_LABEL[p.id];
                var brandClass = p.id === 'newsient' ? ' pcard-brand--newsient' : '';
                return '<div class="pcard-slides"><div class="pcard-slide active"><div class="pcard-brand' + brandClass + '">'
                    + '<img src="' + brandSrc + '" alt=""/>'
                    + (brandLabel ? '<span class="pcard-brand-label">' + brandLabel + '</span>' : '')
                    + '</div></div></div>';
            }
            return '<div class="pcard-slides"><div class="pcard-slide active"><div class="pcard-slide-placeholder">' + placeholderTitle(p) + '</div></div></div>';
        }
        return '<div class="pcard-slides">' + imgs.map(function (src, i) {
            return '<div class="pcard-slide' + (i === 0 ? ' active' : '') + '"><img src="' + src + '" alt="' + p.name + ' screenshot ' + (i + 1) + '" loading="lazy"/></div>';
        }).join('') + '</div>';
    }

    function carouselNavHTML(n) {
        if (n < 2) return '';
        var dots = '';
        var i;
        for (i = 0; i < n; i++) {
            dots += '<span class="pc-dot' + (i === 0 ? ' active' : '') + '" data-i="' + i + '"></span>';
        }
        return '<button type="button" class="pc-arrow prev" aria-label="Previous">' + CHEV_L + '</button>'
            + '<button type="button" class="pc-arrow next" aria-label="Next">' + CHEV_R + '</button>'
            + '<div class="pc-dots">' + dots + '</div>';
    }

    function logoBadgeHTML(p) {
        var logos = BADGE_LOGOS[p.id];
        if (!logos || !logos.length) return '';
        var badges = logos.map(function (logoSrc) {
            return '<div class="pcard-logo"><img src="' + logoSrc + '" alt="" loading="lazy" onerror="this.parentElement.style.display=\'none\'"/></div>';
        }).join('');
        if (logos.length === 1) return badges;
        return '<div class="pcard-logos">' + badges + '</div>';
    }

    function mediaHTML(p) {
        var imgs = p.images && p.images.length ? p.images : [];
        var n = imgs.length || 1;
        return '<div class="pcard-media" data-i="0" data-n="' + n + '">'
            + logoBadgeHTML(p)
            + slidesHTML(imgs, p)
            + carouselNavHTML(n)
            + '</div>';
    }

    function modalMediaHTML(p) {
        var imgs = p.images && p.images.length ? p.images : [];
        if (!imgs.length) return '';
        return '<div class="modal-media pcard-media" data-i="0" data-n="' + imgs.length + '">'
            + slidesHTML(imgs, p)
            + carouselNavHTML(imgs.length)
            + '</div>';
    }

    function initFadeCarousel(media) {
        var slides = [].slice.call(media.querySelectorAll('.pcard-slide'));
        var n = slides.length;
        if (n < 2) return;
        var dots = [].slice.call(media.querySelectorAll('.pc-dot'));
        var current = 0;
        function go(i) {
            i = ((i % n) + n) % n;
            if (i === current) return;
            slides[current].classList.remove('active');
            slides[i].classList.add('active');
            current = i;
            media.dataset.i = i;
            dots.forEach(function (d, di) { d.classList.toggle('active', di === i); });
        }
        media.querySelector('.pc-arrow.prev').addEventListener('click', function (e) {
            e.stopPropagation();
            go(current - 1);
        });
        media.querySelector('.pc-arrow.next').addEventListener('click', function (e) {
            e.stopPropagation();
            go(current + 1);
        });
        dots.forEach(function (d) {
            d.addEventListener('click', function (e) {
                e.stopPropagation();
                go(+d.dataset.i);
            });
        });
    }

    function isCardActionClick(target) {
        return !!target.closest('a, button, .pc-dot');
    }

    function modalFoot(p) {
        if (p.live) {
            return '<a class="btn btn-primary" href="' + p.live + '" target="_blank" rel="noopener">' + ICON.ext + ' Visit live site</a><span class="spacer"></span>'
                + (p.repo ? '<a class="repo-link" href="' + p.repo + '" target="_blank" rel="noopener">' + ICON.gh + ' View source</a>' : '');
        }
        if (p.repo) {
            return '<a class="btn btn-dark" href="' + p.repo + '" target="_blank" rel="noopener">' + ICON.gh + ' View source</a><span class="spacer"></span>';
        }
        return '<span class="repo-link disabled">' + ICON.gh + ' Repository archived</span><span class="spacer"></span>';
    }

    function openModal(id) {
        var p = PROJECTS.find(function (x) { return x.id === id; });
        if (!p || !modal || !overlay) return;
        modal.innerHTML = modalMediaHTML(p)
            + '<div class="modal-head">'
            + '<button type="button" class="modal-close" id="modalClose" aria-label="Close">' + ICON.close + '</button>'
            + statusPill(p)
            + '<h3>' + p.name + '</h3>'
            + '<p class="m-tagline">' + p.purpose + '</p>'
            + '</div>'
            + '<div class="modal-body">'
            + '<h4>Highlights</h4>'
            + '<ul class="highlights">' + p.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>'
            + '<h4>Tech stack</h4>'
            + '<div class="stack">' + p.stack.map(function (s) { return '<span class="chip">' + s + '</span>'; }).join('') + '</div>'
            + '</div>'
            + '<div class="modal-foot">' + modalFoot(p) + '</div>';
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        document.getElementById('modalClose').addEventListener('click', closeModal);
        var modalMedia = modal.querySelector('.modal-media');
        if (modalMedia) initFadeCarousel(modalMedia);
    }

    function closeModal() {
        if (!overlay) return;
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function renderCards(filter) {
        var grid = document.getElementById('projGrid');
        if (!grid) return;
        grid.innerHTML = '';
        PROJECTS.filter(function (p) { return filter === 'all' || p.type === filter; }).forEach(function (p) {
            var card = document.createElement('article');
            card.className = 'pcard';
            card.innerHTML = mediaHTML(p)
                + '<div class="pcard-body">'
                + '<div class="pcard-top">' + statusPill(p) + '<span class="type-tag">' + p.type + '</span></div>'
                + '<h3>' + p.name + '</h3>'
                + '<p class="purpose">' + p.purpose + '</p>'
                + '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>'
                + '<div class="pcard-actions">' + cardActions(p) + '</div>'
                + '</div>';
            grid.appendChild(card);
            initFadeCarousel(card.querySelector('.pcard-media'));
            card.addEventListener('click', function (e) {
                if (isCardActionClick(e.target)) return;
                openModal(p.id);
            });
        });
    }

    function initFilterBar() {
        var filterBar = document.getElementById('filterBar');
        if (!filterBar) return;
        filterBar.addEventListener('click', function (e) {
            var btn = e.target.closest('button');
            if (!btn) return;
            filterBar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            renderCards(btn.dataset.filter);
        });
    }

    function initMobileMenu() {
        var btn = document.getElementById('menuBtn');
        var navLinks = document.getElementById('navLinks');
        if (!btn || !navLinks) return;
        btn.addEventListener('click', function () { navLinks.classList.toggle('show'); });
        navLinks.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') navLinks.classList.remove('show');
        });
    }

    function initAccordion() {
        document.querySelectorAll('[data-acc]').forEach(function (btn) {
            var panel = btn.nextElementSibling;
            btn.addEventListener('click', function () {
                var open = btn.getAttribute('aria-expanded') === 'true';
                btn.setAttribute('aria-expanded', String(!open));
                panel.style.maxHeight = open ? '0' : panel.scrollHeight + 'px';
            });
        });
    }

    function initContactForm() {
        var form = document.getElementById('contactForm');
        if (!form) return;
        form.addEventListener('submit', function (e) {
            var ok = true;
            var email = document.getElementById('sender');
            var subject = document.getElementById('subject');
            var message = document.getElementById('body');
            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
            toggleField('f-email', emailOk); ok = ok && emailOk;
            var subjOk = subject.value.trim().length > 0;
            toggleField('f-subject', subjOk); ok = ok && subjOk;
            var msgOk = message.value.trim().length > 0;
            toggleField('f-message', msgOk); ok = ok && msgOk;
            if (!ok) e.preventDefault();
        });
    }

    function toggleField(id, valid) {
        var el = document.getElementById(id);
        if (el) el.classList.toggle('invalid', !valid);
    }

    function initLogoCarousel() {
        var INITIAL_DELAY = 2500;
        var SLOT_STAGGER = 150;
        var CYCLE_INTERVAL = 3000;
        var ANIM_MS = 500;

        var TECH = [
            { n: 'Java', s: DEVICON + 'java/java-original.svg' },
            { n: 'Spring Boot', s: DEVICON + 'spring/spring-original.svg' },
            { n: 'Spring Security', s: '/spring-security.png' },
            { n: 'Spring AI', s: '/spring-ai.png' },
            { n: 'Thymeleaf', s: DEVICON + 'thymeleaf/thymeleaf-original.svg' },
            { n: 'Maven', s: DEVICON + 'maven/maven-original.svg' },
            { n: 'JavaScript', s: DEVICON + 'javascript/javascript-original.svg' },
            { n: 'TypeScript', s: DEVICON + 'typescript/typescript-original.svg' },
            { n: 'React', s: DEVICON + 'react/react-original.svg' },
            { n: 'Next.js', s: DEVICON + 'nextjs/nextjs-original.svg' },
            { n: 'Tailwind CSS', s: DEVICON + 'tailwindcss/tailwindcss-original.svg' },
            { n: 'HTML5', s: DEVICON + 'html5/html5-original.svg' },
            { n: 'CSS3', s: DEVICON + 'css3/css3-original.svg' },
            { n: 'PHP', s: DEVICON + 'php/php-original.svg' },
            { n: 'PostgreSQL', s: DEVICON + 'postgresql/postgresql-original.svg' },
            { n: 'MySQL', s: DEVICON + 'mysql/mysql-original.svg' },
            { n: 'Neo4j', s: DEVICON + 'neo4j/neo4j-original.svg' },
            { n: 'RabbitMQ', s: DEVICON + 'rabbitmq/rabbitmq-original.svg' },
            { n: 'Docker', s: DEVICON + 'docker/docker-original.svg' },
            { n: 'AWS', s: '/aws.png' },
            { n: 'Supabase', s: DEVICON + 'supabase/supabase-original.svg' },
            { n: 'Keycloak', s: '/keycloak.png' },
            { n: 'Git', s: DEVICON + 'git/git-original.svg' },
            { n: 'GitHub', s: DEVICON + 'github/github-original.svg' },
            { n: 'Linux', s: DEVICON + 'linux/linux-original.svg' },
            { n: 'Google Cloud', s: DEVICON + 'googlecloud/googlecloud-original.svg' },
            { n: 'Redis', s: DEVICON + 'redis/redis-original.svg' },
            { n: 'Kubernetes', s: DEVICON + 'kubernetes/kubernetes-original.svg' },
            { n: 'Nginx', s: DEVICON + 'nginx/nginx-original.svg' },
            { n: 'GraphQL', s: DEVICON + 'graphql/graphql-plain.svg' },
            { n: 'MongoDB', s: DEVICON + 'mongodb/mongodb-original.svg' },
            { n: 'Kafka', s: DEVICON + 'apachekafka/apachekafka-original.svg' },
            { n: 'Hibernate', s: DEVICON + 'hibernate/hibernate-original.svg' },
            { n: 'JUnit', s: DEVICON + 'junit/junit-original.svg' },
            { n: 'IntelliJ', s: DEVICON + 'intellij/intellij-original.svg' }
        ];

        var row = document.getElementById('logosRow');
        if (!row) return;

        var controllers = [];
        var mqMd = window.matchMedia('(min-width: 768px)');
        var mqLg = window.matchMedia('(min-width: 1024px)');

        function getSlotCount() {
            if (mqLg.matches) return 3;
            if (mqMd.matches) return 2;
            return 1;
        }

        function partitionLogos(slotCount) {
            return Array.from({ length: slotCount }, function (_, slot) {
                return TECH.filter(function (_, i) { return i % slotCount === slot; });
            });
        }

        function preloadImages() {
            return Promise.all(TECH.map(function (t) {
                return new Promise(function (resolve) {
                    var img = new Image();
                    img.onload = img.onerror = function () { resolve(); };
                    img.src = t.s;
                });
            }));
        }

        function renderLogoMotion(logo) {
            var el = document.createElement('div');
            el.className = 'logo-motion';
            el.setAttribute('role', 'group');
            el.setAttribute('aria-roledescription', 'slide');
            el.setAttribute('aria-label', logo.n);
            el.innerHTML = '<img src="' + logo.s + '" alt="" height="30"/><span>' + logo.n + '</span>';
            return el;
        }

        function transitionLogo(slot, logo, hasCycled) {
            slot.querySelectorAll('.logo-motion.is-exiting').forEach(function (el) {
                el.remove();
            });

            var prev = slot.querySelector('.logo-motion.is-active');
            var next = renderLogoMotion(logo);

            if (!hasCycled || !prev) {
                slot.querySelectorAll('.logo-motion').forEach(function (el) { el.remove(); });
                next.classList.add('is-active');
                slot.appendChild(next);
                return;
            }

            next.classList.add('is-pending');
            slot.appendChild(next);
            void next.offsetHeight;

            prev.classList.remove('is-active');
            prev.classList.add('is-exiting');
            next.classList.remove('is-pending');
            next.classList.add('is-entering');

            setTimeout(function () {
                if (prev.parentElement) prev.remove();
                next.classList.remove('is-entering');
                next.classList.add('is-active');
            }, ANIM_MS);
        }

        function startSlotCycle(slot, logos, slotIndex) {
            var step = 0;
            var timeoutId = null;
            var startedAt = 0;
            var remaining = INITIAL_DELAY + slotIndex * SLOT_STAGGER;
            var hasCycled = false;

            transitionLogo(slot, logos[0], false);

            function schedule(delay) {
                remaining = delay;
                startedAt = Date.now();
                if (timeoutId != null) clearTimeout(timeoutId);
                timeoutId = setTimeout(function () {
                    step += 1;
                    hasCycled = true;
                    transitionLogo(slot, logos[step % logos.length], true);
                    remaining = CYCLE_INTERVAL;
                    schedule(CYCLE_INTERVAL);
                }, delay);
            }

            function pause() {
                if (timeoutId != null) {
                    clearTimeout(timeoutId);
                    timeoutId = null;
                    remaining = Math.max(0, remaining - (Date.now() - startedAt));
                }
            }

            function onVisibilityChange() {
                if (document.hidden) pause();
                else schedule(remaining);
            }

            document.addEventListener('visibilitychange', onVisibilityChange);
            if (!document.hidden) schedule(remaining);

            return function destroy() {
                if (timeoutId != null) clearTimeout(timeoutId);
                document.removeEventListener('visibilitychange', onVisibilityChange);
            };
        }

        function mount() {
            controllers.forEach(function (destroy) { destroy(); });
            controllers = [];

            var slotCount = getSlotCount();
            var groups = partitionLogos(slotCount);

            row.innerHTML = '';

            groups.forEach(function (logos, i) {
                var slot = document.createElement('div');
                slot.className = 'logo-slot';
                row.appendChild(slot);
                controllers.push(startSlotCycle(slot, logos, i));
            });
        }

        preloadImages().then(function () {
            mount();
            row.classList.add('is-ready');

            function onBreakpointChange() {
                var nextCount = getSlotCount();
                var currentSlots = row.querySelectorAll('.logo-slot').length;
                if (nextCount !== currentSlots) mount();
            }

            mqMd.addEventListener('change', onBreakpointChange);
            mqLg.addEventListener('change', onBreakpointChange);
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

    function initModal() {
        if (!overlay) return;
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeModal();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeModal();
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        renderCards('all');
        initFilterBar();
        initMobileMenu();
        initAccordion();
        initContactForm();
        initLogoCarousel();
        initScrollReveal();
        initModal();
    });
})();
