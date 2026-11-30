// Complete 1:1 Screen Views (PDF Pages 1–25 + Interactive Quiz, Spin the Wheel, Help & Exit)

// Supplemental & Enhanced Vector Icons (zero plain emojis)
Object.assign(SVG, {
  blackPushpin: `<svg viewBox="0 0 46 54" width="42" height="50" aria-hidden="true">
    <ellipse cx="23" cy="10" rx="14" ry="6" fill="#181818"/>
    <rect x="17" y="12" width="12" height="16" fill="#181818"/>
    <ellipse cx="23" cy="30" rx="18" ry="6" fill="#181818"/>
    <line x1="23" y1="34" x2="23" y2="52" stroke="#181818" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  staffGroup: `<svg viewBox="0 0 80 64" width="66" height="54" aria-hidden="true">
    <circle cx="22" cy="24" r="9" fill="#214668"/><circle cx="58" cy="24" r="9" fill="#214668"/><circle cx="40" cy="18" r="11" fill="#183652"/>
    <path d="M8 58 C8 38 36 38 36 58Z M44 58 C44 38 72 38 72 58Z M24 58 C24 34 56 34 56 58Z" fill="#214668"/>
  </svg>`,

  goldCoins: `<svg viewBox="0 0 80 68" width="66" height="56" aria-hidden="true">
    <ellipse cx="26" cy="54" rx="14" ry="6" fill="#e5a922"/><ellipse cx="26" cy="44" rx="14" ry="6" fill="#ffcf40"/>
    <ellipse cx="52" cy="54" rx="14" ry="6" fill="#e5a922"/><ellipse cx="52" cy="44" rx="14" ry="6" fill="#ffcf40"/>
    <ellipse cx="52" cy="34" rx="14" ry="6" fill="#e5a922"/><ellipse cx="52" cy="24" rx="14" ry="6" fill="#ffcf40"/>
  </svg>`,

  facilityIcon: `<svg viewBox="0 0 76 66" width="66" height="56" aria-hidden="true">
    <rect x="12" y="14" width="52" height="44" fill="#dfecf5" stroke="#226094" stroke-width="3"/>
    <rect x="30" y="6" width="16" height="16" fill="#fff" stroke="#226094" stroke-width="2.5"/>
    <path d="M38 9 V19 M33 14 H43" stroke="#e53935" stroke-width="3"/>
    <rect x="33" y="42" width="10" height="16" fill="#226094"/>
  </svg>`,

  mapPin: `<svg viewBox="0 0 70 68" width="62" height="60" aria-hidden="true">
    <path d="M8 58 Q35 34 62 58Z" fill="#63b558"/>
    <path d="M35 8 C23 8 17 18 17 27 C17 39 35 54 35 54 C35 54 53 39 53 27 C53 18 47 8 35 8Z" fill="#e63e3e"/>
    <circle cx="35" cy="26" r="7" fill="#fff"/>
  </svg>`,

  greenCheck: `<svg viewBox="0 0 24 24" width="22" height="22" style="vertical-align:middle;margin-right:6px" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#24b354"/>
    <polyline points="7,12 10.5,15.5 17.5,8.5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  scallopBadge: (n) => `<svg viewBox="0 0 58 58" width="54" height="54" style="flex:none" aria-hidden="true">
    <circle cx="29" cy="29" r="24" fill="#fff" stroke="#eb963d" stroke-width="4" stroke-dasharray="10 4"/>
    <text x="29" y="37" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#eb963d">${n}</text>
  </svg>`,

  numCircle: (n) => `<svg viewBox="0 0 44 44" width="40" height="40" style="flex:none" aria-hidden="true">
    <circle cx="22" cy="22" r="19" fill="#fff" stroke="#eb963d" stroke-width="3.5" stroke-dasharray="8 3"/>
    <text x="22" y="29" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="21" fill="#eb963d">${n}</text>
  </svg>`,

  achieveArrows: `<svg viewBox="0 0 1280 720" width="1280" height="720" aria-hidden="true">
    <!-- 1: Mid-Left -->
    <path d="M482 350 Q434 352 390 368" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="402,353 385,370 409,374" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 2: Top-Left -->
    <path d="M510 268 Q468 232 412 214" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="426,206 406,212 419,228" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 3: Top-Center -->
    <path d="M640 206 Q638 180 626 158" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="618,174 624,154 639,166" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 4: Top-Right -->
    <path d="M770 268 Q816 244 858 202" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="840,203 862,198 856,220" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 5: Mid-Right -->
    <path d="M798 378 Q838 384 878 374" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="862,366 883,373 868,388" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 6: Bottom-Right -->
    <path d="M746 496 Q764 526 782 546" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="764,544 786,550 781,528" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 7: Bottom-Left -->
    <path d="M526 492 Q508 532 492 562" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round"/>
    <polyline points="484,544 490,567 506,555" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  seniorDoctor: `<svg viewBox="0 0 140 118" width="134" height="112" aria-hidden="true">
    <circle cx="42" cy="30" r="16" fill="#f3be9c"/>
    <path d="M26 26 C26 10 58 10 58 26Z" fill="#cfd6dd"/>
    <circle cx="37" cy="30" r="2" fill="#2b2927"/><circle cx="47" cy="30" r="2" fill="#2b2927"/>
    <path d="M38 37 Q42 41 46 37" fill="none" stroke="#7d4a35" stroke-width="2" stroke-linecap="round"/>
    <path d="M20 110 L26 48 H58 L64 110Z" fill="#52779e"/>
    <circle cx="98" cy="28" r="16" fill="#f3be9c"/>
    <path d="M82 24 C82 8 114 8 114 24Z" fill="#233245"/>
    <circle cx="93" cy="28" r="2" fill="#2b2927"/><circle cx="103" cy="28" r="2" fill="#2b2927"/>
    <path d="M94 35 Q98 39 102 35" fill="none" stroke="#7d4a35" stroke-width="2" stroke-linecap="round"/>
    <path d="M74 110 L80 46 H116 L122 110Z" fill="#fff" stroke="#cad2da" stroke-width="2"/>
    <path d="M88 48 Q98 68 108 48" fill="none" stroke="#3c6e8f" stroke-width="3"/>
    <rect x="76" y="68" width="22" height="28" rx="3" fill="#81b9d4"/>
  </svg>`,

  boyMeal: `<svg viewBox="0 0 150 120" width="142" height="114" aria-hidden="true">
    <circle cx="75" cy="34" r="22" fill="#f3be9c"/>
    <path d="M53 28 C53 8 97 8 97 28Z" fill="#2b2725"/>
    <circle cx="67" cy="34" r="2.3" fill="#222"/><circle cx="83" cy="34" r="2.3" fill="#222"/>
    <path d="M69 43 Q75 48 81 43" fill="none" stroke="#7d4a35" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M46 88 C46 58 104 58 104 88Z" fill="#7fa2d6"/>
    <rect x="14" y="88" width="122" height="22" rx="5" fill="#d9a06c"/>
    <ellipse cx="44" cy="84" rx="18" ry="8" fill="#f2cc5c"/>
    <ellipse cx="102" cy="84" rx="22" ry="9" fill="#fff" stroke="#ccc"/>
    <circle cx="94" cy="81" r="5" fill="#70b85c"/><circle cx="104" cy="82" r="5" fill="#e6534b"/><circle cx="112" cy="81" r="4.5" fill="#f5b832"/>
  </svg>`,

  docChildCare: `<svg viewBox="0 0 150 105" width="142" height="98" aria-hidden="true">
    <circle cx="44" cy="40" r="17" fill="#f3be9c"/>
    <path d="M27 36 C27 18 61 18 61 36Z" fill="#4f3321"/>
    <circle cx="39" cy="40" r="2" fill="#222"/><circle cx="49" cy="40" r="2" fill="#222"/>
    <path d="M40 47 Q44 51 48 47" fill="none" stroke="#7d4a35" stroke-width="2" stroke-linecap="round"/>
    <path d="M20 98 L26 58 H62 L68 98Z" fill="#b86b5e"/>
    <circle cx="102" cy="28" r="17" fill="#f3be9c"/>
    <path d="M85 24 C85 6 119 6 119 24Z" fill="#4f3321"/>
    <circle cx="97" cy="28" r="2" fill="#222"/><circle cx="107" cy="28" r="2" fill="#222"/>
    <path d="M98 35 Q102 39 106 35" fill="none" stroke="#7d4a35" stroke-width="2" stroke-linecap="round"/>
    <path d="M76 98 L82 46 H122 L128 98Z" fill="#fff" stroke="#cad2da" stroke-width="2"/>
    <path d="M92 48 Q102 68 112 48" fill="none" stroke="#457b9d" stroke-width="3"/>
  </svg>`,

  earthDove: `<svg viewBox="0 0 150 135" width="142" height="128" aria-hidden="true">
    <circle cx="75" cy="70" r="42" fill="#4aa3c8"/>
    <path d="M55 54 Q75 38 95 56 Q83 86 57 78Z" fill="#82bf56"/>
    <circle cx="75" cy="18" r="11" fill="#5da63e"/><circle cx="29" cy="48" r="10" fill="#5da63e"/>
    <circle cx="121" cy="48" r="10" fill="#5da63e"/><circle cx="37" cy="100" r="10" fill="#5da63e"/>
    <circle cx="113" cy="100" r="10" fill="#5da63e"/><circle cx="75" cy="118" r="10" fill="#5da63e"/>
    <path d="M32 22 Q44 10 56 22 Q44 30 32 22Z" fill="#fff"/>
    <polygon points="55,21 62,23 55,25" fill="#f2a93b"/>
  </svg>`,

  counselorChild: `<svg viewBox="0 0 165 125" width="156" height="118" aria-hidden="true">
    <circle cx="44" cy="34" r="16" fill="#c98e68"/>
    <path d="M26 36 C24 12 64 12 62 36Z" fill="#3b2618"/>
    <circle cx="39" cy="34" r="2" fill="#222"/><circle cx="49" cy="34" r="2" fill="#222"/>
    <path d="M40 41 Q44 45 48 41" fill="none" stroke="#5b3421" stroke-width="2" stroke-linecap="round"/>
    <path d="M22 116 L30 52 H60 L68 116Z" fill="#7fc7df"/>
    <ellipse cx="124" cy="94" rx="28" ry="22" fill="#5ca844"/>
    <circle cx="120" cy="58" r="14" fill="#f3be9c"/>
    <path d="M106 54 C106 40 134 40 134 54Z" fill="#222"/>
    <circle cx="116" cy="58" r="1.8" fill="#222"/><circle cx="124" cy="58" r="1.8" fill="#222"/>
    <path d="M108 98 L114 72 H132 L138 98Z" fill="#f2bf38"/>
    <ellipse cx="120" cy="22" rx="23" ry="15" fill="#d9eef5" stroke="#85b5c4" stroke-width="2"/>
    <path d="M110 22 Q118 14 126 22 Q118 30 114 20" fill="none" stroke="#4f8294" stroke-width="2"/>
  </svg>`,

  crossingGuard: `<svg viewBox="0 0 220 112" width="212" height="106" aria-hidden="true">
    <rect x="18" y="90" width="26" height="15" fill="#fff"/><rect x="60" y="90" width="26" height="15" fill="#fff"/>
    <rect x="102" y="90" width="26" height="15" fill="#fff"/><rect x="144" y="90" width="26" height="15" fill="#fff"/>
    <line x1="16" y1="44" x2="16" y2="76" stroke="#7a5230" stroke-width="3"/>
    <circle cx="16" cy="34" r="12" fill="#d93b2b" stroke="#fff" stroke-width="2"/>
    <text x="16" y="38" text-anchor="middle" fill="#fff" font-weight="900" font-size="7">STOP</text>
    <circle cx="48" cy="24" r="11" fill="#f3be9c"/>
    <circle cx="45" cy="24" r="1.5" fill="#222"/><circle cx="51" cy="24" r="1.5" fill="#222"/>
    <rect x="37" y="36" width="22" height="34" rx="4" fill="#c7e65e"/>
    <circle cx="112" cy="36" r="10" fill="#f3be9c"/><path d="M102 33 C102 22 122 22 122 33Z" fill="#3a281d"/>
    <rect x="103" y="48" width="18" height="26" rx="3" fill="#63b558"/>
    <circle cx="164" cy="36" r="10" fill="#f3be9c"/><path d="M154 33 C154 22 174 22 174 33Z" fill="#4f3321"/>
    <rect x="155" y="48" width="18" height="26" rx="3" fill="#4d7ec7"/>
  </svg>`
});

