// Decorations: scenery, animals, growing-plant badge, per-screen flora, leaf bursts.
(function () {
    const D = document, sc = D.createElement('div');
    sc.id = 'scene';
    sc.setAttribute('aria-hidden', 'true');

    let t = '';
    [
        [110, 236, 70, 0], [205, 232, 95, 1], [330, 240, 60, 0],
        [455, 228, 88, 1], [640, 244, 66, 0], [790, 236, 92, 1],
        [1085, 238, 90, 1], [1230, 232, 72, 0], [1350, 240, 96, 1]
    ].forEach(([x, y, h, k]) => {
        t += k
            ? `<rect x="${x - 5}" y="${y - h * 0.35}" width="10" height="${h * 0.4}" fill="var(--trunk)"/>
         <circle cx="${x}" cy="${y - h * 0.62}" r="${h * 0.34}" fill="var(--tree2)"/>
         <circle cx="${x - h * 0.2}" cy="${y - h * 0.45}" r="${h * 0.24}" fill="var(--tree)"/>
         <circle cx="${x + h * 0.22}" cy="${y - h * 0.45}" r="${h * 0.24}" fill="var(--tree)"/>`
            : `<rect x="${x - 4}" y="${y - h * 0.25}" width="8" height="${h * 0.3}" fill="var(--trunk)"/>
         <path d="M${x} ${y - h} L${x + h * 0.3} ${y - h * 0.45} H${x + h * 0.18} L${x + h * 0.38} ${y - h * 0.1} H${x - h * 0.38} L${x - h * 0.18} ${y - h * 0.45} H${x - h * 0.3}Z" fill="var(--tree)"/>`;
    });

    const bush = [[40, 250], [560, 246], [890, 252], [1180, 248], [1410, 250]]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="38" ry="22" fill="var(--tree2)"/><ellipse cx="${x + 26}" cy="${y + 4}" rx="28" ry="17" fill="var(--tree)"/>`)
        .join('');

    const pond = `<ellipse cx="985" cy="268" rx="95" ry="17" fill="#6fc3e6" fill-opacity=".85"/>
    <ellipse cx="985" cy="266" rx="70" ry="10" fill="#fff" fill-opacity=".25"/>
    <ellipse class="rip" cx="960" cy="268" rx="30" ry="5" fill="none" stroke="#fff" stroke-width="2"/>
    <ellipse class="rip" style="animation-delay:-2s" cx="1020" cy="270" rx="26" ry="4" fill="none" stroke="#fff" stroke-width="2"/>`;

    const stars = Array.from({ length: 40 }, () => `${(Math.random() * 100) | 0}vw ${(Math.random() * 45) | 0}vh 0 ${Math.random() < 0.2 ? 1 : 0}px #fff`).join(',');

    sc.innerHTML =
        `<div class="stars" style="box-shadow:${stars}"></div><div class="sun"></div>` +
        [[12, 0.9, 0], [34, 0.6, -35], [58, 1.1, -70]].map(c => `<div class="cl" style="top:${c[0]}%;transform:scale(${c[1]});animation-delay:${c[2]}s"></div>`).join('') +
        ['🐦', '🕊️', '🐦'].map((e, i) => `<span class="bd" style="top:${9 + i * 9}%;animation-duration:${34 + i * 9}s;animation-delay:-${i * 13}s">${e}</span>`).join('') +
        [['🦋', 18, 22], ['🐝', 40, 60], ['🦋', 28, 72]].map((b, i) => `<span class="bf" style="top:${b[1]}%;left:${b[2]}%;animation-duration:${14 + i * 4}s;animation-delay:-${i * 5}s">${b[0]}</span>`).join('') +
        Array.from({ length: 9 }, (_, i) => `<span class="ff" style="top:${(45 + Math.random() * 40) | 0}%;left:${(Math.random() * 95) | 0}%;animation-delay:-${i * 1.1}s,-${i * 2}s"></span>`).join('') +
        ['🍃', '🍂', '🌿', '🍃', '🌸', '🍃'].map((e, i) => `<span class="lf" style="left:${8 + i * 17}%;animation-duration:${15 + i * 3}s;animation-delay:-${i * 4}s">${e}</span>`).join('') +
        `<svg class="land" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice">
      <path d="M0 150 Q240 60 520 130 T1000 110 T1440 90 V300 H0Z" fill="var(--hill1)"/>
      <path d="M0 200 Q300 120 620 180 T1200 160 T1440 170 V300 H0Z" fill="var(--hill2)"/>
      ${t}
      <path d="M0 250 Q360 195 720 238 T1440 218 V300 H0Z" fill="var(--hill3)"/>
      ${bush}${pond}
    </svg>` +
        `<span class="walk">🐇</span>
     <span class="walk" style="animation-duration:200s;animation-delay:-90s;bottom:100px">🐢</span>
     <span class="walk" style="animation-duration:160s;animation-delay:-40s;bottom:96px">🦔</span>
     <div class="flora"></div>`;

    D.body.prepend(sc);

    const fl = sc.querySelector('.flora');
    const F = {
        d: ['🌻', '🌷', '🌿', '🌼', '🍏', '🌺', '🍀', '🌻', '🌷', '🌼'],
        s1: ['🌻', '🌷', '🌼', '🌺', '🌸', '🌻', '🌷', '🌼', '🌺', '🌸'],
        s2: ['🍎', '🥗', '🌿', '🌻', '💧', '🥦', '🌷', '🍎', '🌿', '🌼'],
        t3_1: ['🌸', '🌷', '🌺', '🌼', '💐', '🌸', '🌷', '🌺', '🌼', '💐'],
        t3_2: ['🍼', '🌷', '🌼', '🌻', '🌱', '🌸', '🍎', '🌼', '🌷', '🌱'],
        t3_4: ['🍎', '🥦', '🥕', '🌻', '🌿', '🥗', '🍅', '🌷', '🍏', '🌿'],
        t3_8: ['🏥', '🌿', '🌻', '💊', '🌷', '💉', '🌼', '🌺', '🌿', '🍀'],
        t3_9: ['🌳', '🌲', '🌿', '🌻', '🌊', '🌱', '🌳', '🍃', '🌼', '🌿'],
        achieve: ['🌱', '🌿', '🌻', '🍏', '🌷', '🌿', '🌱', '🌻', '🌿', '🌱'],
        quiz: ['🌸', '🌷', '🌺', '🌼', '🏆', '🌸', '🌷', '🌺', '🌼', '⭐'],
        wheel: ['🌸', '🌷', '🌺', '🌼', '🎡', '🌸', '🌷', '🌺', '🌼', '⭐']
    };

    let last = '';
    const eco = D.createElement('span');
    eco.className = 'eco';
    D.querySelector('.top').insertBefore(eco, D.querySelector('.top .nb'));

    function sync() {
        const id = location.hash.slice(1) || 's1';
        D.body.dataset.s = id;
        const k = F[id] ? id : 'd';
        if (k !== last) {
            last = k;
            fl.innerHTML = F[k].map(e => `<span>${e}</span>`).join('');
        }
        const n = ORDER.filter(x => seen.has(x)).length;
        const pct = n / ORDER.length;
        eco.textContent = (pct < 0.25 ? '🌱' : pct < 0.6 ? '🌿' : pct < 0.9 ? '🌳' : '🌳🍎') + ' ' + n + '/' + ORDER.length;
        eco.title = 'Your plant grows as you explore all SDG 3 screens';
    }

    addEventListener('hashchange', sync);
    sync();

    const old = feedback;
    feedback = function (el, ok, msg) {
        old(el, ok, msg);
        if (ok && el) {
            const r = el.getBoundingClientRect();
            for (let i = 0; i < 10; i++) {
                const s = D.createElement('span');
                s.className = 'leafb';
                s.textContent = ['🍃', '💚', '⭐', '🌸'][i % 4];
                s.style.left = (r.left + 40) + 'px';
                s.style.top = r.top + 'px';
                s.style.setProperty('--dx', (Math.random() * 260 - 130) + 'px');
                s.style.setProperty('--dy', (-60 - Math.random() * 140) + 'px');
                s.style.setProperty('--r', (Math.random() * 360) + 'deg');
                D.body.appendChild(s);
                setTimeout(() => s.remove(), 1200);
            }
        }
    };
})();