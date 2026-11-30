// Core engine: 1280x720 scaler, vivid live animations, dynamic back stack, audio, QR codes

let st = [],
    seen = new Set(),
    skipPush = false,
    audio = false,
    quizBest = null,
    gameBest = null,
    liveLayerEl = null,
    slideHostEl = null;

try {
    JSON.parse(localStorage.getItem('sdg3-pdf-seen') || '[]').forEach(x => seen.add(x));
} catch (e) { }

try {
    const savedHist = JSON.parse(sessionStorage.getItem('sdg3-hist') || '[]');
    if (Array.isArray(savedHist) && savedHist.length) st = savedHist;
} catch (e) { }

function saveHist() {
    try {
        sessionStorage.setItem('sdg3-hist', JSON.stringify(st.slice(-50)));
    } catch (e) { }
}

const PARENT_MAP = {
    s2: 's1',
    menu: 's2',
    targets: 'menu',
    obj: 'menu',
    achieve: 'menu',
    conclusion: 'menu',
    quizgame: 'menu',
    t3_1: 'targets', t3_2: 'targets', t3_3: 'targets', t3_4: 'targets', t3_5: 'targets',
    t3_6: 'targets', t3_7: 'targets', t3_8: 'targets', t3_9: 'targets',
    t3_a: 'targets', t3_b: 'targets', t3_c: 'targets', t3_d: 'targets',
    t3_b1: 't3_b', t3_b2: 't3_b', t3_b3: 't3_b',
    t3_d2: 't3_d',
    quiz: 'quizgame',
    wheel: 'quizgame',
    help: 'menu',
    exit: 'menu'
};

const $ = s => document.querySelector(s);

function fitStage() {
    const sc = $('#scaler');
    if (!sc) return;
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1.35);
    sc.style.transform = `scale(${scale})`;
}
addEventListener('resize', fitStage);