const V = {
  // PAGE 1: Cover Screen
  s1(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>
      <div class="abs pe-none" style="left:360px;bottom:-18px;transform:rotate(95deg)">${SVG.leafCorner}</div>

      <div class="abs z3" style="left:0;right:0;top:14px;text-align:center">
        <h1 class="f-display" style="margin:0;font-size:96px;line-height:.88;color:#c94b2d">SDG 3:</h1>
        <div class="f-display" style="font-size:44px;color:#2b7a8c;margin-top:4px">GOOD HEALTH AND WELL-BEING</div>
        <p class="f-round" style="margin:10px auto 0;font-size:23px;line-height:1.25;max-width:650px;color:#383a3c">
          A closer look at the goal, its targets, and the<br>work needed to improve health for all.
        </p>
      </div>

      <div class="abs z2 pe-none" style="left:0;top:86px">${SVG.motherBaby}</div>
      <div class="abs z2 pe-none" style="left:0;bottom:0">${SVG.vaccineKids}</div>
      <div class="abs z2 pe-none" style="right:0;top:172px">${SVG.clinicBuilding}</div>
      <div class="abs z2 pe-none" style="right:0;bottom:0">${SVG.runningKids}</div>

      <div class="abs z2 pe-none" style="left:430px;top:256px">${SVG.coverGlobe}</div>
      <button class="pixel-start" onclick="go('s2')">START</button>
      ${woodNav({ showBack: false, showHome: false, showNext: false })}
    `;
  },

  // PAGE 2: Introduction of SDG 3
  s2(a) {
    a.innerHTML = `
      <div class="abs pe-none z1" style="inset:0">${SVG.p2MeadowBg}</div>
      <div class="abs pe-none z2" style="left:-8px;top:64px">${SVG.leafCorner}</div>

      <div class="abs z3" style="left:42px;top:6px">
        <h1 class="f-display" style="margin:0;font-size:50px;line-height:1;color:#c94b2d">INTRODUCTION OF SDG 3</h1>
        <div class="f-display" style="font-size:44px;color:#2b7a8c;margin-top:4px">GOOD HEALTH AND WELL-BEING</div>
      </div>

      <div class="abs z3" style="left:42px;top:218px;width:250px;height:274px;background:#4c9f38;padding:18px;color:#fff;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;gap:12px;align-items:flex-start">
          <span class="f-display" style="font-size:58px;line-height:.85">3</span>
          <span class="f-display" style="font-size:21px;line-height:1.1">GOOD HEALTH<br>AND WELL-BEING</span>
        </div>
        ${SVG.sdg3Icon}
      </div>

      <div class="abs z3 f-round" style="left:322px;top:140px;width:356px;height:518px;background:#f6e1d7;padding:24px 26px;font-size:24px;line-height:1.42;color:#2f2c2a">
        Sustainable Development Goal 3 (SDG 3) focuses on ensuring healthy lives and promoting well-being for everyone at all ages. It aims to improve healthcare services, prevent diseases, reduce maternal and child deaths, and support mental health.
      </div>

      <div class="abs z3" style="left:740px;top:60px;width:508px;height:318px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden">
        <video controls preload="metadata" style="width:100%;height:100%;object-fit:cover;display:none"
          onloadeddata="this.style.display='block'" src="videos/intro.mp4"></video>
      </div>

      <div class="abs z3 pe-none" style="left:716px;top:394px">${SVG.doctorOrbit}</div>
      ${woodNav({ showHome: false, nextAct: "go('menu')" })}
    `;
  },

  // PAGE 3: Main Menu
  menu(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3" style="left:405px;top:2px">${SVG.ribbonMain}</div>

      <button class="kraft-card" style="left:76px;top:164px" onclick="go('obj')">
        <span class="abs" style="left:-24px;top:-22px">${SVG.menuStar}</span>
        OBJECTIVES
        <span class="abs" style="right:-26px;top:-32px">${SVG.menuStethoHeart}</span>
      </button>

      <button class="kraft-card" style="left:476px;top:184px" onclick="go('targets')">
        <span class="abs" style="left:-24px;top:-22px">${SVG.menuStar}</span>
        13 TARGETS
        <span class="abs" style="right:-26px;bottom:-30px">${SVG.menuPillsBottle}</span>
      </button>

      <button class="kraft-card" style="left:872px;top:204px" onclick="go('achieve')">
        <span class="abs" style="left:-24px;top:-22px">${SVG.menuStar}</span>
        HOW CAN WE<br>ACHIEVE SDG 3?
        <span class="abs" style="right:-22px;top:-42px">${SVG.menuClipboard}</span>
      </button>

      <button class="kraft-card" style="left:268px;top:466px" onclick="go('conclusion')">
        <span class="abs" style="left:-24px;top:-22px">${SVG.menuStar}</span>
        CONCLUSION
        <span class="abs" style="right:6px;bottom:-10px">${SVG.menuLightbulb}</span>
      </button>

      <button class="kraft-card" style="left:660px;top:466px" onclick="go('quizgame')">
        <span class="abs" style="left:-24px;top:-22px">${SVG.menuStar}</span>
        QUIZ AND GAME
        <span class="abs" style="right:14px;top:-44px">${SVG.menuBubbles}</span>
      </button>

      ${woodNav({ nextAct: "go('targets')" })}
    `;
  },

  // PAGE 4: 13 Targets Dashboard
  targets(a) {
    a.innerHTML = `
      <div class="abs z1 pe-none" style="inset:0">${SVG.valleyLandscape}</div>
      <div class="abs z2 pe-none" style="left:8px;top:4px">${SVG.virusBlue}</div>
      <div class="abs z2 pe-none" style="right:36px;top:24px">${SVG.virusOrange}</div>

      <h2 class="abs z3 f-display" style="left:160px;right:160px;top:8px;margin:0;text-align:center;font-size:42px;line-height:1.1;color:#1d293f">
        WHAT ARE THE 13 TARGETS OF SDG 3:<br>GOOD HEALTH AND WELL-BEING?
      </h2>

      ${P4_BUTTONS.map(b => `
        <button class="gloss-pill z4" style="left:${b.x}px;top:${b.y}px;background:${b.bg}" onclick="go('${b.id}')">
          ${b.label}
        </button>`).join('')}

      ${woodNav({ nextAct: "go('obj')" })}
    `;
  },

  // PAGE 5: Objective of SDG 3
  obj(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z2 pe-none" style="left:0;bottom:48px">${SVG.pottedPlant}</div>

      <div class="hang-board z3" style="width:552px;margin:0 auto;padding:24px 30px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-display" style="font-size:44px;color:#542f16;line-height:1">OBJECTIVE OF SDG 3</div>
        <div class="f-round" style="font-size:17px;font-weight:700;color:#2a190d;margin-top:8px">
          Ensure healthy lives and promote well-being for all at all ages
        </div>
      </div>

      <div class="bevel-obj z3" style="left:192px;top:206px">
        <div class="f-round" style="font-size:20px;font-weight:700;margin-bottom:14px">REDUCING DISEASES AND DEATH RATES:</div>
        <div class="f-round" style="font-size:19px;font-weight:700;line-height:1.35">Lower maternal and child deaths and prevent the spread of major diseases.</div>
      </div>
      <div class="abs z4 pe-none" style="left:108px;top:292px">${SVG.heartArrowUp}</div>

      <div class="bevel-obj z3" style="left:708px;top:206px">
        <div class="f-round" style="font-size:20px;font-weight:700;margin-bottom:14px">IMPROVING HEALTHCARE ACCESS AND SAFETY:</div>
        <div class="f-round" style="font-size:19px;font-weight:700;line-height:1.35">Ensure everyone has access to affordable healthcare, safe medicines and a healthy environment</div>
      </div>
      <div class="abs z4 pe-none" style="left:1076px;top:268px">${SVG.maskedShieldBoy}</div>

      <div class="bevel-obj z3" style="left:442px;top:496px">
        <div class="f-round" style="font-size:20px;font-weight:700;margin-bottom:12px">STRENGTHENING HEALTHCARE SYSTEMS:</div>
        <div class="f-round" style="font-size:18px;font-weight:700;line-height:1.3">Support medical research, improve healthcare funding and strengthen disease prevention and early detection.</div>
      </div>
      <div class="abs z4 pe-none" style="left:368px;top:562px">${SVG.virusBanShield}</div>

      ${woodNav({ nextAct: "go('t3_1')" })}
    `;
  },

  // PAGE 6: Target 3.1
  t3_1(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>

      <div class="abs z3" style="left:0;right:0;top:8px;text-align:center">
        <div class="f-display" style="font-size:48px;color:#c63e3a;line-height:1">TARGET 3.1</div>
        <div class="f-display" style="font-size:44px;color:#c63e3a;text-decoration:underline;line-height:1.05">REDUCE MORTALITY</div>
      </div>

      <div class="abs z3" style="left:42px;top:138px;width:536px;height:256px;background:#b9dfec;border-radius:6px;display:flex;align-items:center;padding:18px;gap:14px">
        ${SVG.ultrasoundExam}
        <div class="f-body" style="background:rgba(218,225,228,.72);border-radius:40px;padding:24px 22px;font-size:20px;font-weight:700;text-align:center;line-height:1.3">
          Target 3.1 aims to reduce the number of women who die during pregnancy, childbirth, or shortly after giving birth.
        </div>
      </div>

      <div class="abs z3" style="left:42px;top:416px;width:536px;height:256px;background:#f8dce0;border-radius:6px;display:flex;align-items:center;padding:18px;gap:14px">
        ${SVG.pregnantWomanPink}
        <div class="f-body" style="background:rgba(244,230,232,.78);border-radius:40px;padding:24px 22px;font-size:20px;font-weight:700;text-align:center;line-height:1.3">
          The main goal is to make pregnancy and childbirth safer for all women by improving maternal healthcare services.
        </div>
      </div>

      <div class="abs z3" style="left:612px;top:176px;width:626px;height:318px;background:#dceac9;border-radius:6px;display:flex;align-items:center;padding:18px 22px;gap:18px">
        ${SVG.threeUltrasounds}
        <div class="f-body" style="background:rgba(222,226,216,.75);border-radius:64px;padding:28px 26px;font-size:21px;font-weight:700;line-height:1.32">
          <b style="display:block;margin-bottom:8px">Key points:</b>
          Ensure pregnant women receive proper healthcare, skilled birth assistance, medical treatment and regular check-ups to prevent pregnancy complications.
        </div>
      </div>

      <div class="abs z3" style="left:612px;top:520px;width:626px;height:162px;background:#ebdcf2;border-radius:6px;display:flex;align-items:center;padding:14px 24px;gap:22px">
        ${SVG.ultrasoundMonitor}
        <div class="f-body" style="font-size:20px;font-weight:700;line-height:1.3">
          <b style="display:block;margin-bottom:4px">2030 Goal</b>
          Below 70 reduce the global maternal mortality ratio to fewer than 70 deaths per 100,000 live births.
        </div>
      </div>

      ${woodNav({ nextAct: "go('t3_2')" })}
    `;
  },

  // PAGE 7: Target 3.2
  t3_2(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none z2" style="left:82px;top:14px">${SVG.dashedLoopArrow}</div>
      <div class="abs pe-none z2" style="left:28px;top:268px">${SVG.pastelBalloons}</div>
      <div class="abs pe-none z2" style="right:42px;top:14px;opacity:.32">${SVG.footprintsRibbon}</div>
      <div class="abs pe-none z2" style="right:54px;bottom:148px">${SVG.feetHeartbeat}</div>

      <h2 class="abs z3 f-pixel" style="left:170px;right:170px;top:14px;margin:0;text-align:center;font-size:44px;line-height:1.1;color:#63371e">
        Target 3.2: End Preventable Deaths<br>Under 5 Years of Age
      </h2>

      <div class="abs z3" style="left:118px;top:156px;width:486px;height:218px;background:#f5b7bf;border:2.5px dashed #dc7684;border-radius:999px;display:flex;align-items:center;padding:20px 30px;gap:18px;box-shadow:0 7px 0 #eb9da7">
        ${SVG.footprintsRibbon}
        <div class="f-body" style="font-size:21px;font-weight:700;line-height:1.32">
          Target 3.2 aims to eliminate preventable deaths among newborn babies and children under five years old.
        </div>
      </div>

      <div class="abs z3" style="left:118px;top:402px;width:486px;height:218px;background:#f5b7bf;border:2.5px dashed #dc7684;border-radius:999px;display:flex;align-items:center;padding:20px 30px;gap:18px;box-shadow:0 7px 0 #eb9da7">
        ${SVG.swaddledBaby}
        <div class="f-body" style="font-size:21px;font-weight:700;line-height:1.32">
          The main goal is to ensure that every baby and child receives proper healthcare to help them grow up healthy and safely.
        </div>
      </div>

      <div class="abs z3 pe-none" style="left:652px;top:172px">${SVG.babyCloudArrows}</div>
      <div class="abs z4 f-body" style="left:735px;top:172px;font-weight:800;font-size:19px;text-align:center">Improve Child<br>Healthcare</div>
      <div class="abs z4 f-body" style="left:1022px;top:172px;font-weight:800;font-size:19px;text-align:center">Improve Access to<br>Healthcare</div>
      <div class="abs z4 f-body" style="left:636px;top:308px;font-weight:800;font-size:19px;text-align:center">Provide<br>Vaccinations</div>
      <div class="abs z4 f-body" style="left:1048px;top:348px;font-weight:800;font-size:19px;text-align:center">Prevent Diseases<br>and Infections</div>
      <div class="abs z4 f-body" style="left:822px;top:446px;font-weight:800;font-size:19px;text-align:center">Ensure Proper<br>Nutrition</div>

      <div class="abs z3 f-body" style="left:692px;top:526px;width:458px;background:#e9d5e2;padding:14px 20px;box-shadow:10px 10px 0 #b392a5">
        <div style="text-align:center;font-weight:800;text-decoration:underline;color:#272452;font-size:18px;margin-bottom:6px">2030 Targets</div>
        <ul style="margin:0;padding-left:18px;font-size:16px;font-weight:700;line-height:1.35">
          <li>Neonatal Mortality: Reduce deaths to 12 or fewer per 1,000 live births.</li>
          <li>Under-5 Mortality: Reduce deaths to 25 or fewer per 1,000 live births.</li>
        </ul>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 8: Target 3.3
  t3_3(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3" style="left:44px;top:6px">
        <div class="f-display" style="font-size:44px;color:#c63e3a;line-height:.9">Target 3.3</div>
        <div class="f-pixel" style="font-size:34px;color:#63371e;line-height:1.05">Ending Epidemics and Combating<br>Infectious Diseases</div>
      </div>

      <div class="abs z2 pe-none" style="left:608px;top:64px">${SVG.redVirus}</div>
      <div class="abs z2 pe-none" style="right:16px;top:16px">${SVG.virusShieldBlack}</div>

      <div class="abs z3" style="left:122px;top:210px;width:214px;height:170px;background:#fffdf6;border:3px solid #4a3525;border-radius:14px;display:grid;place-items:center;text-align:center;padding:18px;font-weight:800;font-size:21px;color:#c95d3a">
        <span class="abs" style="top:-20px;left:50%;transform:translateX(-50%);width:42px;height:42px;border-radius:50%;background:#e5a97c;border:3px solid #4a3525;color:#4a3525;display:grid;place-items:center;font-weight:900">?</span>
        WHAT DOES<br>SDG 3.3 FOCUS<br>ON?
      </div>

      <div class="abs z3 f-round" style="left:374px;top:186px;width:326px;height:90px;background:#cca588;border-radius:14px;display:grid;place-items:center;text-align:center;padding:12px;font-size:19px;font-weight:700">Preventing HIV infections and improving treatment.</div>
      <div class="abs z3 f-round" style="left:374px;top:304px;width:326px;height:90px;background:#e2c5be;border-radius:14px;display:grid;place-items:center;text-align:center;padding:12px;font-size:19px;font-weight:700">Reducing TB infections and deaths.</div>
      <div class="abs z4 pe-none" style="left:434px;top:384px">${SVG.nurseVaccinate}</div>

      <div class="abs z3 f-round" style="left:734px;top:124px;width:326px;height:96px;background:#f9ba8f;border-radius:14px;display:grid;place-items:center;text-align:center;padding:12px;font-size:19px;font-weight:700">Preventing malaria through mosquito control and treatment.</div>
      <div class="abs z3 f-round" style="left:734px;top:244px;width:326px;height:96px;background:#e7dfe8;border-radius:14px;display:grid;place-items:center;text-align:center;padding:12px;font-size:19px;font-weight:700">Reducing infections caused by hepatitis viruses.</div>
      <div class="abs z3 f-round" style="left:734px;top:364px;width:326px;height:96px;background:#f9ba8f;border-radius:14px;display:grid;place-items:center;text-align:center;padding:12px;font-size:19px;font-weight:700">Fighting diseases caused by contaminated water.</div>

      <div class="abs z2" style="left:192px;top:486px;width:896px;height:212px;background:#c4a287;border-radius:30px"></div>
      <div class="abs z3 pe-none" style="left:112px;top:492px">${SVG.sadCapsule}</div>

      <div class="abs z3" style="left:212px;top:514px;width:168px;height:152px;background:#fffdf6;border:3px solid #4a3525;border-radius:14px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:21px;color:#c95d3a">
        <span class="abs" style="top:-20px;left:50%;transform:translateX(-50%);width:42px;height:42px;border-radius:50%;background:#e5a97c;border:3px solid #4a3525;color:#4a3525;display:grid;place-items:center;font-weight:900">?</span>
        WHAT<br>CAN<br>WE DO?
      </div>

      <div class="abs z3 f-round" style="left:418px;top:510px;width:188px;height:160px;background:#fff;border-radius:26px;box-shadow:0 0 0 8px rgba(255,255,255,.4);display:grid;place-items:center;text-align:center;padding:14px;font-size:22px;font-weight:700;color:#c85b37">Organising HIV/AIDS awareness campaigns.</div>
      <div class="abs z3 f-round" style="left:636px;top:510px;width:188px;height:160px;background:#fff;border-radius:26px;box-shadow:0 0 0 8px rgba(255,255,255,.4);display:grid;place-items:center;text-align:center;padding:14px;font-size:22px;font-weight:700;color:#c85b37">Promoting vaccination programmes.</div>
      <div class="abs z3 f-round" style="left:854px;top:510px;width:188px;height:160px;background:#fff;border-radius:26px;box-shadow:0 0 0 8px rgba(255,255,255,.4);display:grid;place-items:center;text-align:center;padding:14px;font-size:21px;font-weight:700;color:#c85b37">Educating communities about dengue prevention.</div>

      ${woodNav()}
    `;
  },

  // PAGE 9: Target 3.4
  t3_4(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <h2 class="abs z3 f-round" style="left:160px;right:160px;top:8px;margin:0;text-align:center;font-size:32px;line-height:1.12;color:#63371e">
        Target 3.4: Reduce Mortality from Non-Communicable<br>Diseases and Promote Mental Health
      </h2>

      <div class="abs z3 f-body" style="left:174px;top:84px;width:274px;height:262px;background:#f6dfec;border:3px solid #222;padding:26px 20px;text-align:center;font-size:18px;font-weight:700;line-height:1.32">
        <div class="abs" style="top:-14px;left:50%;transform:translateX(-50%);width:26px;height:28px;background:#f5e6a8;border:3px solid #222"></div>
        <b style="display:block;font-size:20px;margin-bottom:8px">WHAT IS TARGET 3.4?</b>
        This target aims to reduce deaths from diseases like cancer, diabetes and heart disease. It also promotes mental health awareness and access to proper treatment.
      </div>
      <div class="abs z4 pe-none" style="left:110px;top:116px">${SVG.stethoLine}</div>

      <div class="abs z3" style="left:484px;top:118px;width:712px;height:244px;background:#e6f4f7;border:3.5px solid #4d8a96;border-radius:28px;padding:34px 20px 16px">
        <div class="abs f-round" style="left:28px;top:-22px;background:#b4da96;border-radius:999px;padding:8px 28px;font-size:24px;font-weight:700">WHY IT MATTERS?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;height:100%;text-align:center;align-items:center">
          <div style="padding:0 12px">
            ${SVG.redHeartPulse}
            <div style="font-weight:800;font-size:19px">SAVES LIVES</div>
            <div style="font-size:16px;font-weight:600">Prevent premature deaths from chronic diseases</div>
          </div>
          <div style="border-left:3px solid #222;border-right:3px solid #222;padding:0 12px">
            ${SVG.pinkBrain}
            <div style="font-weight:800;font-size:19px">IMPROVE MENTAL HEALTH</div>
            <div style="font-size:16px;font-weight:600">Support emotional and psychological well-being.</div>
          </div>
          <div style="padding:0 12px">
            ${SVG.cheeringKids}
            <div style="font-weight:800;font-size:19px">BETTER QUALITY OF LIFE</div>
            <div style="font-size:16px;font-weight:600">Encourage healthier individuals and communities.</div>
          </div>
        </div>
      </div>

      <div class="abs z3" style="left:126px;top:418px;width:544px;height:262px;background:#fff6f9;border:3px solid #e75c82;border-radius:20px;padding:28px 20px 14px">
        <div class="abs f-round" style="right:16px;top:-24px;background:#f42e4a;color:#fff;border-radius:999px;padding:8px 28px;font-size:20px;font-weight:700;text-align:center;line-height:1.1">MAIN HEALTH<br>CONCERN</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:18px;font-weight:700;line-height:1.65">
          <div>
            <b style="display:block;border-bottom:3px solid #222;padding-bottom:4px;margin-bottom:6px;text-align:center">Non-Communicable<br>Diseases (NCDs)</b>
            <div>♥ Heart Disease</div>
            <div>☑ Cancer</div>
            <div>☑ Diabetes</div>
            <div>☑ Chronic Respiratory Diseases</div>
          </div>
          <div style="border-left:3px solid #222;padding-left:14px">
            <b style="display:block;border-bottom:3px solid #222;padding-bottom:4px;margin-bottom:14px;text-align:center">Mental Health</b>
            <div>☑ Depression</div>
            <div>☑ Anxiety</div>
            <div>☑ Stress</div>
            <div>☑ Emotional Well-being</div>
          </div>
        </div>
      </div>

      <div class="abs z3" style="left:702px;top:418px;width:450px;height:242px;background:#fff6f9;border:3px solid #e75c82;border-radius:20px;padding:42px 26px 16px">
        <div class="abs f-round" style="left:16px;top:-24px;background:#f42e4a;color:#fff;border-radius:999px;padding:8px 28px;font-size:20px;font-weight:700;text-align:center;line-height:1.1">HOW CAN WE<br>ACHIEVE THIS?</div>
        <div style="font-size:21px;font-weight:700;line-height:1.75">
          <div>☑ Healthy Lifestyle</div>
          <div>☑ Avoid Risk Factors</div>
          <div>☑ Early Detection &amp; Treatment.</div>
          <div>☑ Mental Health Awareness</div>
        </div>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 10: Target 3.5
  t3_5(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3" style="left:44px;top:6px">
        <div class="f-display" style="font-size:42px;color:#c63e3a;line-height:.9">Target 3.5</div>
        <div class="f-pixel" style="font-size:32px;color:#63371e;line-height:1.05">Prevention and Treatment of<br>Substance Abuse</div>
      </div>

      <div class="abs z3 f-body" style="left:38px;top:124px;width:440px;height:300px;background:#c4c4a6;border-radius:42px 58px 46px 54px;box-shadow:10px 10px 0 #7b4e4c;padding:24px 24px;font-size:19px;font-weight:700;line-height:1.42">
        <ul style="margin:0;padding-left:20px">
          <li style="margin-bottom:10px">Target 3.5 focuses on preventing drug abuse and reducing harmful alcohol consumption.</li>
          <li>It means educating people about the dangers of drugs and alcohol, helping people who have addiction problems, and providing treatment to help them recover.</li>
        </ul>
      </div>
      <div class="abs z4 pe-none" style="left:398px;top:372px">${SVG.counselingPair}</div>

      <div class="abs z4 pe-none" style="left:584px;top:126px">${SVG.pillsPile}</div>
      <div class="abs z3" style="left:806px;top:14px;width:178px;height:142px;background:#fffdf6;border:3px solid #4a3525;border-radius:14px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:21px;color:#c95d3a">
        <span class="abs" style="top:-18px;left:50%;transform:translateX(-50%);width:40px;height:40px;border-radius:50%;background:#e5a97c;border:3px solid #4a3525;color:#4a3525;display:grid;place-items:center;font-weight:900">?</span>
        WHY<br>IT<br>MATTERS?
      </div>

      <div class="abs z3 f-round" style="left:574px;top:164px;width:324px;height:76px;background:#cca588;border-radius:14px;display:grid;place-items:center;font-size:19px;font-weight:700">Prevent Drug Abuse</div>
      <div class="abs z3 f-round" style="left:918px;top:164px;width:324px;height:76px;background:#f9ba8f;border-radius:14px;display:grid;place-items:center;text-align:center;font-size:19px;font-weight:700">Provide Treatment for<br>Addiction</div>
      <div class="abs z3 f-round" style="left:574px;top:256px;width:324px;height:76px;background:#e2c5be;border-radius:14px;display:grid;place-items:center;text-align:center;font-size:19px;font-weight:700">Reduce Harmful Alcohol<br>Consumption</div>
      <div class="abs z3 f-round" style="left:918px;top:256px;width:324px;height:76px;background:#e7dfe8;border-radius:14px;display:grid;place-items:center;font-size:19px;font-weight:700">Increase Public Awareness</div>
      <div class="abs z3 f-round" style="left:730px;top:350px;width:324px;height:76px;background:#f9ba8f;border-radius:14px;display:grid;place-items:center;text-align:center;font-size:19px;font-weight:700">Strengthen<br>Community Support</div>

      <div class="abs z4 pe-none" style="left:1084px;top:356px">${SVG.helpingHands}</div>

      <div class="abs z2" style="left:192px;top:486px;width:896px;height:212px;background:#c4a287;border-radius:30px"></div>
      <div class="abs z3 pe-none" style="left:112px;top:492px">${SVG.sadCapsule}</div>

      <div class="abs z3" style="left:212px;top:514px;width:168px;height:152px;background:#fffdf6;border:3px solid #4a3525;border-radius:14px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:21px;color:#c95d3a">
        <span class="abs" style="top:-20px;left:50%;transform:translateX(-50%);width:42px;height:42px;border-radius:50%;background:#e5a97c;border:3px solid #4a3525;color:#4a3525;display:grid;place-items:center;font-weight:900">?</span>
        WHAT<br>CAN<br>WE DO?
      </div>

      <div class="abs z3 f-round" style="left:418px;top:510px;width:188px;height:160px;background:#fff;border-radius:26px;box-shadow:0 0 0 8px rgba(255,255,255,.4);display:grid;place-items:center;text-align:center;padding:14px;font-size:22px;font-weight:700;color:#c85b37">Anti-drug campaigns.</div>
      <div class="abs z3 f-round" style="left:636px;top:510px;width:188px;height:160px;background:#fff;border-radius:26px;box-shadow:0 0 0 8px rgba(255,255,255,.4);display:grid;place-items:center;text-align:center;padding:14px;font-size:22px;font-weight:700;color:#c85b37">Community health talks.</div>
      <div class="abs z3 f-round" style="left:854px;top:510px;width:188px;height:160px;background:#fff;border-radius:26px;box-shadow:0 0 0 8px rgba(255,255,255,.4);display:grid;place-items:center;text-align:center;padding:14px;font-size:21px;font-weight:700;color:#c85b37">Drug awareness programmes in schools.</div>
      <div class="abs z4 pe-none" style="left:1010px;top:554px">${SVG.cryingLiver}</div>

      ${woodNav()}
    `;
  },

  // PAGE 11: Target 3.6
  t3_6(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z1 pe-none" style="inset:0">${SVG.roadBackdrop}</div>
      <h2 class="abs z3 f-body" style="left:0;right:0;top:16px;margin:0;text-align:center;font-size:38px;font-weight:700;color:#605626">
        REDUCE ROAD INJURIES AND DEATHS
      </h2>

      <div class="abs z3" style="left:20px;top:146px;width:392px;height:212px;background:rgba(218,239,221,.95);border-radius:20px;padding:16px 20px">
        <div style="display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800;color:#133b4a"><span style="width:42px;height:42px;border-radius:50%;background:#133b4a;color:#fff;display:grid;place-items:center">01</span>WHAT IS SDG 3.6?</div>
        <div style="display:flex;align-items:center;gap:16px;margin-top:16px">
          ${SVG.roadDart}
          <div style="font-size:19px;font-weight:700;line-height:1.25">Aims to reduce road traffic deaths and injuries by promoting safer roads and responsible driving.</div>
        </div>
      </div>

      <div class="abs z3" style="left:434px;top:146px;width:392px;height:212px;background:rgba(218,239,221,.95);border-radius:20px;padding:16px 20px">
        <div style="display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800;color:#133b4a"><span style="width:42px;height:42px;border-radius:50%;background:#133b4a;color:#fff;display:grid;place-items:center">02</span>WHY IT MATTERS?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;margin-top:24px;font-weight:700;font-size:17px">
          <div style="border-right:1.5px solid #9ab49e;padding:4px">${SVG.roadHeart}<div>Save Lives</div></div>
          <div style="border-right:1.5px solid #9ab49e;padding:4px">${SVG.roadPeople}<div>Protect Communities</div></div>
          <div style="padding:4px">${SVG.roadCoins}<div>Reduce Costs</div></div>
        </div>
      </div>

      <div class="abs z3" style="left:842px;top:140px;width:418px;height:230px;background:rgba(218,239,221,.95);border-radius:20px;padding:14px 18px">
        <div style="display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800;color:#133b4a"><span style="width:42px;height:42px;border-radius:50%;background:#133b4a;color:#fff;display:grid;place-items:center">03</span>MAIN CAUSES</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center;margin-top:10px;font-size:14px;font-weight:700">
          <div>${SVG.roadCarSpeed}<div>Speeding</div></div>
          <div>${SVG.roadNoPhone}<div>Phone Distraction</div></div>
          <div>${SVG.roadHelmet}<div>No Helmets</div></div>
          <div>${SVG.roadDrunk}<div>Drunk Driving</div></div>
          <div>${SVG.roadCrack}<div>Poor Road Conditions</div></div>
          <div>${SVG.roadBreakdown}<div>Vehicle Failure</div></div>
        </div>
      </div>

      <div class="abs z3" style="left:118px;top:418px;width:410px;height:186px;background:rgba(218,239,221,.95);border-radius:20px;padding:14px 16px">
        <div style="display:flex;align-items:center;gap:10px;font-size:20px;font-weight:800;color:#133b4a"><span style="width:36px;height:36px;border-radius:50%;background:#133b4a;color:#fff;display:grid;place-items:center">04</span>WHAT CAN YOU DO?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;text-align:center;margin-top:14px;font-size:13px;font-weight:700;line-height:1.2">
          <div>${SVG.roadHelmet}<div>Wear helmets &amp; seat belts</div></div>
          <div>${SVG.roadNoPhone}<div>Avoid mobile phones while driving</div></div>
          <div>${SVG.roadSpeed60}<div>Obey traffic rules &amp; speed limits</div></div>
          <div>${SVG.roadPeople}<div>Educate others</div></div>
        </div>
      </div>

      <div class="abs z3" style="left:572px;top:412px;width:688px;height:208px;background:rgba(218,239,221,.95);border-radius:20px;padding:16px 20px">
        <div style="display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800;color:#133b4a"><span style="width:40px;height:40px;border-radius:50%;background:#133b4a;color:#fff;display:grid;place-items:center">05</span>HOW CAN WE REDUCE ROAD ACCIDENTS?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;text-align:center;margin-top:18px;font-size:16px;font-weight:700">
          <div style="border-right:1.5px solid #9ab49e;padding:4px">${SVG.roadLawShield}<div>Enforce Traffic Laws</div></div>
          <div style="border-right:1.5px solid #9ab49e;padding:4px">${SVG.roadHighway}<div>Improve Infrastructure</div></div>
          <div style="border-right:1.5px solid #9ab49e;padding:4px">${SVG.roadMegaphone}<div>Road Safety Education</div></div>
          <div style="padding:4px">${SVG.ambulanceSide.replace('width="240" height="178"', 'width="76" height="58"')}<div>Emergency Response</div></div>
        </div>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 12: Target 3.7
  t3_7(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z2 pe-none" style="inset:0">${SVG.dashedArrowsP12}</div>
      <div class="abs z2 pe-none" style="left:52px;top:52px">${SVG.blueFootprints}</div>
      <div class="abs z2 pe-none" style="left:498px;top:164px">${SVG.pregnantCenter}</div>
      <div class="abs z4 pe-none" style="left:1148px;top:454px">${SVG.sittingBaby}</div>

      <h2 class="abs z3 f-display" style="left:140px;right:140px;top:4px;margin:0;text-align:center;font-size:29px;line-height:1.1;color:#7a3e1d">
        UNIVERSAL ACCESS TO SEXUAL AND REPRODUCTIVE CARE,<br>FAMILY PLANNING AND EDUCATION
      </h2>

      <div class="abs z3" style="left:52px;top:114px;width:374px;height:218px;background:#fff;border:3px solid #f778a8;border-radius:16px;padding:30px 20px;text-align:center;font-weight:700;font-size:17px;line-height:1.35">
        <div class="abs f-display" style="left:94px;top:-22px;background:#ff4b91;color:#fff;padding:7px 26px;font-size:20px;border-radius:4px">WHAT IS TARGET 3.7?</div>
        SDG 3.7 aims to ensure everyone receives proper reproductive health education, healthcare services and access to family planning so they can make safe and informed decisions about their health and future.
      </div>

      <div class="abs z3" style="left:764px;top:76px;width:490px;height:260px;background:#daf2ee;border:3px solid #f778a8;border-radius:20px;padding:30px 14px 12px">
        <div class="abs f-display" style="left:24px;top:-22px;background:#ff4b91;color:#fff;padding:7px 26px;font-size:20px;border-radius:4px">WHY IT MATTERS?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;height:100%;font-size:14px;font-weight:700">
          <div style="border-right:2px solid #222;padding:0 8px">${SVG.shieldPlusPink}<div style="font-size:16px;font-weight:800;margin:4px 0">Protect Health</div>Prevent reproductive health problems.</div>
          <div style="border-right:2px solid #222;padding:0 8px">${SVG.familyHouse}<div style="font-size:16px;font-weight:800;margin:4px 0">Support Family Planning</div>Help individuals make informed decisions.</div>
          <div style="padding:0 8px">${SVG.pinkMegaphone}<div style="font-size:16px;font-weight:800;margin:4px 0">Increase Awareness</div>Provide proper reproductive knowledge.</div>
        </div>
      </div>

      <div class="abs z3" style="left:12px;top:396px;width:540px;height:282px;background:#dcebf7;border:2.5px solid #222;border-radius:16px;padding:24px 14px 10px">
        <div class="abs f-display" style="left:14px;top:-20px;background:#ff4b91;color:#fff;padding:6px 24px;font-size:20px;border-radius:4px">KEY FOCUS AREAS</div>
        <div style="display:grid;grid-template-columns:185px 1fr;height:100%;font-weight:700;font-size:15px">
          <div style="border-bottom:2px solid #222;display:grid;place-items:center;text-align:center;padding:4px"><b>Sexual and Reproductive Healthcare</b></div>
          <div style="border-bottom:2px solid #222;border-left:2px solid #222;padding:6px 12px;line-height:1.3">• Maternal Healthcare<br>• STI Prevention and Treatment<br>• Reproductive Health Services</div>
          <div style="border-bottom:2px solid #222;display:grid;place-items:center;text-align:center;padding:4px"><b>Family Planning</b></div>
          <div style="border-bottom:2px solid #222;border-left:2px solid #222;padding:6px 12px;line-height:1.3">• Access to Contraception<br>• Pregnancy Planning<br>• Family Planning Counselling</div>
          <div style="display:grid;place-items:center;text-align:center;padding:4px"><b>Information and Education</b></div>
          <div style="border-left:2px solid #222;padding:6px 12px;line-height:1.3">• Reproductive Health Awareness<br>• Sexual Health Education<br>• Adolescent Health Education</div>
        </div>
      </div>

      <div class="abs z3" style="left:820px;top:440px;width:438px;height:212px;background:#dcebf7;border:3px solid #f778a8;border-radius:20px;padding:34px 24px;font-size:22px;font-weight:800;line-height:1.65">
        <div class="abs f-round" style="left:54px;top:-22px;background:#ff4b91;color:#fff;padding:6px 26px;font-size:21px;border-radius:4px">How Can We Achieve This?</div>
        <div>✓ Accessible Healthcare</div>
        <div>✓ Health Education</div>
        <div>✓ Family Planning Support</div>
        <div>✓ Prevent Health Risks</div>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 13: Target 3.8 (Malaysia + 5 Staggered Wave Circles)
  t3_8(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none z1" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none z1" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>

      <h2 class="abs z3 f-display" style="left:160px;right:160px;top:-6px;margin:0;text-align:center;font-size:44px;line-height:1.05;color:#b71c22">
        ACHIEVE UNIVERSAL HEALTH<br>COVERAGE
      </h2>

      <div class="abs z3 f-body" style="left:42px;top:116px;width:574px;height:176px;background:#fbe7df;padding:34px 26px;font-size:21px;font-weight:700;line-height:1.35">
        <div class="abs f-round" style="left:44px;top:-22px;width:276px;background:#e99ca8;padding:6px 18px;text-align:center;font-size:26px;font-weight:700;border-radius:4px">Target 3.8</div>
        Ensure everyone can access affordable, quality healthcare services and receive medical treatment without facing financial difficulties.
      </div>

      <div class="abs z3 f-body" style="left:636px;top:76px;width:618px;height:216px;background:#e4ede2;padding:38px 26px 14px;font-size:20px;font-weight:700">
        <div class="abs f-round" style="left:0;right:0;top:-24px;background:#e99ca8;padding:6px 18px;text-align:center;font-size:24px;font-weight:700">
          Examples of Universal Healthcare in Malaysia
        </div>
        <ul style="margin:4px 0 0;padding-left:22px;line-height:1.45">
          <li>Government Hospitals</li>
          <li>Klinik Kesihatan</li>
          <li>National Immunisation Programme</li>
          <li>Government Pharmacies</li>
          <li>MySejahtera</li>
        </ul>
      </div>
      <div class="abs z4 pe-none" style="right:4px;top:148px">${SVG.malaysiaHospital}</div>

      <div class="abs z3" style="left:44px;top:330px;width:1192px;height:348px;background:#d5e5ef;border-radius:48px">
        <div class="abs f-round" style="left:294px;top:-22px;width:254px;background:#e99ca8;padding:6px 18px;text-align:center;font-size:25px;font-weight:700">Main focus</div>

        <div class="uhc-circle" style="left:44px;top:24px">
          <div class="uhc-ring">${SVG.uhcDoctorPatient}</div>
          <div style="font-size:19px;font-weight:800;line-height:1.2">Universal Healthcare<br>Access</div>
        </div>

        <div class="uhc-circle" style="left:278px;top:116px">
          <div class="uhc-ring">${SVG.uhcFinanceCard}</div>
          <div style="font-size:19px;font-weight:800;line-height:1.2">Financial Risk<br>Protection</div>
        </div>

        <div class="uhc-circle" style="left:508px;top:22px">
          <div class="uhc-ring">${SVG.uhcMedsSeal}</div>
          <div style="font-size:19px;font-weight:800;line-height:1.2">Affordable<br>Medicines</div>
        </div>

        <div class="uhc-circle" style="left:736px;top:116px">
          <div class="uhc-ring">${SVG.uhcSyringe}</div>
          <div style="font-size:19px;font-weight:800;line-height:1.2">Access to<br>Vaccines</div>
        </div>

        <div class="uhc-circle" style="left:966px;top:22px">
          <div class="uhc-ring">${SVG.uhcBedDoctors}</div>
          <div style="font-size:19px;font-weight:800;line-height:1.2">Quality Healthcare<br>Services</div>
        </div>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 14: Target 3.9
  t3_9(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none z1" style="inset:0">${SVG.p2MeadowBg}</div>
      <div class="abs pe-none z2" style="left:36px;top:410px;opacity:.62">${SVG.clinicBuilding}</div>
      <div class="abs pe-none z2" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none z2" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>

      <h2 class="abs z3 f-display" style="left:160px;right:160px;top:8px;margin:0;text-align:center;font-size:38px;line-height:1.05;color:#2b7a8c">
        REDUCE ILLNESSES AND DEATHS FROM<br>HAZARDOUS CHEMICALS AND POLLUTION
      </h2>

      <div class="abs z3 f-body" style="left:102px;top:138px;width:416px;height:228px;background:#b9c6ce;box-shadow:24px 20px 0 #8c9da7;padding:34px 24px;font-size:20px;font-weight:700;line-height:1.35">
        <div class="abs f-round" style="left:-14px;top:-30px;background:#f3b58e;border-radius:999px;padding:10px 30px;font-size:24px;font-weight:700">TARGET 3.9</div>
        Reduce illnesses and deaths by preventing harmful chemicals and pollution in the air, water and soil. This helps people live in a cleaner, safer and healthier environment.
      </div>

      <div class="abs z3 graph-paper f-body" style="left:164px;top:474px;width:414px;height:166px;padding:34px 24px;font-size:19px;font-weight:700;line-height:1.55">
        <div class="abs f-round" style="left:-68px;top:-30px;background:#f3b58e;border-radius:999px;padding:10px 28px;font-size:23px;font-weight:700">HEALTH CONCERN</div>
        <div><b>Respiratory Diseases</b> – Asthma</div>
        <div><b>Water-Related Diseases</b> – Diarrhoea</div>
        <div><b>Chemical Poisoning</b> – Skin irritation</div>
      </div>

      <div class="hang-board z3" style="position:absolute;left:844px;top:102px;width:278px;padding:24px 18px">
        <span class="str-l"></span><span class="str-r"></span>
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:24px;font-weight:700;color:#222">KEY FOCUS AREAS</div>
      </div>

      <div class="abs z3" style="left:650px;top:240px;width:296px;height:194px;background:#f9ede5;border:2.5px solid #444;border-radius:26px;display:grid;place-items:center">
        ${SVG.airPollute}
        <div class="abs f-round" style="left:-26px;bottom:-22px;background:#f3b58e;border-radius:999px;padding:10px 26px;font-size:21px;font-weight:700">AIR POLLUTION</div>
      </div>

      <div class="abs z3" style="left:968px;top:234px;width:294px;height:194px;background:#dff0f7;border:2.5px solid #444;border-radius:26px;display:grid;place-items:center">
        ${SVG.waterPollute}
        <div class="abs f-round" style="right:-12px;bottom:-22px;background:#f3b58e;border-radius:999px;padding:10px 24px;font-size:21px;font-weight:700">WATER POLLUTION</div>
      </div>

      <div class="abs z3" style="left:750px;top:472px;width:320px;height:196px;background:#f2ebe4;border:2.5px solid #444;border-radius:26px;display:grid;place-items:center">
        ${SVG.soilPollute}
        <div class="abs f-round" style="left:-14px;bottom:-18px;background:#f3b58e;border-radius:999px;padding:8px 26px;font-size:21px;font-weight:700">SOIL POLLUTION</div>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 15: Target 3.a
  t3_a(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z1 pe-none" style="inset:0">${SVG.tobaccoBg}</div>

      <div class="hang-board z3" style="width:552px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:26px;font-weight:700;line-height:1.12;color:#4a2813">
          STRENGTHEN THE IMPLEMENTATION OF THE WHO FRAMEWORK CONVENTION ON TOBACCO CONTROL IN ALL COUNTRIES, AS APPROPRIATE
        </div>
      </div>

      <div class="abs z3 f-body" style="left:394px;top:194px;width:528px;height:190px;background:#e2dfec;border:4px solid #968ec2;border-radius:36px;padding:26px 24px;display:flex;align-items:center;gap:14px;font-size:19px;font-weight:700;line-height:1.3">
        <div class="abs f-round" style="left:82px;top:-24px;background:#9d7b64;color:#fff;border-radius:999px;padding:6px 32px;font-size:24px;font-weight:700">What is Target 3.a?</div>
        <div>Strengthening rules and actions to control tobacco use and protect people's health. Countries should enforce laws and regulations to reduce smoking and protect people from the harmful effects of tobacco.</div>
        ${SVG.noTobaccoCollage}
      </div>

      <div class="abs z3 f-round" style="left:466px;top:426px;width:348px;background:#9d7b64;color:#fff;border-radius:999px;padding:8px 26px;text-align:center;font-size:24px;font-weight:700">What to do?</div>

      <div class="abs z4 pe-none" style="left:118px;top:464px">${SVG.fistCrushCig}</div>
      <div class="abs z4 pe-none" style="left:1092px;top:384px">${SVG.noSmokeGlobe}</div>

      <div class="abs z3 f-round" style="left:198px;top:486px;width:422px;height:54px;background:#cde5ef;display:grid;place-items:center;text-align:center;font-size:17px;font-weight:700">1. RAISE AWARENESS ABOUT THE DANGERS OF SMOKING</div>
      <div class="abs z3 f-round" style="left:198px;top:552px;width:422px;height:54px;background:#b9eb88;display:grid;place-items:center;text-align:center;font-size:17px;font-weight:700">2. ENFORCE NO-SMOKING RULES IN PUBLIC PLACES.</div>
      <div class="abs z3 f-round" style="left:668px;top:486px;width:440px;height:54px;background:#cde5ef;display:grid;place-items:center;text-align:center;font-size:17px;font-weight:700">3. PROTECT PEOPLE FROM SECOND-HAND SMOKE</div>
      <div class="abs z3 f-round" style="left:668px;top:552px;width:440px;height:54px;background:#d1a98a;display:grid;place-items:center;text-align:center;font-size:17px;font-weight:700">4. ENCOURAGE PEOPLE TO QUIT SMOKING.</div>

      ${woodNav()}
    `;
  },

  // PAGE 16: Target 3.b Overview
  t3_b(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3 pe-none" style="left:18px;top:0">${SVG.vialSyringe}</div>

      <div class="hang-board z3" style="width:552px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:26px;font-weight:700;line-height:1.12;color:#4a2813">
          SUPPORT RESEARCH, DEVELOPMENT AND UNIVERSAL ACCESS TO AFFORDABLE VACCINES AND MEDICINES
        </div>
      </div>

      <p class="abs z3 f-body" style="left:310px;right:310px;top:178px;text-align:center;font-size:22px;font-weight:700;line-height:1.3">
        Support medical research, improve access to vaccines and provide affordable essential medicines.
      </p>

      <button class="abs z3" onclick="go('t3_b1')" style="left:14px;top:278px;width:392px;height:294px;background:#fce7e3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
        ${SVG.researcherDoc}
        <span class="f-round" style="font-size:24px;font-weight:700;color:#2b2927">Support Medical Research</span>
      </button>

      <button class="abs z3" onclick="go('t3_b2')" style="left:444px;top:278px;width:392px;height:294px;background:#e0f0de;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
        ${SVG.blueShieldPlus}
        <span class="f-round" style="font-size:24px;font-weight:700;color:#2b2927">Access to Vaccines</span>
      </button>

      <button class="abs z3" onclick="go('t3_b3')" style="left:874px;top:278px;width:392px;height:294px;background:#dee7fa;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">
        ${SVG.medBottlesPack}
        <span class="f-round" style="font-size:24px;font-weight:700;color:#2b2927">Affordable Medicines</span>
      </button>

      ${woodNav()}
    `;
  },

  // PAGE 17: Support Medical Research
  t3_b1(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3" style="left:294px;top:4px">
        <svg viewBox="0 0 692 98" width="692" height="98" aria-hidden="true">
          <polygon points="8,14 684,14 644,50 684,86 8,86 48,50" fill="#e5784f" stroke="#a6431e" stroke-width="3"/>
          <rect x="116" y="4" width="460" height="82" rx="4" fill="#fff3cc" stroke="#a6431e" stroke-width="3"/>
          <text x="346" y="40" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="32" fill="#63371e">Support Medical</text>
          <text x="346" y="74" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="32" fill="#63371e">Research</text>
        </svg>
      </div>

      <div class="abs z3 pe-none" style="left:94px;top:184px">${SVG.docsMagnifier}</div>
      <div class="abs z3 pe-none" style="left:988px;top:52px">${SVG.phoneDoctor}</div>

      <div class="abs z3 f-body" style="left:384px;top:186px;width:512px;height:186px;background:#c9a483;padding:24px 28px 24px 58px;color:#fff;font-size:23px;font-weight:700;line-height:1.3;display:flex;align-items:center">
        <div class="abs" style="left:18px;top:18px;display:flex;flex-direction:column;gap:16px">
          <span style="width:14px;height:14px;border-radius:50%;background:#fff"></span>
          <span style="width:14px;height:14px;border-radius:50%;background:#fff"></span>
          <span style="width:14px;height:14px;border-radius:50%;background:#fff"></span>
          <span style="width:14px;height:14px;border-radius:50%;background:#fff"></span>
          <span style="width:14px;height:14px;border-radius:50%;background:#fff"></span>
        </div>
        Medical research is the study of diseases, treatments and medicines to improve human health.
      </div>

      <div class="abs z3 f-body" style="left:66px;top:436px;width:392px;height:192px;background:#fcf7ba;border-radius:18px;padding:42px 24px 18px;font-size:19px;font-weight:700;line-height:1.3">
        <div class="abs" style="left:-14px;top:-42px">${SVG.menuLightbulb}</div>
        <div class="abs f-round" style="left:60px;top:-22px;font-size:24px;font-weight:700">Why is it important?</div>
        Medical research helps develop new treatments, create vaccines, and improve medicines to prevent diseases and save lives.
      </div>

      <div class="abs z3 pe-none" style="left:804px;top:388px">${SVG.pharmacistCabinet}</div>
      ${woodNav({ nextAct: "go('t3_b2')" })}
    `;
  },

  // PAGE 18: Access to Vaccines
  t3_b2(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3" style="left:294px;top:6px">
        <svg viewBox="0 0 692 94" width="692" height="94" aria-hidden="true">
          <polygon points="8,14 684,14 644,48 684,82 8,82 48,48" fill="#e5784f" stroke="#a6431e" stroke-width="3"/>
          <rect x="116" y="4" width="460" height="76" rx="4" fill="#fff3cc" stroke="#a6431e" stroke-width="3"/>
          <text x="346" y="54" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#63371e">Access to Vaccines</text>
        </svg>
      </div>

      <div class="abs z3 f-round" style="left:240px;right:240px;top:156px;text-align:center">
        <div style="font-size:28px;font-weight:700;color:#4a4e52">Vaccines for Everyone!</div>
        <div class="f-body" style="font-size:23px;font-weight:700;color:#63371e;margin-top:12px;line-height:1.3">
          Everyone deserves access to safe and effective<br>vaccines to protect themselves from diseases.
        </div>
      </div>

      <div class="abs z3" style="left:174px;top:358px;width:790px;height:228px;background:#efe0c8;padding:42px 18px 18px;display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center">
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:20px;font-weight:700">
          ${SVG.virusBanShield}
          <div>to prevent diseases</div>
        </div>
        <div style="border-left:3px solid #222;border-right:3px solid #222;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:20px;font-weight:700">
          ${SVG.communityHouse}
          <div>protect communities</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:20px;font-weight:700">
          ${SVG.affordableBadge}
          <div>affordable vaccines</div>
        </div>
      </div>

      <div class="abs z4 f-round" style="left:428px;top:314px;background:#fff;border:4px solid #181818;border-radius:999px;padding:8px 34px 8px 46px;font-size:24px;font-weight:700">
        Why is it important?
      </div>
      <div class="abs z5 pe-none" style="left:422px;top:292px">${SVG.blackPushpin}</div>
      <div class="abs z4 pe-none" style="left:978px;top:256px">${SVG.glovedSyringe}</div>

      ${woodNav({ nextAct: "go('t3_b3')" })}
    `;
  },

  // PAGE 19: Affordable Medicines
  t3_b3(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3 pe-none" style="left:12px;top:0">${SVG.docWaveLeft}</div>
      <div class="abs z3 pe-none" style="left:1022px;top:0">${SVG.docClipboardRight}</div>

      <div class="hang-board z3" style="width:392px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:34px;font-weight:700;line-height:1.1;color:#4a2813">Affordable<br>Medicines</div>
      </div>

      <p class="abs z3 f-body" style="left:310px;right:310px;top:176px;text-align:center;font-size:22px;font-weight:700">
        Everyone should have access to affordable medicines.
      </p>

      <div class="abs z3" style="left:128px;top:292px;width:320px;height:316px;background:#e0f0de;padding:24px 20px;text-align:center">
        <div style="width:128px;height:128px;background:#4c9f38;margin:0 auto 14px;padding:10px;color:#fff;display:flex;flex-direction:column;justify-content:space-between">
          <div style="display:flex;gap:6px;align-items:flex-start;text-align:left"><b class="f-display" style="font-size:32px;line-height:.85">3</b><span class="f-display" style="font-size:11px;line-height:1.1">GOOD HEALTH<br>AND WELL-BEING</span></div>
          ${SVG.sdg3Icon}
        </div>
        <div class="f-round" style="font-size:26px;font-weight:700;color:#476340">Improve Health</div>
        <div class="f-body" style="font-size:19px;font-weight:700;margin-top:6px">Medicines help you recover and stay healthy.</div>
      </div>

      <div class="abs z3" style="left:462px;top:292px;width:376px;height:316px;background:#e0f0de;padding:24px 20px;text-align:center">
        <div style="margin:12px auto 16px">${SVG.walletCash}</div>
        <div class="f-round" style="font-size:26px;font-weight:700;color:#476340">Reduce Financial Burden</div>
        <div class="f-body" style="font-size:19px;font-weight:700;margin-top:6px">Affordable medicines make healthcare accessible for everyone.</div>
      </div>

      <div class="abs z3" style="left:856px;top:292px;width:324px;height:316px;background:#e0f0de;padding:24px 20px;text-align:center">
        <div style="margin:14px auto 16px">${SVG.oliveFamilyHeart}</div>
        <div class="f-round" style="font-size:26px;font-weight:700;color:#476340">Healthy Community</div>
        <div class="f-body" style="font-size:19px;font-weight:700;margin-top:6px">More people can get treated, which helps the whole community.</div>
      </div>

      ${woodNav({ nextAct: "go('t3_c')" })}
    `;
  },

  // PAGE 20: Target 3.c
  t3_c(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="hang-board z3" style="width:600px;margin:0 auto;padding:16px 26px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:24px;font-weight:700;line-height:1.15;color:#4a2813">
          INCREASE HEALTH FINANCING AND SUPPORT HEALTH WORKFORCE IN DEVELOPING COUNTRIES
        </div>
      </div>
      <div class="abs z3 pe-none" style="left:1004px;top:24px">${SVG.globeStetho}</div>

      <div class="abs z3" style="left:78px;top:206px;width:534px;height:184px;background:#e2f2f8;border:2px solid #b5dce8;border-radius:26px;padding:32px 20px 14px;display:flex;gap:16px;align-items:center">
        <div class="abs f-round" style="left:62px;top:-22px;background:#269e47;color:#fff;border-radius:999px;padding:6px 32px;font-size:24px;font-weight:700">What is Target 3.c?</div>
        ${SVG.hospitalSimple}
        <div class="f-body" style="font-size:16px;font-weight:700;line-height:1.3;text-align:center">
          Provide more money for healthcare and support doctors, nurses and other health workers by hiring, training and helping them stay in their jobs, especially in developing countries.
        </div>
      </div>

      <div class="abs z3" style="left:626px;top:206px;width:576px;height:184px;background:#e2f2f8;border:2px solid #b5dce8;border-radius:26px;padding:38px 16px 12px">
        <div class="abs f-round" style="left:94px;top:-22px;background:#ff3b4e;color:#fff;border-radius:999px;padding:6px 34px;font-size:24px;font-weight:700">Why is it Important?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;text-align:center;font-size:15px;font-weight:700">
          <div style="border-right:2px solid #222;padding:4px">${SVG.staffGroup}<div>Staff Shortage</div></div>
          <div style="border-right:2px solid #222;padding:4px">${SVG.goldCoins}<div>Limited Funding</div></div>
          <div style="border-right:2px solid #222;padding:4px">${SVG.facilityIcon}<div>Poor Facilities</div></div>
          <div style="padding:4px">${SVG.mapPin}<div>Unequal Access</div></div>
        </div>
      </div>

      <div class="abs z3" style="left:60px;top:430px;width:574px;height:186px;background:#e2f2f8;border:2px solid #b5dce8;border-radius:26px;padding:34px 24px 14px;display:flex;gap:28px;align-items:center">
        <div class="abs f-round" style="right:42px;top:-20px;background:#0081c6;color:#fff;border-radius:999px;padding:6px 28px;font-size:22px;font-weight:700">A. Health Financing</div>
        ${SVG.coinsMoneyBag}
        <div class="f-body" style="font-size:22px;font-weight:700;line-height:1.55">
          <div>${SVG.greenCheck}More budgets</div>
          <div>${SVG.greenCheck}Better facilities</div>
          <div>${SVG.greenCheck}Affordable care</div>
        </div>
      </div>

      <div class="abs z3" style="left:648px;top:430px;width:582px;height:186px;background:#e2f2f8;border:2px solid #b5dce8;border-radius:26px;padding:34px 24px 14px;display:flex;gap:28px;align-items:center">
        <div class="abs f-round" style="right:42px;top:-20px;background:#4f2e91;color:#fff;border-radius:999px;padding:6px 28px;font-size:22px;font-weight:700">B. Health Workforces</div>
        ${SVG.doctorNursePair}
        <div class="f-body" style="font-size:22px;font-weight:700;line-height:1.55">
          <div>${SVG.greenCheck}Recruit more staff</div>
          <div>${SVG.greenCheck}Provide training</div>
          <div>${SVG.greenCheck}Help them stay</div>
        </div>
      </div>

      <div class="abs z4 f-round" style="left:436px;top:376px;width:408px;background:#1f7a38;color:#fff;border-radius:999px;padding:6px 24px;text-align:center;font-size:25px;font-weight:700">
        Two Main Focus Areas
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 21: Target 3.d Overview
  t3_d(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3 pe-none" style="left:0;top:0">${SVG.hospitalSiren}</div>

      <div class="hang-board z3" style="width:500px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:28px;font-weight:700;line-height:1.12;color:#4a2813">
          IMPROVE EARLY WARNING SYSTEMS FOR GLOBAL HEALTH RISKS
        </div>
      </div>

      <div class="abs z3 f-round" style="left:0;right:0;top:222px;text-align:center;font-size:24px;font-weight:700">Be ready. Stay safe!</div>

      <div class="abs z3 f-round" style="left:12px;top:298px;width:258px;height:244px;background:#fcdad0;border:2.5px solid #222;display:grid;place-items:center;text-align:center;padding:16px;font-size:22px;font-weight:700;color:#c94b2d">
        <div class="abs" style="left:-14px;top:14px;width:68px;height:18px;background:#ef8b4b;border:2px solid #222;transform:rotate(-38deg)"></div>
        <div class="abs" style="right:-12px;bottom:16px;width:68px;height:18px;background:#ef8b4b;border:2px solid #222;transform:rotate(-38deg)"></div>
        Health Emergency Preparedness
      </div>

      <div class="abs z2 f-body" style="left:270px;top:340px;width:688px;height:126px;background:#f5ebd9;display:grid;place-items:center;text-align:center;padding:20px 34px;font-size:22px;font-weight:700;line-height:1.3">
        Health emergency preparedness means being ready to prevent, prepare and respond to health threats.
      </div>

      <div class="abs z3 pe-none" style="left:910px;top:240px">${SVG.ambulanceSide}</div>

      <div class="abs z4" style="left:560px;top:492px">
        <div class="abs pe-none" style="left:12px;top:-24px">${SVG.birdsPair}</div>
        <button class="wood-plank" style="position:static;border-radius:8px;min-width:176px;height:86px;font-size:26px;line-height:1.05" onclick="go('t3_d2')">
          SEE<br>MORE
        </button>
      </div>

      ${woodNav({ nextAct: "go('t3_d2')" })}
    `;
  },

  // PAGE 22: Target 3.d What We Can Do?
  t3_d2(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs z3" style="left:418px;top:8px;width:444px;height:78px;background:#f7e5dc;border:5px solid #3c4738;border-radius:30px;display:grid;place-items:center;font-family:Fredoka,sans-serif;font-size:36px;font-weight:700;color:#63371e;transform:rotate(-2deg)">
        What We Can Do?
      </div>

      <div class="abs z3" style="left:44px;top:114px;width:332px;height:368px;background:#fce7e3;padding:24px 18px;text-align:center">
        <div style="display:flex;align-items:center;gap:8px;font-size:22px;font-weight:800;text-align:left;margin-bottom:18px">
          ${SVG.scallopBadge(1)}<span>Prepare for health emergencies</span>
        </div>
        ${SVG.firstAidHand}
        <p class="f-body" style="font-size:21px;font-weight:700;margin:18px 0 0">Have plans, supplies and knowledge.</p>
      </div>

      <div class="abs z3" style="left:446px;top:114px;width:356px;height:368px;background:#e8f3e5;padding:24px 18px;text-align:center">
        <div style="display:flex;align-items:center;gap:8px;font-size:22px;font-weight:800;text-align:left;margin-bottom:18px">
          ${SVG.scallopBadge(2)}<span>Strengthen disease monitoring systems</span>
        </div>
        ${SVG.diseaseBrowser}
        <p class="f-body" style="font-size:21px;font-weight:700;margin:18px 0 0">Track and monitor disease outbreaks.</p>
      </div>

      <div class="abs z3" style="left:868px;top:114px;width:320px;height:368px;background:#eef2d6;padding:24px 18px;text-align:center">
        <div style="display:flex;align-items:center;gap:8px;font-size:22px;font-weight:800;text-align:left;margin-bottom:10px">
          ${SVG.scallopBadge(3)}<span>Improve emergency response</span>
        </div>
        ${SVG.ambulanceSide.replace('width="240" height="178"', 'width="185" height="135"')}
        <p class="f-body" style="font-size:21px;font-weight:700;margin:8px 0 0">Provide quick and effective help.</p>
      </div>

      <div class="abs z3" style="left:96px;top:514px;width:936px;height:86px;background:#f3e8d8;border-radius:18px;display:flex;align-items:center;gap:18px;padding-right:34px">
        <div style="background:#7d5336;color:#fff;height:100%;width:154px;border-radius:6px 0 0 6px;display:grid;place-items:center;font-weight:800;font-size:22px">Example</div>
        <div class="f-body" style="font-size:18px;font-weight:700;line-height:1.3">
          <b>Preparing for Disease Outbreaks</b><br>
          Countries prepare by stockpiling medicines, training healthcare workers and monitoring new virus cases.
        </div>
      </div>

      <div class="abs z4 pe-none" style="left:168px;top:534px">${SVG.greenCorona}</div>
      <div class="abs z4 pe-none" style="left:980px;top:472px">${SVG.hazmatWorkers}</div>

      ${woodNav()}
    `;
  },

  // PAGE 23: How Can We Achieve SDG 3? (Enhanced Focal Hub + Interactive Action Explorer)
  achieve(a) {
    a.className = 'stage bg-cream-clouds';

    const STEPS = [
      {
        num: 1,
        title: 'Improve Healthcare Access',
        why: 'Everyone deserves affordable, quality clinics, doctors, and essential medicines regardless of income or location.',
        how: ['Expand universal health coverage & community clinics', 'Provide affordable medicines & regular check-ups', 'Support healthcare financing and trained staff']
      },
      {
        num: 2,
        title: 'Promote Healthy Lifestyles',
        why: 'Healthy daily habits drastically lower the risk of chronic non-communicable diseases (heart disease, diabetes, cancer).',
        how: ['Eat balanced, nutritious meals every day', 'Exercise regularly & stay hydrated', 'Avoid tobacco, drug abuse, and harmful alcohol']
      },
      {
        num: 3,
        title: 'Prevent Infectious Diseases',
        why: 'Proactive prevention stops deadly outbreaks before they spread through communities.',
        how: ['Keep childhood & adult vaccinations up to date', 'Practice mosquito control to prevent malaria & dengue', 'Ensure clean water, sanitation, and health education']
      },
      {
        num: 4,
        title: 'Reduce Pollution',
        why: 'Cleaner air, water, and soil protect communities from asthma, diarrhoea, and chemical poisoning.',
        how: ['Cut air pollution from factories, vehicles & open burning', 'Prevent plastics and chemical waste from entering waterways', 'Dispose of hazardous waste safely to protect soil']
      },
      {
        num: 5,
        title: 'Improve Mental Health Awareness',
        why: 'Mental well-being is just as important as physical health for a productive, fulfilling life.',
        how: ['Break stigma around depression, anxiety, and stress', 'Make counselling and support services easy to reach', 'Check in on friends, family, and classmates']
      },
      {
        num: 6,
        title: 'Ensure Maternal and Child Healthcare',
        why: 'Skilled birth care and early childhood nutrition prevent avoidable deaths of mothers and under-5 children.',
        how: ['Provide regular prenatal check-ups & skilled birth attendants', 'Ensure newborn care & childhood immunisations', 'Support proper infant and child nutrition']
      },
      {
        num: 7,
        title: 'Improve Road Safety',
        why: 'Responsible driving and safer roads save lives and prevent lifelong injuries every day.',
        how: ['Always wear helmets and seat belts', 'Never use mobile phones or drive under the influence', 'Obey speed limits and improve road crossings']
      }
    ];

    a.innerHTML = `
      <div class="abs pe-none z1" style="inset:0">${SVG.p2MeadowBg}</div>
      <div class="abs pe-none z2" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none z2" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>
      <div class="abs pe-none z2" style="inset:0">${SVG.achieveArrows}</div>

      <div id="ach-hub" class="abs z3" style="left:476px;top:204px;width:328px;height:328px;border-radius:50%;background:radial-gradient(circle,#eaf7fd 0%,#a7d8ee 100%);border:6px solid #fff;box-shadow:0 12px 30px rgba(34,92,115,.22);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden">
        <div class="abs pe-none" style="inset:0;display:grid;place-items:center;opacity:.22;transform:scale(.68)">
          ${SVG.clinicBuilding}
        </div>
        <div style="position:relative;z-index:2;padding:0 18px">
          <div class="f-round" style="font-size:24px;font-weight:700;color:#1b4353;letter-spacing:.6px">HOW CAN WE</div>
          <div class="f-display" style="font-size:48px;line-height:.95;color:#c94b2d;text-shadow:0 2px 0 #fff;margin:2px 0">ACHIEVE</div>
          <div class="f-display" style="font-size:42px;line-height:1;color:#1f4e3d;text-shadow:0 2px 0 #fff">SDG 3?</div>
          <div class="f-body" style="margin-top:10px;display:inline-block;background:rgba(255,255,255,.85);border:2px solid #2b7a8c;border-radius:999px;padding:4px 12px;font-size:12.5px;font-weight:800;color:#163a47">
            Tap any of the 7 actions
          </div>
        </div>
      </div>

      <button class="abs z4 ach-node" data-step="0" style="left:28px;top:250px;padding:8px 12px;border-radius:18px;text-align:left;transition:transform .15s,background .15s">
        <div style="margin-left:70px">${SVG.seniorDoctor}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:21px;font-weight:800;color:#163a47">
          ${SVG.numCircle(1)}<span>Improve Healthcare Access</span>
        </div>
      </button>

      <button class="abs z4 ach-node" data-step="1" style="left:44px;top:16px;padding:8px 12px;border-radius:18px;text-align:left;transition:transform .15s,background .15s">
        <div style="margin-left:96px">${SVG.boyMeal}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:21px;font-weight:800;color:#163a47;margin-top:-6px">
          ${SVG.numCircle(2)}<span>Promote Healthy Lifestyles</span>
        </div>
      </button>

      <button class="abs z4 ach-node" data-step="2" style="left:434px;top:4px;padding:6px 14px;border-radius:18px;text-align:center;transition:transform .15s,background .15s">
        <div>${SVG.docChildCare}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:21px;font-weight:800;color:#163a47;margin-top:-4px">
          ${SVG.numCircle(3)}<span>Prevent Infectious Diseases</span>
        </div>
      </button>

      <button class="abs z4 ach-node" data-step="3" style="left:866px;top:12px;padding:6px 14px;border-radius:18px;text-align:center;transition:transform .15s,background .15s">
        <div>${SVG.earthDove}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:21px;font-weight:800;color:#163a47;margin-top:-4px">
          ${SVG.numCircle(4)}<span>Reduce Pollution</span>
        </div>
      </button>

      <button class="abs z4 ach-node" data-step="4" style="left:890px;top:222px;padding:8px 12px;border-radius:18px;text-align:left;transition:transform .15s,background .15s">
        <div style="margin-left:78px">${SVG.counselorChild}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:21px;font-weight:800;color:#163a47">
          ${SVG.numCircle(5)}<span>Improve Mental Health<br>Awareness</span>
        </div>
      </button>

      <button class="abs z4 ach-node" data-step="5" style="left:730px;top:446px;padding:8px 12px;border-radius:18px;text-align:center;transition:transform .15s,background .15s">
        <div style="transform:scale(.82);margin:-10px auto -12px">${SVG.ultrasoundExam}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:20px;font-weight:800;color:#163a47">
          ${SVG.numCircle(6)}<span>Ensure Maternal and Child Healthcare</span>
        </div>
      </button>

      <button class="abs z4 ach-node" data-step="6" style="left:164px;top:466px;padding:8px 14px;border-radius:18px;text-align:left;transition:transform .15s,background .15s">
        <div>${SVG.crossingGuard}</div>
        <div style="display:flex;align-items:center;gap:8px;font-size:21px;font-weight:800;color:#163a47;margin-top:2px">
          ${SVG.numCircle(7)}<span>Improve Road Safety</span>
        </div>
      </button>

      <div id="ach-modal" class="abs z5 hidden" style="left:330px;top:172px;width:620px;background:#fffaf2;border:4px solid #2b7a8c;border-radius:24px;box-shadow:0 18px 46px rgba(22,58,71,.34);padding:22px 26px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <span id="ach-badge" class="f-round" style="background:#ea975b;color:#fff;padding:4px 16px;border-radius:999px;font-weight:700;font-size:15px"></span>
          <button id="ach-close" style="background:#f2dfd3;color:#4a2813;border:2px solid #8a6443;border-radius:999px;padding:3px 12px;font-weight:800;font-size:13px">✕ Close</button>
        </div>
        <h3 id="ach-title" class="f-display" style="margin:0 0 8px;font-size:28px;color:#1b4353"></h3>
        <p id="ach-why" class="f-body" style="margin:0 0 12px;font-size:16px;font-weight:700;color:#444;background:#edf6fa;padding:10px 14px;border-radius:12px"></p>
        <div class="f-round" style="font-size:16px;font-weight:700;color:#c94b2d;margin-bottom:6px">How we can achieve this:</div>
        <ul id="ach-list" class="f-body" style="margin:0 0 14px;padding-left:20px;font-size:16px;font-weight:700;line-height:1.5"></ul>
        <div style="display:flex;justify-content:flex-end;gap:10px">
          <button id="ach-next" class="gold-btn" style="width:auto;height:40px;padding:0 20px;font-size:15px;text-decoration:none">Next Action ▶</button>
        </div>
      </div>

      ${woodNav()}
    `;

    let activeIdx = 0;
    const modal = $('#ach-modal');
    const nodes = a.querySelectorAll('.ach-node');

    function openStep(idx) {
      activeIdx = idx;
      const stp = STEPS[idx];
      nodes.forEach((n, ni) => {
        n.style.background = ni === idx ? 'rgba(255,255,255,0.92)' : 'transparent';
        n.style.boxShadow = ni === idx ? '0 0 0 3px #ea975b, 0 8px 18px rgba(0,0,0,.12)' : 'none';
      });
      $('#ach-badge').textContent = `Action ${stp.num} of 7`;
      $('#ach-title').textContent = `${stp.num}. ${stp.title}`;
      $('#ach-why').textContent = stp.why;
      $('#ach-list').innerHTML = stp.how.map(h => `<li>${h}</li>`).join('');
      modal.classList.remove('hidden');
      say(`${stp.num}. ${stp.title}. ${stp.why}`);
    }

    nodes.forEach(n => {
      n.onclick = () => openStep(+n.dataset.step);
    });

    $('#ach-close').onclick = () => {
      modal.classList.add('hidden');
      nodes.forEach(n => {
        n.style.background = 'transparent';
        n.style.boxShadow = 'none';
      });
    };

    $('#ach-next').onclick = () => openStep((activeIdx + 1) % STEPS.length);
  },

  // PAGE 24: Conclusion
  conclusion(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none z1" style="inset:0">${SVG.hillsCottageBg}</div>
      <div class="abs pe-none z2" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none z2" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>

      <div class="abs z3 f-round" style="left:502px;top:0;width:276px;height:88px;background:#fff;border:2.5px solid #222;box-shadow:10px 8px 0 #3f8a36;display:grid;place-items:center;font-size:34px;font-weight:700">
        CONCLUSION
      </div>

      <div class="abs z3 pe-none" style="left:156px;top:84px">${SVG.greenShieldPlus}</div>
      <div class="abs z3 pe-none" style="left:20px;top:292px">${SVG.flexingHeart}</div>
      <div class="abs z3 pe-none" style="left:140px;top:430px">${SVG.communityGroup}</div>
      <div class="abs z3 pe-none" style="left:988px;top:14px">${SVG.sageStetho}</div>
      <div class="abs z3 pe-none" style="left:1032px;top:284px">${SVG.vialSyringePills}</div>

      <div class="abs z3" style="left:336px;top:134px;width:652px;height:476px;background:#a5bf8e;border:5px solid #222;border-radius:22px;box-shadow:24px 20px 0 #1f2221">
        <div class="abs pe-none" style="left:32px;top:40px">${SVG.sparkleStar}</div>
        <div class="abs pe-none" style="right:42px;bottom:-24px">${SVG.sparkleStar}</div>
        <div style="background:#c7e0dc;border-bottom:5px solid #222;border-radius:16px 16px 0 0;height:66px;display:flex;align-items:center;justify-content:flex-end;gap:14px;padding-right:24px">
          <span style="width:28px;height:28px;border-radius:50%;background:#1e827a;border:3.5px solid #222"></span>
          <span style="width:28px;height:28px;border-radius:50%;background:#1e827a;border:3.5px solid #222"></span>
          <span style="width:28px;height:28px;border-radius:50%;background:#1e827a;border:3.5px solid #222"></span>
        </div>
        <div class="f-body" style="padding:32px 34px;font-size:23px;font-weight:700;line-height:1.48;color:#1b2219">
          SDG 3 aims to ensure good health and well-being for everyone are important to prevent diseases and protect lives. SDG 3 also reminds us that good health is a basic right for everyone. By taking care of our health, supporting medical efforts and building healthier communities, we can create a safer, happier and healthier world for all.
        </div>
      </div>

      ${woodNav()}
    `;
  },

  // PAGE 25: Quiz and Game
  quizgame(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="abs pe-none z1" style="inset:0">${SVG.p2MeadowBg}</div>
      <div class="abs pe-none z2" style="left:8px;top:418px;opacity:.65;transform:scale(.62);transform-origin:left top">${SVG.clinicBuilding}</div>
      <div class="abs pe-none z2" style="left:-8px;top:-8px">${SVG.leafCorner}</div>
      <div class="abs pe-none z2" style="right:-8px;top:-8px;transform:scaleX(-1)">${SVG.leafCorner}</div>

      <div class="hang-board z3" style="width:552px;margin:0 auto;padding:28px 30px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:42px;font-weight:700;color:#4a2813">Quiz and Game</div>
      </div>

      <div class="abs z3" style="left:348px;top:210px;width:254px;display:flex;flex-direction:column;align-items:center;gap:16px">
        <button class="gold-btn" onclick="go('quiz')">
          <span>QUIZ</span>
          <span>MULTIPLE CHOICE</span>
        </button>
        <button onclick="go('quiz')" style="width:200px;height:200px;background:#fff;padding:12px;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.1)" title="Click to start Multiple Choice Quiz">
          ${makeQR('quiz')}
        </button>
        <div class="f-round" style="font-size:20px;font-weight:700;color:#63371e">scan this QR</div>
      </div>

      <div class="abs z3" style="left:656px;top:210px;width:254px;display:flex;flex-direction:column;align-items:center;gap:16px">
        <button class="gold-btn" onclick="go('wheel')">
          <span>GAME</span>
          <span>SPIN THE WHEEL</span>
        </button>
        <button onclick="go('wheel')" style="width:200px;height:200px;background:#fff;padding:12px;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.1)" title="Click to play Spin the Wheel">
          ${makeQR('wheel')}
        </button>
        <div class="f-round" style="font-size:20px;font-weight:700;color:#63371e">scan this QR</div>
      </div>

      ${woodNav({ showNext: true, nextAct: "go('quiz')" })}
    `;
  },

  // Interactive Quiz (Multiple Choice)
  quiz(a) {
    a.className = 'stage bg-cream-clouds';
    const Q = QUIZ;
    let q = 0, sc = 0, wrong = [];

    function draw() {
      const c = Q[q];
      a.innerHTML = `
        <div class="hang-board z3" style="width:552px;margin:0 auto;padding:18px 24px">
          <span class="ring-l"></span><span class="ring-r"></span>
          <div class="f-round" style="font-size:32px;font-weight:700;color:#4a2813">QUIZ: MULTIPLE CHOICE</div>
        </div>

        <div class="abs z3" style="left:110px;right:110px;top:124px">
          <p style="text-align:center;font-weight:800;font-size:19px;margin:0 0 14px">Question ${q + 1} of ${Q.length} · Score: ${sc} / ${Q.length}</p>
          <div style="background:#f5e2da;border:3px solid #5b3a24;border-radius:16px;padding:22px 26px;font-weight:800;font-size:22px;margin-bottom:18px">
            ${c[0]}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            ${c[1].map((o, i) => `<button class="quiz-opt" data-i="${i}">${'ABCD'[i]}. ${o}</button>`).join('')}
          </div>
          <p id="q-fb" style="min-height:1.5em;font-weight:800;font-size:19px;margin:14px 0 8px"></p>
          <div id="q-nx"></div>
        </div>
        ${woodNav({ nextAct: "go('wheel')" })}
      `;

      a.querySelectorAll('[data-i]').forEach(btn => {
        btn.onclick = () => {
          const i = +btn.dataset.i, ok = i === c[2];
          if (ok) sc++; else wrong.push(q + 1);
          a.querySelectorAll('[data-i]').forEach(x => {
            x.disabled = true;
            if (+x.dataset.i === c[2]) x.classList.add('correct-ans');
          });
          feedback($('#q-fb'), ok, (ok ? 'Correct! ' : 'Not quite. ') + c[3]);
          $('#q-nx').innerHTML = `<button class="gold-btn" style="height:52px;font-size:18px" id="q-go">${q < Q.length - 1 ? 'Next Question' : 'See My Results'}</button>`;
          $('#q-go').onclick = () => { q++; q < Q.length ? draw() : done(); };
        };
      });
    }

    function done() {
      quizBest = Math.max(quizBest || 0, sc);
      const msg = sc >= 8 ? 'Excellent work! You mastered SDG 3!' : sc >= 5 ? 'Great job! Review the targets you missed.' : 'Keep exploring the 13 Targets and try again!';
      if (sc >= 6 && typeof confetti === 'function') confetti({ particleCount: 75, spread: 80 });
      a.innerHTML = `
        <div class="hang-board z3" style="width:552px;margin:0 auto;padding:18px 24px">
          <span class="ring-l"></span><span class="ring-r"></span>
          <div class="f-round" style="font-size:32px;font-weight:700;color:#4a2813">QUIZ RESULTS</div>
        </div>
        <div class="abs z3" style="left:315px;top:156px;width:650px;background:#a5bf8e;border:5px solid #222;border-radius:22px;box-shadow:20px 18px 0 #1f2221;text-align:center">
          <div style="background:#c7e0dc;border-bottom:5px solid #222;border-radius:16px 16px 0 0;height:52px"></div>
          <div style="padding:32px">
            <div class="f-display" style="font-size:64px">${sc} / ${Q.length}</div>
            <p style="font-size:21px;font-weight:800">${sc} correct · ${Q.length - sc} incorrect${wrong.length ? ` (Review Q: ${wrong.join(', ')})` : ''}</p>
            <p style="font-size:21px;font-weight:700">${msg}</p>
            <div style="display:flex;gap:16px;justify-content:center;margin-top:20px">
              <button class="gold-btn" style="height:56px" onclick="render()">RETAKE QUIZ</button>
              <button class="gold-btn" style="height:56px" onclick="go('wheel')">SPIN THE WHEEL</button>
            </div>
          </div>
        </div>
        ${woodNav({ nextAct: "go('wheel')" })}
      `;
      say(msg);
    }

    draw();
  },

  // Interactive Spin the Wheel Game
  wheel(a) {
    a.className = 'stage bg-cream-clouds';
    const S = WHEEL_SLICES, total = 5;
    let round = 0, score = 0, angle = 0, spinning = false, pool = S.map((_, i) => i);
    const step = 360 / S.length;

    const polar = (cx, cy, r, deg) => {
      const rad = ((deg - 90) * Math.PI) / 180;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    };

    const wheelSVG = S.map((sl, i) => {
      const a0 = i * step, a1 = (i + 1) * step, mid = a0 + step / 2;
      const [x1, y1] = polar(150, 150, 146, a0);
      const [x2, y2] = polar(150, 150, 146, a1);
      const [tx, ty] = polar(150, 150, 94, mid);
      return `<path d="M150,150 L${x1.toFixed(1)},${y1.toFixed(1)} A146,146 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${sl.color}" stroke="#fff" stroke-width="2.5"/>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#181818" font-size="11" font-weight="800" text-anchor="middle" dominant-baseline="middle" transform="rotate(${mid - 90},${tx.toFixed(1)},${ty.toFixed(1)})">${sl.label}</text>`;
    }).join('') + '<circle cx="150" cy="150" r="22" fill="#5b3a24" stroke="#fff" stroke-width="4"/>';

    a.innerHTML = `
      <div class="hang-board z3" style="width:552px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:32px;font-weight:700;color:#4a2813">GAME: SPIN THE WHEEL</div>
      </div>

      <p id="w-st" class="abs z3" style="left:0;right:0;top:112px;text-align:center;font-weight:800;font-size:20px;margin:0">Round 0 / ${total} · Score: 0</p>

      <div class="abs z3" style="left:130px;top:160px;display:flex;flex-direction:column;align-items:center">
        <div style="width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-top:26px solid #c63e3a;margin-bottom:-6px;z-index:2"></div>
        <svg id="w-svg" class="wheel-svg" viewBox="0 0 300 300" aria-label="SDG 3 Spin Wheel">${wheelSVG}</svg>
        <button class="gold-btn" id="w-go" style="margin-top:16px;height:56px">SPIN THE WHEEL</button>
      </div>

      <div id="w-card" class="kraft-card" style="left:530px;top:210px;width:620px;height:300px;background:#fff8ec;flex-direction:column;padding:28px">
        <h3 style="margin:0 0 10px">Ready to Spin!</h3>
        <p class="f-body" style="margin:0;font-size:19px">Press <b>SPIN THE WHEEL</b> to land on an SDG 3 target challenge.</p>
      </div>

      ${woodNav({ nextAct: "go('exit')" })}
    `;

    const btn = $('#w-go'), card = $('#w-card'), svg = $('#w-svg');
    btn.onclick = () => {
      if (spinning) return;
      if (round >= total) { render(); return; }
      spinning = true; btn.disabled = true;

      if (!pool.length) pool = S.map((_, i) => i);
      const idx = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      const delta = ((360 - (idx * step + step / 2)) % 360 - ((angle % 360) + 360) % 360 + 360) % 360;
      angle += 1440 + delta;
      svg.style.transform = `rotate(${angle}deg)`;
      card.innerHTML = '<h3>Spinning...</h3>';

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => {
        if (!document.getElementById('w-svg')) return;
        spinning = false;
        round++;
        const item = S[idx];
        $('#w-st').textContent = `Round ${round} / ${total} · Score: ${score}`;
        card.innerHTML = `
          <h3 style="margin:0 0 10px;color:#c94b2d">${item.label}</h3>
          <p class="f-body" style="margin:0 0 14px;font-size:19px">${item.q}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
            ${item.opts.map((o, oi) => `<button class="quiz-opt" data-wo="${oi}">${o}</button>`).join('')}
          </div>
          <p id="w-fb" class="f-body" style="margin:12px 0 0;font-size:17px"></p>
        `;
        say(item.label + '. ' + item.q);

        card.querySelectorAll('[data-wo]').forEach(ob => {
          ob.onclick = () => {
            const ok = +ob.dataset.wo === item.ans;
            if (ok) score++;
            card.querySelectorAll('[data-wo]').forEach(x => {
              x.disabled = true;
              if (+x.dataset.wo === item.ans) x.classList.add('correct-ans');
            });
            $('#w-st').textContent = `Round ${round} / ${total} · Score: ${score}`;
            feedback($('#w-fb'), ok, (ok ? 'Great! ' : 'Oops! ') + item.fb);
            if (round >= total) {
              gameBest = Math.max(gameBest || 0, score);
              if (score >= 3 && typeof confetti === 'function') confetti({ particleCount: 75, spread: 80 });
              card.innerHTML += `<div style="margin-top:8px">Final Score: ${score} / ${total}</div>`;
              btn.textContent = 'PLAY AGAIN';
            } else {
              btn.textContent = 'SPIN AGAIN';
            }
            btn.disabled = false;
          };
        });
      }, reduced ? 50 : 3350);
    };
  },

  // Help Modal Screen
  help(a) {
    a.className = 'stage bg-cream-clouds';
    a.innerHTML = `
      <div class="hang-board z3" style="width:460px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:32px;font-weight:700;color:#4a2813">HELP &amp; NAVIGATION</div>
      </div>
      <div class="abs z3" style="left:140px;right:140px;top:150px;display:grid;grid-template-columns:1fr 1fr;gap:22px;font-size:20px;font-weight:700">
        <div style="background:#f5e2da;padding:24px;border-radius:16px">Use the wooden <b>← BACK</b>, <b>HOME</b>, and <b>NEXT →</b> planks at the bottom to move through all 25 slides.</div>
        <div style="background:#dcebc8;padding:24px;border-radius:16px">Click <b>Audio</b> in the top-right corner to toggle voice narration, live captions, and background music.</div>
        <div style="background:#b9dfec;padding:24px;border-radius:16px">Use the <b>13 Targets</b> dashboard to jump straight to any specific SDG 3 target (3.1–3.d).</div>
        <div style="background:#ebdcf2;padding:24px;border-radius:16px">Visit <b>Quiz and Game</b> to test your knowledge with the Multiple Choice Quiz and Spin the Wheel.</div>
      </div>
      ${woodNav({ showNext: false })}
    `;
  },

  // Summary / Exit Screen
  exit(a) {
    a.className = 'stage bg-cream-clouds';
    const done = ORDER.filter(x => seen.has(x)).length;
    a.innerHTML = `
      <div class="abs pe-none z1" style="inset:0">${SVG.hillsCottageBg}</div>
      <div class="hang-board z3" style="width:520px;margin:0 auto;padding:18px 24px">
        <span class="ring-l"></span><span class="ring-r"></span>
        <div class="f-round" style="font-size:32px;font-weight:700;color:#4a2813">THANK YOU FOR LEARNING!</div>
      </div>
      <div class="abs z3" style="left:320px;top:154px;width:640px;background:#a5bf8e;border:5px solid #222;border-radius:22px;box-shadow:20px 18px 0 #1f2221;text-align:center">
        <div style="background:#c7e0dc;border-bottom:5px solid #222;border-radius:16px 16px 0 0;height:52px"></div>
        <div class="f-body" style="padding:30px;font-size:22px;font-weight:700;line-height:1.5">
          <p style="margin-top:0">You have explored <b>${done} of ${ORDER.length}</b> screens in <b>SDG 3: Good Health and Well-Being</b>.</p>
          ${quizBest !== null ? `<p>Best Quiz Score: <b>${quizBest} / ${QUIZ.length}</b></p>` : ''}
          ${gameBest !== null ? `<p>Best Spin the Wheel Score: <b>${gameBest} / 5</b></p>` : ''}
          <p>Remember: good health is a basic right for everyone.</p>
          <button class="pixel-start" style="position:static;margin:10px auto 0;height:68px;font-size:28px" onclick="go('s1')">RESTART</button>
        </div>
      </div>
      ${woodNav({ showNext: false })}
    `;
  }
};