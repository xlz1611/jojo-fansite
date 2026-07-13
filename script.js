(function () {
    'use strict';

    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');
    var backToTop = document.getElementById('backToTop');

    function handleScroll() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    navToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('open');
        });
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    var particlesContainer = document.getElementById('heroParticles');
    for (var i = 0; i < 30; i++) {
        var particle = document.createElement('div');
        particle.className = 'hero-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = (60 + Math.random() * 40) + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (4 + Math.random() * 4) + 's';
        var size = 1 + Math.random() * 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particlesContainer.appendChild(particle);
    }

    function animateCounters() {
        var counters = document.querySelectorAll('.stat-number[data-target]');
        counters.forEach(function (counter) {
            var target = parseInt(counter.getAttribute('data-target'));
            var duration = 2000;
            var start = 0;
            var startTime = null;

            function updateCounter(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(eased * target);
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    var heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        heroObserver.observe(heroStats);
    }

    var scrollObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.part-card, .char-card, .timeline-item, .stand-card, .villain-card, .battle-card, .community-card, .music-card, .rule-card, .feature-card, .trivia-card, .guide-card, .scene-card').forEach(function (el) {
        scrollObserver.observe(el);
    });

    var quoteCards = document.querySelectorAll('.quote-card');
    var quotesDots = document.getElementById('quotesDots');
    var quotePrev = document.getElementById('quotePrev');
    var quoteNext = document.getElementById('quoteNext');
    var currentQuote = 0;
    var quoteAutoTimer = null;

    quoteCards.forEach(function (_, i) {
        var dot = document.createElement('span');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', function () {
            goToQuote(i);
        });
        quotesDots.appendChild(dot);
    });

    function goToQuote(index) {
        quoteCards[currentQuote].classList.remove('active');
        quotesDots.children[currentQuote].classList.remove('active');
        currentQuote = index;
        quoteCards[currentQuote].classList.add('active');
        quotesDots.children[currentQuote].classList.add('active');
        resetAutoQuote();
    }

    function nextQuote() {
        goToQuote((currentQuote + 1) % quoteCards.length);
    }

    function prevQuote() {
        goToQuote((currentQuote - 1 + quoteCards.length) % quoteCards.length);
    }

    quoteNext.addEventListener('click', nextQuote);
    quotePrev.addEventListener('click', prevQuote);

    function resetAutoQuote() {
        clearInterval(quoteAutoTimer);
        quoteAutoTimer = setInterval(nextQuote, 5000);
    }

    resetAutoQuote();

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var offset = navbar.offsetHeight + 20;
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    var partCards = document.querySelectorAll('.part-card');
    partCards.forEach(function (card, index) {
        card.style.transitionDelay = (index * 0.08) + 's';
    });

    var charCards = document.querySelectorAll('.char-card');
    charCards.forEach(function (card, index) {
        card.style.transitionDelay = (index * 0.08) + 's';
        // Set theme color for hover border
        var color = card.getAttribute('data-color');
        if (color) {
            card.style.setProperty('--card-accent', color);
            card.style.setProperty('--card-accent-glow', color + '33');
        }
    });

    var timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(function (item, index) {
        item.style.transitionDelay = (index * 0.1) + 's';
    });

    // Stagger animation delays for other card types
    var cardGroups = [
        { selector: '.stand-card', delay: 0.06 },
        { selector: '.villain-card', delay: 0.08 },
        { selector: '.battle-card', delay: 0.08 },
        { selector: '.community-card', delay: 0.06 },
        { selector: '.music-card', delay: 0.06 },
        { selector: '.rule-card', delay: 0.08 },
        { selector: '.feature-card', delay: 0.08 },
        { selector: '.trivia-card', delay: 0.08 },
        { selector: '.guide-card', delay: 0.06 },
        { selector: '.scene-card', delay: 0.08 }
    ];

    cardGroups.forEach(function (group) {
        document.querySelectorAll(group.selector).forEach(function (el, index) {
            el.style.transitionDelay = (index * group.delay) + 's';
        });
    });

    // ========== Relationship Chart ==========
    (function () {
        var svg = document.getElementById('relSvg');
        if (!svg) return;
        var ns = 'http://www.w3.org/2000/svg';

        var nodes = [
            // JOJOs (middle row, y=340)
            { id: 'jonathan', name: '乔纳森', x: 150, y: 340, color: '#1a237e', r: 32, type: 'jojo', part: 'Part 1', img: 'https://static.jojowiki.com/images/2/23/latest/20191212204955/JonathanAv.png' },
            { id: 'joseph', name: '乔瑟夫', x: 400, y: 340, color: '#b71c1c', r: 32, type: 'jojo', part: 'Part 2', img: 'https://static.jojowiki.com/images/1/13/latest/20200102001653/JosephAv.png' },
            { id: 'jotaro', name: '承太郎', x: 650, y: 340, color: '#4a148c', r: 32, type: 'jojo', part: 'Part 3/4/6', img: 'https://static.jojowiki.com/images/a/a5/latest/20191015220128/JotaroAv.png' },
            { id: 'josuke4', name: '仗助', x: 900, y: 340, color: '#e65100', r: 32, type: 'jojo', part: 'Part 4', img: 'https://static.jojowiki.com/images/f/fc/latest/20200101224715/JosukeAv.png' },
            { id: 'giorno', name: '乔鲁诺', x: 1150, y: 340, color: '#c6a700', r: 32, type: 'jojo', part: 'Part 5', img: 'https://static.jojowiki.com/images/b/b5/latest/20250111052123/GiornoAv.png' },
            { id: 'jolyne', name: '徐伦', x: 1400, y: 340, color: '#00695c', r: 32, type: 'jojo', part: 'Part 6', img: 'https://static.jojowiki.com/images/3/3a/latest/20211127223828/JolyneAv.png' },
            { id: 'johnny', name: '乔尼', x: 1650, y: 340, color: '#1565c0', r: 32, type: 'jojo', part: 'Part 7', img: 'https://static.jojowiki.com/images/7/74/latest/20200101224749/JohnnyAv.png' },
            // Villains (bottom row, y=590)
            { id: 'dio', name: 'DIO', x: 275, y: 590, color: '#ff6f00', r: 28, type: 'villain', part: 'Part 1/3/6', img: 'https://static.jojowiki.com/images/f/f0/latest/20191212204959/DioBrandoAv.png' },
            { id: 'kars', name: '卡兹', x: 525, y: 590, color: '#6a1b9a', r: 26, type: 'villain', part: 'Part 2', img: 'https://static.jojowiki.com/images/0/07/latest/20200112070048/KarsAv.png' },
            { id: 'kira', name: '吉良吉影', x: 775, y: 590, color: '#546e7a', r: 28, type: 'villain', part: 'Part 4', img: 'https://static.jojowiki.com/images/5/5f/latest/20200102224459/YoshikageAv.png' },
            { id: 'diavolo', name: '迪亚波罗', x: 1025, y: 590, color: '#4e342e', r: 28, type: 'villain', part: 'Part 5', img: 'https://static.jojowiki.com/images/7/74/latest/20211007192215/DiavoloAv.png' },
            { id: 'pucci', name: '普奇', x: 1275, y: 590, color: '#1b5e20', r: 28, type: 'villain', part: 'Part 6', img: 'https://static.jojowiki.com/images/1/11/latest/20250716005244/PucciAv.png' },
            { id: 'valentine', name: '瓦伦泰', x: 1525, y: 590, color: '#0d47a1', r: 28, type: 'villain', part: 'Part 7', img: 'https://static.jojowiki.com/images/1/12/latest/20200203231720/FunnyValentineAv.png' },
            { id: 'diego', name: '迪亚哥', x: 1700, y: 590, color: '#37474f', r: 26, type: 'villain', part: 'Part 7', img: 'https://static.jojowiki.com/images/c/ce/latest/20200101220359/DiegoAv.png' },
            // Allies (top row, y=85)
            { id: 'zeppeli', name: '齐贝林', x: 90, y: 85, color: '#8d6e63', r: 24, type: 'ally', part: 'Part 1', img: 'https://static.jojowiki.com/images/b/b7/latest/20191212205002/WillAv.png' },
            { id: 'speedwagon', name: '斯彼特瓦根', x: 210, y: 85, color: '#ef6c00', r: 22, type: 'ally', part: 'Part 1/2', img: 'https://static.jojowiki.com/images/0/00/latest/20221115210926/SpeedwagonAv.png' },
            { id: 'caesar', name: '西撒', x: 330, y: 85, color: '#b71c1c', r: 24, type: 'ally', part: 'Part 2', img: 'https://static.jojowiki.com/images/4/4a/latest/20191015220114/CaesarAvAnim.png' },
            { id: 'lisa_lisa', name: '莉莎莉莎', x: 450, y: 85, color: '#ad1457', r: 22, type: 'ally', part: 'Part 2', img: 'https://static.jojowiki.com/images/0/0b/latest/20210428094030/LisaLisaAv.png' },
            { id: 'avdol', name: '阿布德尔', x: 560, y: 85, color: '#e65100', r: 24, type: 'ally', part: 'Part 3', img: 'https://static.jojowiki.com/images/e/ec/latest/20220620234939/AvdolAv.png' },
            { id: 'kakyoin', name: '花京院', x: 670, y: 85, color: '#4a148c', r: 24, type: 'ally', part: 'Part 3', img: 'https://static.jojowiki.com/images/c/c5/latest/20191110204756/KakyoinAv.png' },
            { id: 'polnareff', name: '波鲁纳雷夫', x: 780, y: 85, color: '#0d47a1', r: 24, type: 'ally', part: 'Part 3/5', img: 'https://static.jojowiki.com/images/e/ee/latest/20200101230252/PolnareffAv.png' },
            { id: 'koichi', name: '康一', x: 880, y: 85, color: '#5c6bc0', r: 22, type: 'ally', part: 'Part 4', img: 'https://static.jojowiki.com/images/8/8b/latest/20200101162335/KoichiAv.png' },
            { id: 'okuyasu', name: '亿泰', x: 990, y: 85, color: '#33691e', r: 22, type: 'ally', part: 'Part 4', img: 'https://static.jojowiki.com/images/1/13/latest/20200129142912/OkuyasuAv.png' },
            { id: 'bucciarati', name: '布加拉提', x: 1090, y: 85, color: '#c6a700', r: 24, type: 'ally', part: 'Part 5', img: 'https://static.jojowiki.com/images/f/f0/latest/20250111021457/BrunoAv.png' },
            { id: 'mista', name: '米斯达', x: 1200, y: 85, color: '#e65100', r: 22, type: 'ally', part: 'Part 5', img: 'https://static.jojowiki.com/images/c/ce/latest/20191015214513/MistaAvAnim.png' },
            { id: 'ermes', name: '艾梅斯', x: 1300, y: 85, color: '#6a1b9a', r: 22, type: 'ally', part: 'Part 6', img: 'https://static.jojowiki.com/images/6/6c/latest/20200101160830/ErmesAv.png' },
            { id: 'weather', name: '天气预报', x: 1410, y: 85, color: '#1565c0', r: 22, type: 'ally', part: 'Part 6', img: 'https://static.jojowiki.com/images/0/09/latest/20211129153541/WeatherReportAv.png' },
            { id: 'anasui', name: '安娜苏', x: 1520, y: 85, color: '#ad1457', r: 22, type: 'ally', part: 'Part 6', img: 'https://static.jojowiki.com/images/7/7d/latest/20211125064924/AnasuiAv.png' },
            { id: 'gyro', name: '杰洛', x: 1700, y: 85, color: '#00838f', r: 24, type: 'ally', part: 'Part 7', img: 'https://static.jojowiki.com/images/0/0e/latest/20200102214116/GyroAv.png' }
        ];

        var links = [
            // === 血脉 (Family) ===
            { source: 'jonathan', target: 'joseph', type: 'family', label: '祖孙' },
            { source: 'joseph', target: 'jotaro', type: 'family', label: '祖孙' },
            { source: 'joseph', target: 'josuke4', type: 'family', label: '父子' },
            { source: 'jotaro', target: 'jolyne', type: 'family', label: '父女' },
            { source: 'dio', target: 'giorno', type: 'family', label: '父子' },

            // === 宿敌 (Rival) ===
            // Part 1
            { source: 'jonathan', target: 'dio', type: 'rival', label: '宿敌' },
            // Part 2
            { source: 'joseph', target: 'dio', type: 'rival', label: '宿敌' },
            { source: 'joseph', target: 'kars', type: 'rival', label: '宿敌' },
            // Part 3
            { source: 'jotaro', target: 'dio', type: 'rival', label: '宿敌' },
            // Part 4
            { source: 'josuke4', target: 'kira', type: 'rival', label: '宿敌' },
            { source: 'jotaro', target: 'kira', type: 'rival', label: '宿敌' },
            // Part 5
            { source: 'giorno', target: 'diavolo', type: 'rival', label: '宿敌' },
            { source: 'bucciarati', target: 'diavolo', type: 'rival', label: '宿敌' },
            { source: 'polnareff', target: 'diavolo', type: 'rival', label: '宿敌' },
            // Part 6
            { source: 'jolyne', target: 'pucci', type: 'rival', label: '宿敌' },
            { source: 'jotaro', target: 'pucci', type: 'rival', label: '宿敌' },
            // Part 7
            { source: 'johnny', target: 'valentine', type: 'rival', label: '宿敌' },
            { source: 'gyro', target: 'valentine', type: 'rival', label: '宿敌' },
            { source: 'johnny', target: 'diego', type: 'rival', label: '宿敌' },
            { source: 'gyro', target: 'diego', type: 'rival', label: '宿敌' },

            // === 盟友 (Ally) ===
            // Part 1 幻影血脉
            { source: 'jonathan', target: 'speedwagon', type: 'ally', label: '挚友' },
            { source: 'jonathan', target: 'zeppeli', type: 'ally', label: '战友' },
            { source: 'zeppeli', target: 'speedwagon', type: 'ally', label: '战友' },
            // Part 2 战斗潮流
            { source: 'joseph', target: 'caesar', type: 'ally', label: '搭档' },
            { source: 'joseph', target: 'lisa_lisa', type: 'ally', label: '战友' },
            { source: 'joseph', target: 'speedwagon', type: 'ally', label: '战友' },
            { source: 'caesar', target: 'speedwagon', type: 'ally', label: '战友' },
            { source: 'lisa_lisa', target: 'speedwagon', type: 'ally', label: '战友' },
            // Part 3 星尘十字军
            { source: 'jotaro', target: 'kakyoin', type: 'ally', label: '战友' },
            { source: 'jotaro', target: 'avdol', type: 'ally', label: '战友' },
            { source: 'jotaro', target: 'polnareff', type: 'ally', label: '战友' },
            { source: 'joseph', target: 'avdol', type: 'ally', label: '战友' },
            { source: 'joseph', target: 'polnareff', type: 'ally', label: '战友' },
            { source: 'kakyoin', target: 'avdol', type: 'ally', label: '战友' },
            { source: 'kakyoin', target: 'polnareff', type: 'ally', label: '战友' },
            { source: 'avdol', target: 'polnareff', type: 'ally', label: '战友' },
            { source: 'joseph', target: 'kakyoin', type: 'ally', label: '战友' },
            // Part 4 不灭钻石
            { source: 'josuke4', target: 'okuyasu', type: 'ally', label: '挚友' },
            { source: 'josuke4', target: 'koichi', type: 'ally', label: '挚友' },
            { source: 'jotaro', target: 'josuke4', type: 'ally', label: '叔侄' },
            { source: 'jotaro', target: 'okuyasu', type: 'ally', label: '战友' },
            { source: 'jotaro', target: 'koichi', type: 'ally', label: '师友' },
            { source: 'koichi', target: 'okuyasu', type: 'ally', label: '同学' },
            // Part 5 黄金之风
            { source: 'giorno', target: 'bucciarati', type: 'ally', label: '搭档' },
            { source: 'giorno', target: 'mista', type: 'ally', label: '搭档' },
            { source: 'giorno', target: 'polnareff', type: 'ally', label: '协助' },
            { source: 'bucciarati', target: 'mista', type: 'ally', label: '上下级' },
            { source: 'bucciarati', target: 'polnareff', type: 'ally', label: '战友' },
            // Part 6 石之海
            { source: 'jolyne', target: 'jotaro', type: 'ally', label: '并肩作战' },
            { source: 'jolyne', target: 'ermes', type: 'ally', label: '挚友' },
            { source: 'jolyne', target: 'weather', type: 'ally', label: '战友' },
            { source: 'jolyne', target: 'anasui', type: 'ally', label: '恋人' },
            { source: 'ermes', target: 'weather', type: 'ally', label: '狱友' },
            { source: 'anasui', target: 'weather', type: 'ally', label: '战友' },
            // Part 7 飙马野郎
            { source: 'johnny', target: 'gyro', type: 'ally', label: '搭档' },

            // === 师徒 (Mentor) ===
            { source: 'jonathan', target: 'zeppeli', type: 'mentor', label: '师徒' },
            { source: 'joseph', target: 'lisa_lisa', type: 'mentor', label: '母子/师徒' },
            { source: 'zeppeli', target: 'caesar', type: 'mentor', label: '祖孙传承' },
            { source: 'dio', target: 'pucci', type: 'mentor', label: '恩师/信仰' },
            { source: 'lisa_lisa', target: 'caesar', type: 'mentor', label: '师徒' }
        ];

        var nodeMap = {};
        nodes.forEach(function (n) { nodeMap[n.id] = n; });

        // Row labels
        var rowLabels = [
            { text: '盟友', x: 30, y: 85, color: '#1565c0' },
            { text: 'JOJO', x: 30, y: 340, color: '#c6a700' },
            { text: '宿敌', x: 30, y: 590, color: '#b71c1c' }
        ];

        var rowGroup = document.createElementNS(ns, 'g');
        rowLabels.forEach(function (rl) {
            var t = document.createElementNS(ns, 'text');
            t.setAttribute('x', rl.x);
            t.setAttribute('y', rl.y);
            t.setAttribute('fill', rl.color);
            t.setAttribute('font-size', '14');
            t.setAttribute('font-family', "'Cinzel', serif");
            t.setAttribute('font-weight', '700');
            t.setAttribute('opacity', '0.3');
            t.setAttribute('text-anchor', 'middle');
            t.setAttribute('dominant-baseline', 'middle');
            t.setAttribute('writing-mode', 'vertical-rl');
            t.textContent = rl.text;
            rowGroup.appendChild(t);
        });
        svg.appendChild(rowGroup);

        // Draw links
        var linksGroup = document.createElementNS(ns, 'g');
        linksGroup.setAttribute('class', 'rel-links-group');

        links.forEach(function (link) {
            var s = nodeMap[link.source];
            var t = nodeMap[link.target];
            if (!s || !t) return;

            var line = document.createElementNS(ns, 'line');
            line.setAttribute('x1', s.x);
            line.setAttribute('y1', s.y);
            line.setAttribute('x2', t.x);
            line.setAttribute('y2', t.y);
            line.setAttribute('class', 'rel-link rel-link-' + link.type);
            line.setAttribute('data-source', link.source);
            line.setAttribute('data-target', link.target);
            linksGroup.appendChild(line);
        });

        svg.appendChild(linksGroup);

        // Draw link labels
        var labelsGroup = document.createElementNS(ns, 'g');
        labelsGroup.setAttribute('class', 'rel-labels-group');

        links.forEach(function (link) {
            var s = nodeMap[link.source];
            var t = nodeMap[link.target];
            if (!s || !t) return;

            var midX = (s.x + t.x) / 2;
            var midY = (s.y + t.y) / 2;

            var lg = document.createElementNS(ns, 'g');
            lg.setAttribute('class', 'rel-label-group');
            lg.setAttribute('data-source', link.source);
            lg.setAttribute('data-target', link.target);

            var bg = document.createElementNS(ns, 'rect');
            bg.setAttribute('x', midX - 20);
            bg.setAttribute('y', midY - 9);
            bg.setAttribute('width', 40);
            bg.setAttribute('height', 18);
            bg.setAttribute('class', 'rel-label-bg');
            lg.appendChild(bg);

            var text = document.createElementNS(ns, 'text');
            text.setAttribute('x', midX);
            text.setAttribute('y', midY);
            text.setAttribute('class', 'rel-label');
            text.textContent = link.label;
            lg.appendChild(text);

            labelsGroup.appendChild(lg);
        });

        svg.appendChild(labelsGroup);

        // Draw nodes
        var nodesGroup = document.createElementNS(ns, 'g');
        nodesGroup.setAttribute('class', 'rel-nodes-group');

        // Create clipPaths for nodes with images
        var defs = document.createElementNS(ns, 'defs');
        nodes.forEach(function (node) {
            if (!node.img) return;
            var clipPath = document.createElementNS(ns, 'clipPath');
            clipPath.setAttribute('id', 'clip-' + node.id);
            var clipCircle = document.createElementNS(ns, 'circle');
            clipCircle.setAttribute('r', node.r - 3);
            clipPath.appendChild(clipCircle);
            defs.appendChild(clipPath);
        });
        svg.insertBefore(defs, svg.firstChild);

        nodes.forEach(function (node) {
            var g = document.createElementNS(ns, 'g');
            g.setAttribute('class', 'rel-node rel-node-' + node.type);
            g.setAttribute('data-id', node.id);
            g.setAttribute('transform', 'translate(' + node.x + ',' + node.y + ')');

            // Glow ring
            var glow = document.createElementNS(ns, 'circle');
            glow.setAttribute('r', node.r + 10);
            glow.setAttribute('class', 'rel-node-glow');
            glow.setAttribute('fill', 'none');
            glow.setAttribute('stroke', node.color);
            glow.setAttribute('stroke-width', '1.5');
            glow.setAttribute('opacity', '0');
            g.appendChild(glow);

            // Image background circle
            var bgCircle = document.createElementNS(ns, 'circle');
            bgCircle.setAttribute('r', node.r - 3);
            bgCircle.setAttribute('fill', node.color);
            g.appendChild(bgCircle);

            // Clipped image
            if (node.img) {
                var img = document.createElementNS(ns, 'image');
                img.setAttribute('href', node.img);
                img.setAttribute('x', -(node.r - 3));
                img.setAttribute('y', -(node.r - 3));
                img.setAttribute('width', (node.r - 3) * 2);
                img.setAttribute('height', (node.r - 3) * 2);
                img.setAttribute('clip-path', 'url(#clip-' + node.id + ')');
                img.setAttribute('preserveAspectRatio', 'xMidYMid slice');
                img.setAttribute('class', 'rel-node-img');
                img.setAttribute('pointer-events', 'none');
                g.appendChild(img);
            }

            // Border ring (on top of image)
            var borderCircle = document.createElementNS(ns, 'circle');
            borderCircle.setAttribute('r', node.r);
            borderCircle.setAttribute('fill', 'none');
            borderCircle.setAttribute('stroke', node.type === 'villain' ? '#b71c1c' : '#c6a700');
            borderCircle.setAttribute('stroke-width', '3');
            borderCircle.setAttribute('class', 'rel-node-circle');
            g.appendChild(borderCircle);

            // Inner decorative ring
            var innerRing = document.createElementNS(ns, 'circle');
            innerRing.setAttribute('r', node.r - 1.5);
            innerRing.setAttribute('fill', 'none');
            innerRing.setAttribute('stroke', 'rgba(255,255,255,0.08)');
            innerRing.setAttribute('stroke-width', '0.8');
            g.appendChild(innerRing);

            // Name below
            var nameText = document.createElementNS(ns, 'text');
            nameText.setAttribute('y', node.r + 18);
            nameText.setAttribute('text-anchor', 'middle');
            nameText.setAttribute('fill', '#e8e6e3');
            nameText.setAttribute('font-size', '13');
            nameText.setAttribute('font-family', "'Noto Sans SC', sans-serif");
            nameText.setAttribute('class', 'rel-node-name');
            nameText.setAttribute('pointer-events', 'none');
            nameText.textContent = node.name;
            g.appendChild(nameText);

            // Part above
            var partText = document.createElementNS(ns, 'text');
            partText.setAttribute('y', -(node.r + 10));
            partText.setAttribute('text-anchor', 'middle');
            partText.setAttribute('fill', '#9e9e9e');
            partText.setAttribute('font-size', '10');
            partText.setAttribute('font-family', "'Cinzel', serif");
            partText.setAttribute('class', 'rel-node-part');
            partText.setAttribute('pointer-events', 'none');
            partText.textContent = node.part;
            g.appendChild(partText);

            nodesGroup.appendChild(g);
        });

        svg.appendChild(nodesGroup);

        // Interactivity
        var allSvgNodes = svg.querySelectorAll('.rel-node');
        var allSvgLinks = svg.querySelectorAll('.rel-link');
        var allLabelGroups = svg.querySelectorAll('.rel-label-group');

        function highlightNode(nodeId) {
            var connectedIds = new Set([nodeId]);
            allSvgLinks.forEach(function (link) {
                var src = link.getAttribute('data-source');
                var tgt = link.getAttribute('data-target');
                if (src === nodeId || tgt === nodeId) {
                    connectedIds.add(src);
                    connectedIds.add(tgt);
                    link.classList.add('rel-highlighted');
                } else {
                    link.classList.add('rel-dimmed');
                }
            });

            allLabelGroups.forEach(function (lg) {
                var src = lg.getAttribute('data-source');
                var tgt = lg.getAttribute('data-target');
                if (src === nodeId || tgt === nodeId) {
                    lg.classList.add('rel-label-active');
                }
            });

            allSvgNodes.forEach(function (n) {
                if (connectedIds.has(n.getAttribute('data-id'))) {
                    n.classList.add('rel-highlighted');
                } else {
                    n.classList.add('rel-dimmed');
                }
            });
        }

        function resetHighlight() {
            allSvgNodes.forEach(function (n) {
                n.classList.remove('rel-highlighted', 'rel-dimmed');
            });
            allSvgLinks.forEach(function (l) {
                l.classList.remove('rel-highlighted', 'rel-dimmed');
            });
            allLabelGroups.forEach(function (lg) {
                lg.classList.remove('rel-label-active');
            });
        }

        allSvgNodes.forEach(function (node) {
            node.addEventListener('mouseenter', function () {
                highlightNode(this.getAttribute('data-id'));
            });
            node.addEventListener('mouseleave', resetHighlight);

            // Touch support
            node.addEventListener('touchstart', function (e) {
                e.preventDefault();
                var id = this.getAttribute('data-id');
                // Toggle: if already highlighted, reset
                if (this.classList.contains('rel-highlighted')) {
                    resetHighlight();
                } else {
                    resetHighlight();
                    highlightNode(id);
                }
            }, { passive: false });
        });

        // Click on empty area to reset
        svg.addEventListener('click', function (e) {
            if (!e.target.closest('.rel-node')) {
                resetHighlight();
            }
        });

        // Observe chart container
        var relChart = document.getElementById('relChart');
        if (relChart) {
            scrollObserver.observe(relChart);
        }
    })();

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') prevQuote();
        if (e.key === 'ArrowRight') nextQuote();
    });

    var quoteSection = document.querySelector('.quotes');
    if (quoteSection) {
        quoteSection.addEventListener('mouseenter', function () {
            clearInterval(quoteAutoTimer);
            if (quoteProgressBar) {
                quoteProgressBar.style.transition = 'none';
                quoteProgressBar.style.width = quoteProgressBar.style.width;
            }
        });
        quoteSection.addEventListener('mouseleave', function () {
            resetAutoQuote();
            resetProgress();
        });
    }

    var touchStartX = 0;
    var touchEndX = 0;

    if (quoteSection) {
        quoteSection.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        quoteSection.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextQuote();
                else prevQuote();
            }
        }, { passive: true });
    }

    var activeSection = '';
    var navLinkElements = document.querySelectorAll('.nav-links a');

    function updateActiveNav() {
        var sections = document.querySelectorAll('section[id]');
        var scrollPos = window.scrollY + 120;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                if (activeSection !== id) {
                    activeSection = id;
                    navLinkElements.forEach(function (link) {
                        link.style.color = '';
                        link.style.background = '';
                        if (link.getAttribute('href') === '#' + id) {
                            link.style.color = 'var(--jojo-gold)';
                            link.style.background = 'rgba(198, 167, 0, 0.1)';
                        }
                    });
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // Image fallback - show placeholder on load error
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
        img.addEventListener('error', function () {
            this.style.display = 'none';
            var placeholder = document.createElement('div');
            placeholder.className = 'img-placeholder';
            placeholder.textContent = this.alt || '?';
            this.parentNode.insertBefore(placeholder, this);
        });
    });

    // Quotes carousel progress bar
    var quoteProgress = document.createElement('div');
    quoteProgress.className = 'quotes-progress';
    var quoteProgressBar = document.createElement('div');
    quoteProgressBar.className = 'quotes-progress-bar';
    quoteProgress.appendChild(quoteProgressBar);
    var quotesCarousel = document.getElementById('quotesCarousel');
    if (quotesCarousel) {
        quotesCarousel.parentNode.insertBefore(quoteProgress, quotesCarousel.nextSibling);
    }

    var progressTimer = null;
    function startProgress() {
        quoteProgressBar.style.transition = 'none';
        quoteProgressBar.style.width = '0%';
        // Force reflow
        void quoteProgressBar.offsetWidth;
        quoteProgressBar.style.transition = 'width 5s linear';
        quoteProgressBar.style.width = '100%';
    }

    function resetProgress() {
        clearInterval(progressTimer);
        startProgress();
    }

    // Patch into existing quote functions
    var originalGoToQuote = goToQuote;
    goToQuote = function (index) {
        originalGoToQuote(index);
        resetProgress();
    };

    startProgress();

    document.addEventListener('DOMContentLoaded', function () {
        handleScroll();
        updateActiveNav();
    });

    // Character Guide Tabs
    var guideTabs = document.querySelectorAll('.guide-tab');
    var guidePanels = document.querySelectorAll('.guide-panel');

    // Auto-assign data-type and badges based on character role
    (function assignTypes() {
        // Protagonists by part
        var protagonists = {
            '1': ['乔纳森·乔斯达'],
            '2': ['乔瑟夫·乔斯达'],
            '3': ['空条承太郎'],
            '4': ['东方仗助'],
            '5': ['乔鲁诺·乔巴纳'],
            '6': ['空条徐伦'],
            '7': ['乔尼·乔斯达'],
            '8': ['东方定助'],
            '9': ['乔迪奥·乔斯达']
        };
        // Villains by part
        var villains = {
            '1': ['迪奥·布兰度'],
            '2': ['卡兹', '艾西迪西', '瓦姆乌'],
            '3': ['DIO'],
            '4': ['吉良吉影'],
            '5': ['迪亚波罗'],
            '6': ['恩里克·普奇'],
            '7': ['法尼·瓦伦泰', '迪亚哥·布兰度'],
            '8': ['透龙'],
            '9': []
        };

        guidePanels.forEach(function (panel) {
            var part = panel.getAttribute('data-part');
            var cards = panel.querySelectorAll('.guide-card');
            cards.forEach(function (card) {
                var name = (card.querySelector('h4') || {}).textContent || '';
                var type = 'ally';
                if (protagonists[part] && protagonists[part].some(function (p) { return name.indexOf(p) !== -1; })) {
                    type = 'protagonist';
                } else if (villains[part] && villains[part].some(function (v) { return name.indexOf(v) !== -1; })) {
                    type = 'villain';
                }
                card.setAttribute('data-type', type);
                // Add badge if not already present
                var h4 = card.querySelector('h4');
                if (h4 && !h4.querySelector('.guide-badge')) {
                    var badge = document.createElement('span');
                    badge.className = 'guide-badge badge-' + type;
                    var labels = { protagonist: '主角', ally: '盟友', villain: '反派' };
                    badge.textContent = labels[type] || '盟友';
                    h4.appendChild(badge);
                }
            });
        });
    })();

    // Guide search functionality
    var guideSearch = document.getElementById('guideSearch');
    if (guideSearch) {
        guideSearch.addEventListener('input', function () {
            var query = this.value.trim().toLowerCase();
            var activePanel = document.querySelector('.guide-panel.active');
            if (!activePanel) return;
            var cards = activePanel.querySelectorAll('.guide-card');
            cards.forEach(function (card) {
                var name = (card.querySelector('h4') || {}).textContent || '';
                var stand = (card.querySelector('.guide-stand') || {}).textContent || '';
                var match = !query || name.toLowerCase().indexOf(query) !== -1 || stand.toLowerCase().indexOf(query) !== -1;
                if (match) {
                    card.classList.remove('search-hidden');
                } else {
                    card.classList.add('search-hidden');
                }
            });
        });
    }

    // Guide filter functionality
    var guideFilterBtns = document.querySelectorAll('.filter-btn');
    guideFilterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            guideFilterBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');
            var filter = this.getAttribute('data-filter');
            var activePanel = document.querySelector('.guide-panel.active');
            if (!activePanel) return;
            var cards = activePanel.querySelectorAll('.guide-card');
            cards.forEach(function (card) {
                var type = card.getAttribute('data-type') || 'ally';
                if (filter === 'all' || type === filter) {
                    card.classList.remove('search-hidden');
                } else {
                    card.classList.add('search-hidden');
                }
            });
        });
    });

    guideTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var part = this.getAttribute('data-part');

            guideTabs.forEach(function (t) { t.classList.remove('active'); });
            this.classList.add('active');

            // Reset search & filter
            if (guideSearch) guideSearch.value = '';
            guideFilterBtns.forEach(function (b) { b.classList.remove('active'); });
            guideFilterBtns[0].classList.add('active');

            guidePanels.forEach(function (panel) {
                if (panel.getAttribute('data-part') === part) {
                    panel.classList.add('active');
                    // Re-observe cards for scroll animation
                    panel.querySelectorAll('.guide-card').forEach(function (card) {
                        card.classList.remove('visible', 'search-hidden');
                        scrollObserver.observe(card);
                    });
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });

    // Parallax hero effect
    var heroContent = document.querySelector('.hero-content');
    var heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY;
        if (scrollY < window.innerHeight && heroContent) {
            var factor = scrollY * 0.35;
            heroContent.style.transform = 'translateY(' + factor + 'px)';
            heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
        }
        if (heroBg) {
            heroBg.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
        }
    }, { passive: true });

    // Floating ゴゴゴゴ Easter egg - click the scroll indicator
    var scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.style.cursor = 'pointer';
        scrollIndicator.addEventListener('click', function () {
            var gogo = document.createElement('div');
            gogo.textContent = 'ゴゴゴゴ';
            gogo.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(0.5);font-size:8rem;font-weight:900;color:rgba(198,167,0,0.8);z-index:10000;pointer-events:none;animation:gogoBurst 1.2s ease-out forwards;font-family:sans-serif;text-shadow:0 0 40px rgba(198,167,0,0.5);letter-spacing:10px;';
            document.body.appendChild(gogo);
            // Add animation keyframes if not present
            if (!document.getElementById('gogoStyle')) {
                var style = document.createElement('style');
                style.id = 'gogoStyle';
                style.textContent = '@keyframes gogoBurst{0%{transform:translate(-50%,-50%) scale(0.5);opacity:1}50%{transform:translate(-50%,-50%) scale(1.5);opacity:0.8}100%{transform:translate(-50%,-50%) scale(3);opacity:0}}';
                document.head.appendChild(style);
            }
            setTimeout(function () { gogo.remove(); }, 1300);
        });
    }

    // Loading screen
    var loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', function () {
            setTimeout(function () {
                loader.classList.add('fade-out');
                setTimeout(function () {
                    loader.style.display = 'none';
                }, 600);
            }, 800);
        });
    }
})();