// Vivid Continuous Live Background & Interactive Click Bursts
function ensureStageLayers(app) {
    if (liveLayerEl && slideHostEl && liveLayerEl.parentNode === app) return;

    liveLayerEl = document.createElement('div');
    liveLayerEl.className = 'live-layer';
    liveLayerEl.setAttribute('aria-hidden', 'true');

    const cloudSVG = (w) => `<svg viewBox="0 0 180 72" width="${w}" aria-hidden="true">
    <path d="M36 62 H146 C164 62 174 48 170 34 C166 22 152 18 140 22 C132 6 106 0 88 12 C74 4 50 10 44 26 C26 24 14 38 18 50 C21 58 28 62 36 62Z" fill="#fff"/>
  </svg>`;

    const leafSVG = (fill, w) => `<svg viewBox="0 0 36 28" width="${w}" aria-hidden="true">
    <path d="M4 22 Q12 4 32 4 Q26 24 4 22Z" fill="${fill}"/>
    <path d="M4 22 Q18 14 29 6" stroke="rgba(255,255,255,.5)" stroke-width="1.5" fill="none"/>
  </svg>`;

    const butterflySVG = (fill) => `<svg viewBox="0 0 44 36" width="38" aria-hidden="true">
    <ellipse cx="13" cy="13" rx="11" ry="10" fill="${fill}" transform="rotate(-18 13 13)"/>
    <ellipse cx="31" cy="13" rx="11" ry="10" fill="${fill}" transform="rotate(18 31 13)"/>
    <ellipse cx="16" cy="26" rx="8" ry="6.5" fill="${fill}" opacity=".88"/>
    <ellipse cx="28" cy="26" rx="8" ry="6.5" fill="${fill}" opacity=".88"/>
    <rect x="20.5" y="7" width="3" height="22" rx="1.5" fill="#4e3727"/>
  </svg>`;

    const birdSVG = `<svg viewBox="0 0 54 28" width="44" aria-hidden="true">
    <path class="wing-l" d="M27 18 Q15 2 3 14" fill="none" stroke="#456352" stroke-width="3.2" stroke-linecap="round"/>
    <path class="wing-r" d="M27 18 Q39 2 51 14" fill="none" stroke="#456352" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`;

    const grassSVG = `<svg viewBox="0 0 48 24" width="44" height="22" aria-hidden="true">
    <path d="M8 24 Q6 10 2 3 Q11 10 13 24Z" fill="#6b9647"/>
    <path d="M18 24 Q20 8 24 1 Q25 11 26 24Z" fill="#7aa854"/>
    <path d="M31 24 Q35 11 42 5 Q38 14 36 24Z" fill="#5e873c"/>
  </svg>`;

    const clouds = [
        { top: 32, w: 195, dur: 44, delay: -8 },
        { top: 108, w: 150, dur: 58, delay: -28 },
        { top: 184, w: 170, dur: 66, delay: -46 },
        { top: 256, w: 125, dur: 52, delay: -19 }
    ].map(c => `<div class="live-cloud" style="top:${c.top}px;animation-duration:${c.dur}s;animation-delay:${c.delay}s">${cloudSVG(c.w)}</div>`).join('');

    const birds = [
        { top: 64, dur: 28, delay: -6 },
        { top: 118, dur: 36, delay: -20 },
        { top: 162, dur: 32, delay: -12 }
    ].map(b => `<div class="live-bird" style="top:${b.top}px;animation-duration:${b.dur}s;animation-delay:${b.delay}s">${birdSVG}</div>`).join('');

    const butterflies = [
        { left: 160, top: 210, col: '#f4a261', dur: 14, delay: -3 },
        { left: 740, top: 155, col: '#5ec2d4', dur: 17, delay: -9 },
        { left: 950, top: 410, col: '#f27c85', dur: 15, delay: -5 },
        { left: 380, top: 470, col: '#f2bf38', dur: 18, delay: -11 }
    ].map(bf => `<div class="live-butterfly" style="left:${bf.left}px;top:${bf.top}px;animation-duration:${bf.dur}s;animation-delay:${bf.delay}s">${butterflySVG(bf.col)}</div>`).join('');

    const leaves = [
        { left: 95, col: '#82aa5a', w: 28, dur: 13, delay: -2 },
        { left: 265, col: '#9cc26f', w: 22, dur: 16, delay: -10 },
        { left: 455, col: '#e6a66c', w: 25, dur: 14, delay: -6 },
        { left: 665, col: '#f2a4b0', w: 20, dur: 15, delay: -12 },
        { left: 830, col: '#82aa5a', w: 26, dur: 17, delay: -4 },
        { left: 1020, col: '#a9cc7a', w: 22, dur: 14, delay: -8 },
        { left: 1180, col: '#e6a66c', w: 24, dur: 16, delay: -13 }
    ].map(lf => `<div class="live-leaf" style="left:${lf.left}px;animation-duration:${lf.dur}s;animation-delay:${lf.delay}s">${leafSVG(lf.col, lf.w)}</div>`).join('');

    const motes = [
        [130, 520, 18, 9, -2], [280, 410, 14, 11, -5], [440, 560, 16, 10, -7],
        [590, 390, 14, 12, -3], [730, 480, 18, 11, -6], [890, 550, 14, 9, -4],
        [1040, 420, 18, 12, -8], [1160, 530, 15, 10, -1], [350, 290, 12, 11, -6],
        [920, 260, 14, 10, -3]
    ].map(([x, y, sz, dur, dl]) =>
        `<div class="live-mote" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;animation-duration:${dur}s;animation-delay:${dl}s"></div>`
    ).join('');

    const grass = `<div class="live-grass">${grassSVG.repeat(8)}</div>`;

    liveLayerEl.innerHTML = `<div class="live-sunrays"></div><div class="live-sun"></div>${clouds}${birds}${butterflies}${leaves}${motes}${grass}`;

    slideHostEl = document.createElement('div');
    slideHostEl.className = 'slide-host';

    app.innerHTML = '';
    app.appendChild(liveLayerEl);
    app.appendChild(slideHostEl);

    if (!app._burstBound) {
        app._burstBound = true;
        app.addEventListener('click', (e) => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const rect = app.getBoundingClientRect();
            const x = (e.clientX - rect.left) / (rect.width / 1280);
            const y = (e.clientY - rect.top) / (rect.height / 720);
            spawnBurst(x, y);
        });
    }
}

function spawnBurst(x, y) {
    if (!liveLayerEl) return;
    const cols = ['#78b84a', '#f5b418', '#5ec2d4', '#e87a54'];
    for (let i = 0; i < 6; i++) {
        const p = document.createElement('div');
        p.className = 'click-spark';
        p.style.left = (x - 8) + 'px';
        p.style.top = (y - 8) + 'px';
        const ang = (Math.PI * 2 * i) / 6 + (Math.random() * 0.5 - 0.25);
        const dist = 34 + Math.random() * 34;
        p.style.setProperty('--tx', Math.cos(ang) * dist + 'px');
        p.style.setProperty('--ty', Math.sin(ang) * dist + 'px');
        p.style.setProperty('--rot', (Math.random() * 240 - 120) + 'deg');
        p.innerHTML = `<svg viewBox="0 0 20 20" width="16" height="16"><path d="M10 1 L12.5 7.5 L19 10 L12.5 12.5 L10 19 L7.5 12.5 L1 10 L7.5 7.5 Z" fill="${cols[i % cols.length]}"/></svg>`;
        liveLayerEl.appendChild(p);
        setTimeout(() => p.remove(), 750);
    }
}

function animateSlideElements(host) {
    host.classList.remove('slide-enter');
    void host.offsetWidth;
    host.classList.add('slide-enter');

    const targets = host.querySelectorAll('.kraft-card, .gloss-pill, .bevel-obj, .uhc-circle, .ach-node, .gold-btn, .hang-board');
    targets.forEach((el, idx) => {
        el.classList.add('pop-in');
        el.style.animationDelay = `${Math.min(idx * 45, 450)}ms`;
    });
}

const bgm = document.getElementById('bgm');
let musicStarted = false;

function toggleMusic() {
    if (!bgm) return;
    if (audio) {
        if (!musicStarted) {
            bgm.volume = 0.15;
            bgm.play().catch(() => { });
            musicStarted = true;
        } else {
            bgm.play().catch(() => { });
        }
    } else {
        bgm.pause();
    }
}

function say(t) {
    if (audio && window.speechSynthesis && t) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(t);
        u.lang = 'en-US';
        speechSynthesis.speak(u);
    }
}

function toggleAudio() {
    audio = !audio;
    const b = $('#aud');
    const cw = $('#cap-wrap');
    b.textContent = audio ? '🔊 Audio' : '🔇 Audio';
    b.setAttribute('aria-pressed', audio);
    if (audio) {
        cw.classList.remove('hidden');
        say($('#cap').textContent);
    } else {
        cw.classList.add('hidden');
        window.speechSynthesis && speechSynthesis.cancel();
    }
    toggleMusic();
}

function go(id) {
    if (location.hash === '#' + id) render();
    else location.hash = id;
}

function next() {
    const i = ORDER.indexOf(cur());
    if (i === -1) go('menu');
    else go(ORDER[Math.min(i + 1, ORDER.length - 1)]);
}

function back() {
    const current = cur();
    while (st.length > 1 && st[st.length - 1] === current) {
        st.pop();
    }

    let target;
    if (st.length >= 1 && st[st.length - 1] !== current) {
        target = st[st.length - 1];
    } else {
        target = PARENT_MAP[current] || 's1';
        st = [target];
    }

    saveHist();
    skipPush = true;
    if (location.hash === '#' + target) {
        skipPush = false;
        render();
    } else {
        location.hash = target;
    }
}

function cur() {
    return location.hash.slice(1) || 's1';
}

addEventListener('hashchange', () => {
    const id = cur();
    if (skipPush) {
        skipPush = false;
    } else if (st.length > 1 && st[st.length - 2] === id) {
        st.pop();
    } else if (st[st.length - 1] !== id) {
        st.push(id);
    }
    saveHist();
    render();
});

function feedback(el, ok, msg) {
    if (!el) return;
    el.innerHTML = `<span class="${ok ? 'fb-ok' : 'fb-no'}">${ok ? '✔ ' : '✘ '}${msg}</span>`;
    say(msg);
    if (ok && typeof confetti === 'function') {
        confetti({ particleCount: 30, spread: 55, origin: { y: 0.72 } });
    }
}

function makeQR(hashTarget) {
    const url = (location.href.split('#')[0] || 'https://sdg3.local/') + '#' + hashTarget;
    if (typeof qrcode === 'function') {
        try {
            const qr = qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            const svg = qr.createSvgTag({ cellSize: 4, margin: 1, scalable: true });
            return svg.replace(
                /^<svg\b/,
                '<svg width="176" height="176" style="display:block;width:176px;height:176px"'
            );
        } catch (e) {
            console.warn('QR generation failed, using fallback:', e);
        }
    }
    return `<svg viewBox="0 0 100 100" width="176" height="176" style="display:block;width:176px;height:176px" aria-label="QR code to ${hashTarget}">
    <rect width="100" height="100" fill="#fff"/>
    <rect x="6" y="6" width="24" height="24" fill="none" stroke="#111" stroke-width="5"/>
    <rect x="13" y="13" width="10" height="10" fill="#111"/>
    <rect x="70" y="6" width="24" height="24" fill="none" stroke="#111" stroke-width="5"/>
    <rect x="77" y="13" width="10" height="10" fill="#111"/>
    <rect x="6" y="70" width="24" height="24" fill="none" stroke="#111" stroke-width="5"/>
    <rect x="13" y="77" width="10" height="10" fill="#111"/>
    <rect x="38" y="8" width="8" height="8" fill="#111"/><rect x="52" y="14" width="8" height="8" fill="#111"/>
    <rect x="38" y="24" width="16" height="8" fill="#111"/><rect x="8" y="38" width="12" height="8" fill="#111"/>
    <rect x="28" y="40" width="18" height="10" fill="#111"/><rect x="54" y="38" width="10" height="16" fill="#111"/>
    <rect x="72" y="42" width="18" height="8" fill="#111"/><rect x="12" y="54" width="14" height="8" fill="#111"/>
    <rect x="36" y="58" width="12" height="12" fill="#111"/><rect x="64" y="64" width="12" height="12" fill="#111"/>
    <rect x="82" y="58" width="10" height="18" fill="#111"/><rect x="40" y="78" width="16" height="12" fill="#111"/>
    <rect x="64" y="82" width="26" height="10" fill="#111"/>
  </svg>`;
}

// Wooden bottom planks & bottom slide segment strip matching PDF
function woodNav({ showBack = true, showHome = true, showNext = true, backAct = 'back()', nextAct = 'next()' } = {}) {
    const idx = ORDER.indexOf(cur());
    const segs = ORDER.slice(0, 25).map((_, i) =>
        `<i class="slide-seg ${i < idx ? 'done' : i === idx ? 'active' : ''}"></i>`
    ).join('');

    return `
    ${showBack ? `<button class="wood-plank wood-back" onclick="${backAct}"><span class="pin-dot"></span>${SVG.sprout}← BACK</button>` : ''}
    ${showHome ? `<button class="wood-plank wood-home" onclick="go('menu')"><span class="pin-dot"></span>${SVG.sprout}HOME ${SVG.homeHouse}</button>` : ''}
    ${showNext ? `<button class="wood-plank wood-next" onclick="${nextAct}"><span class="pin-dot"></span>${SVG.sprout}NEXT →</button>` : ''}
    <div class="slide-track" aria-hidden="true">${segs}</div>
  `;
}

function render() {
    const id = cur();
    const app = $('#app');

    if (ORDER.includes(id)) {
        seen.add(id);
        try { localStorage.setItem('sdg3-pdf-seen', JSON.stringify([...seen])); } catch (e) { }
    }

    const idx = ORDER.indexOf(id);
    $('#slide-counter').textContent = idx >= 0 ? `${Math.min(idx + 1, 25)} / 25` : 'SDG 3';

    ensureStageLayers(app);
    slideHostEl.className = 'stage bg-cream-clouds';
    slideHostEl.innerHTML = '';

    const viewFn = V[id] || V.s1;
    viewFn(slideHostEl);

    app.className = slideHostEl.className;
    slideHostEl.className = 'slide-host';

    animateSlideElements(slideHostEl);

    $('#cap').textContent = NAR[id] || '';
    if (audio) say(NAR[id]);
    fitStage();
    scrollTo(0, 0);
    app.focus({ preventScroll: true });
}