// Complete Custom Inline SVG Library — Zero Plain System Emojis

const SVG = {
  // Global Decorations
  leafCorner: `<svg viewBox="0 0 140 140" width="135" height="135" aria-hidden="true">
    <path d="M0 0 Q55 12 76 58 Q22 62 0 0Z" fill="#779350"/>
    <path d="M22 0 Q82 6 108 42 Q52 50 22 0Z" fill="#92ae69"/>
    <path d="M0 28 Q38 50 48 96 Q10 78 0 28Z" fill="#5e793c"/>
  </svg>`,

  sprout: `<svg class="sprout" viewBox="0 0 28 16" width="26" height="15" aria-hidden="true">
    <path d="M14 16 Q6 12 3 4 Q11 5 14 13 Q17 4 25 2 Q22 11 14 16Z" fill="#7ec24f" stroke="#426b25" stroke-width="1"/>
  </svg>`,

  homeHouse: `<svg viewBox="0 0 26 26" width="24" height="24" aria-hidden="true">
    <polygon points="13,3 2,13 5,13 5,23 21,23 21,13 24,13" fill="#d9462f" stroke="#4f341d" stroke-width="1.5"/>
    <rect x="7" y="13" width="12" height="10" fill="#fff7ec"/>
    <rect x="10.5" y="15.5" width="5" height="7.5" fill="#c6432e"/>
  </svg>`,

  // Page 1 Cover Art
  coverGlobe: `<svg viewBox="0 0 420 420" width="420" height="420" aria-label="Earth globe">
    <circle cx="210" cy="210" r="196" fill="#46a1c7"/>
    <path d="M72 135 Q125 90 175 125 Q205 155 160 192 Q132 216 155 270 Q118 302 78 248 Q48 196 72 135Z" fill="#a2cb78"/>
    <path d="M228 82 Q295 65 352 128 Q388 185 355 258 Q302 304 268 248 Q245 206 228 175 Q210 135 228 82Z" fill="#a2cb78"/>
    <path d="M276 285 Q328 288 352 328 Q318 368 268 344Z" fill="#a2cb78"/>
    <path d="M115 162 Q205 125 292 178" fill="none" stroke="#fff" stroke-width="3.5" opacity=".9"/>
    <path d="M90 205 Q185 178 310 232" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
    <circle cx="115" cy="162" r="9" fill="#fff"/>
    <circle cx="292" cy="178" r="11" fill="#fff"/>
    <circle cx="90" cy="205" r="7" fill="#fff"/>
  </svg>`,

  motherBaby: `<svg viewBox="0 0 320 270" width="320" height="270" aria-hidden="true">
    <path d="M10 60 Q145 0 245 75 Q310 155 250 245 Q130 270 10 235Z" fill="#f7dad0"/>
    <path d="M84 126 C62 72 104 34 152 38 C196 42 222 82 208 136 C202 164 188 178 168 178 L92 176Z" fill="#4f3321"/>
    <circle cx="152" cy="96" r="42" fill="#f4bc97"/>
    <path d="M132 94 Q140 87 148 94 M162 94 Q170 87 178 94" fill="none" stroke="#4f3321" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M148 112 Q156 120 164 112" fill="none" stroke="#7d4a35" stroke-width="3" stroke-linecap="round"/>
    <path d="M74 256 C74 172 114 146 160 146 C206 146 240 174 240 256Z" fill="#e86a42"/>
    <ellipse cx="166" cy="202" rx="72" ry="42" fill="#fde3dd" transform="rotate(-12 166 202)"/>
    <circle cx="188" cy="174" r="28" fill="#f5c3a2"/>
    <path d="M170 154 Q192 138 214 162" fill="#4f3321"/>
    <path d="M272 112 c-6-10 -22-5 -22 6 c0 12 22 24 22 24 s22-12 22-24 c0-11 -16-16 -22-6z" fill="#e56e58"/>
  </svg>`,

  vaccineKids: `<svg viewBox="0 0 380 300" width="380" height="300" aria-hidden="true">
    <path d="M0 40 Q180 0 340 60 Q390 150 320 270 Q160 310 0 290Z" fill="#d7ecef"/>
    <circle cx="98" cy="186" r="34" fill="#f2bc95"/>
    <path d="M66 180 C62 146 110 138 130 162 C116 162 92 162 66 180Z" fill="#3a281d"/>
    <path d="M54 294 C54 236 78 218 102 218 C128 218 152 236 152 294Z" fill="#499db5"/>
    <circle cx="242" cy="116" r="36" fill="#f2bc95"/>
    <circle cx="276" cy="100" r="20" fill="#5e3e29"/>
    <path d="M196 294 L214 160 L286 160 L300 294Z" fill="#fff"/>
    <rect x="148" y="168" width="54" height="10" rx="4" fill="#70b7cf" transform="rotate(24 148 168)"/>
  </svg>`,

  clinicBuilding: `<svg viewBox="0 0 390 220" width="390" height="220" aria-hidden="true">
    <ellipse cx="48" cy="176" rx="44" ry="38" fill="#82a559"/>
    <ellipse cx="344" cy="134" rx="48" ry="62" fill="#739a4e"/>
    <rect x="38" y="128" width="76" height="80" fill="#fff7ec" stroke="#d5c9b6" stroke-width="2.5"/>
    <polygon points="30,128 76,100 122,128" fill="#e56343"/>
    <rect x="114" y="82" width="218" height="126" fill="#fffaf2" stroke="#d5c9b6" stroke-width="2.5"/>
    <polygon points="100,82 222,28 344,82" fill="#e56343"/>
    <rect x="214" y="56" width="16" height="44" fill="#c9482e"/>
    <rect x="200" y="70" width="44" height="16" fill="#c9482e"/>
    <rect x="194" y="142" width="56" height="66" fill="#6aa2b8"/>
    <rect x="136" y="132" width="34" height="34" fill="#8cc0cf"/>
    <rect x="274" y="132" width="34" height="34" fill="#8cc0cf"/>
  </svg>`,

  runningKids: `<svg viewBox="0 0 400 290" width="400" height="290" aria-hidden="true">
    <path d="M35 85 Q180 18 350 65 Q410 155 375 280 L15 280 Q0 165 35 85Z" fill="#fae1a6"/>
    <circle cx="118" cy="108" r="28" fill="#f0b991"/>
    <path d="M90 100 C90 68 146 68 146 100Z" fill="#3a281d"/>
    <rect x="98" y="138" width="42" height="54" rx="10" fill="#ea6f4a"/>
    <rect x="98" y="190" width="42" height="34" rx="5" fill="#467aa6"/>
    <circle cx="272" cy="112" r="28" fill="#db9d72"/>
    <circle cx="272" cy="88" r="26" fill="#2e2118"/>
    <rect x="252" y="142" width="42" height="54" rx="10" fill="#fff"/>
    <rect x="252" y="194" width="42" height="34" rx="5" fill="#4b7c42"/>
  </svg>`,

  // Page 2 Meadow Houses & Doctor Orbit
  p2MeadowBg: `<svg viewBox="0 0 1280 720" width="1280" height="720" aria-hidden="true">
    <path d="M0 440 Q280 390 620 450 T1280 380 V720 H0Z" fill="#c9d59b"/>
    <path d="M0 540 Q380 480 780 540 T1280 500 V720 H0Z" fill="#a8bd74"/>
    <g opacity=".45">
      <rect x="55" y="485" width="160" height="125" fill="#edd8b9"/>
      <polygon points="35,485 135,415 235,485" fill="#e8ab7c"/>
    </g>
    <ellipse cx="1180" cy="490" rx="110" ry="110" fill="#9fb570" opacity=".65"/>
  </svg>`,

  sdg3Icon: `<svg viewBox="0 0 150 75" width="100%" aria-hidden="true">
    <polyline points="6,45 38,45 52,12 70,66 86,32 98,45 114,45" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M128 32 c-5-9 -19-5 -19 5 c0 10 19 22 19 22 s19-12 19-22 c0-10 -14-14 -19-5z" fill="#fff"/>
  </svg>`,

  doctorOrbit: `<svg viewBox="0 0 360 280" width="360" height="280" aria-hidden="true">
    <circle cx="180" cy="148" r="108" fill="none" stroke="#8570a8" stroke-width="3" stroke-dasharray="8 8"/>
    <circle cx="180" cy="138" r="30" fill="#f1ba96"/>
    <path d="M150 132 C150 96 210 96 210 132Z" fill="#4f3321"/>
    <path d="M126 278 L142 172 L218 172 L234 278Z" fill="#fff" stroke="#cad2da" stroke-width="2.5"/>
    <polygon points="164,172 196,172 180,224" fill="#6aa5cb"/>
    <rect x="124" y="216" width="60" height="62" rx="5" fill="#435d78"/>
    <!-- Dumbbell -->
    <g transform="translate(64,46) rotate(-25)">
      <rect x="8" y="14" width="40" height="8" rx="3" fill="#6b529c"/>
      <rect x="0" y="6" width="11" height="24" rx="4" fill="#7c63ad"/>
      <rect x="45" y="6" width="11" height="24" rx="4" fill="#7c63ad"/>
    </g>
    <!-- Red Apple -->
    <g transform="translate(256,46)">
      <circle cx="20" cy="24" r="18" fill="#d94538"/>
      <path d="M20 8 Q28 0 32 7 Q25 13 20 8Z" fill="#6ca84d"/>
    </g>
    <!-- Salad Bowl -->
    <g transform="translate(28,150)">
      <circle cx="18" cy="14" r="10" fill="#7ab857"/>
      <circle cx="30" cy="11" r="10" fill="#d9534f"/>
      <circle cx="42" cy="15" r="9" fill="#88c464"/>
      <path d="M4 20 Q29 46 54 20Z" fill="#e69e6c"/>
    </g>
    <!-- Water Bottle -->
    <g transform="translate(290,142) rotate(12)">
      <rect x="10" y="0" width="14" height="9" rx="2" fill="#4f3e7d"/>
      <rect x="4" y="9" width="26" height="46" rx="6" fill="#7494d4"/>
      <rect x="4" y="22" width="26" height="14" fill="#a8c2f0"/>
    </g>
  </svg>`,

  // Page 3 Main Menu Icons
  ribbonMain: `<svg viewBox="0 0 470 72" width="470" height="72" aria-hidden="true">
    <polygon points="8,8 462,8 434,36 462,64 8,64 36,36" fill="#e4d0a6" stroke="#5b3a24" stroke-width="3"/>
    <rect x="34" y="4" width="402" height="58" rx="4" fill="#fff5da" stroke="#5b3a24" stroke-width="3"/>
    <text x="235" y="44" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#6b3e1f">MAIN MENU</text>
  </svg>`,

  menuStar: `<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
    <polygon points="24,3 30,17 45,19 34,29 37,44 24,36 11,44 14,29 3,19 18,17" fill="#c29373" stroke="#3b2618" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`,

  menuStethoHeart: `<svg viewBox="0 0 85 80" width="85" height="80" aria-hidden="true">
    <path d="M16 14 V38 C16 52 40 52 40 38 V14" fill="none" stroke="#4285b4" stroke-width="6" stroke-linecap="round"/>
    <path d="M28 48 V62 C28 74 56 74 56 54" fill="none" stroke="#4285b4" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 40 c-6-11 -22-6 -22 6 c0 12 22 24 22 24 s22-12 22-24 c0-12 -16-17 -22-6z" fill="#e63e3e" stroke="#2c4e68" stroke-width="3"/>
  </svg>`,

  menuPillsBottle: `<svg viewBox="0 0 90 95" width="90" height="95" aria-hidden="true">
    <rect x="14" y="18" width="40" height="60" rx="9" fill="#edd8f7" stroke="#996db8" stroke-width="3"/>
    <rect x="19" y="8" width="30" height="11" rx="3" fill="#824fa8"/>
    <rect x="21" y="34" width="26" height="26" rx="4" fill="#e87bb4"/>
    <path d="M34 40 V54 M27 47 H41" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <rect x="52" y="48" width="26" height="12" rx="6" fill="#32b8d8" transform="rotate(-35 65 54)"/>
    <rect x="56" y="64" width="24" height="11" rx="5.5" fill="#e64e6c" transform="rotate(20 68 70)"/>
    <circle cx="52" cy="80" r="9" fill="#f7b731"/>
  </svg>`,

  menuClipboard: `<svg viewBox="0 0 96 95" width="96" height="95" aria-hidden="true">
    <rect x="14" y="14" width="54" height="70" rx="4" fill="#fff" stroke="#181818" stroke-width="3.5"/>
    <rect x="29" y="6" width="24" height="12" rx="2" fill="#8fc96e" stroke="#181818" stroke-width="3"/>
    <polyline points="21,36 31,36 36,24 42,46 47,34 58,34" fill="none" stroke="#181818" stroke-width="3"/>
    <path d="M68 38 c-5-9 -19-5 -19 5 c0 10 19 21 19 21 s19-11 19-21 c0-10 -14-14 -19-5z" fill="#f27462" stroke="#181818" stroke-width="3"/>
  </svg>`,

  menuLightbulb: `<svg viewBox="0 0 75 85" width="75" height="85" aria-hidden="true">
    <line x1="37" y1="5" x2="37" y2="14" stroke="#f5be2e" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="12" y1="18" x2="18" y2="24" stroke="#f5be2e" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="62" y1="18" x2="56" y2="24" stroke="#f5be2e" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="37" cy="40" r="21" fill="#ffe14f" stroke="#c98e12" stroke-width="2.5"/>
    <rect x="28" y="60" width="18" height="13" rx="4" fill="#4672b0"/>
    <path d="M30 48 Q37 32 44 48" fill="none" stroke="#c98e12" stroke-width="3"/>
  </svg>`,

  menuBubbles: `<svg viewBox="0 0 130 76" width="130" height="76" aria-hidden="true">
    <rect x="8" y="12" width="38" height="32" rx="6" fill="#f49d46"/>
    <text x="27" y="36" text-anchor="middle" fill="#fff" font-weight="900" font-size="24">?</text>
    <circle cx="65" cy="32" r="26" fill="#2cc295"/>
    <polyline points="53,32 61,40 78,22" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="88" y="14" width="36" height="30" rx="6" fill="#2592d6"/>
    <text x="106" y="37" text-anchor="middle" fill="#fff" font-weight="900" font-size="24">!</text>
  </svg>`,

  // Page 4 Valley + Viruses
  valleyLandscape: `<svg viewBox="0 0 1280 720" width="1280" height="720" aria-hidden="true">
    <path d="M0 440 Q280 330 620 420 T1280 350 V720 H0Z" fill="#b7d875"/>
    <path d="M0 510 Q360 410 760 495 T1280 440 V720 H0Z" fill="#8dbb54"/>
    <path d="M0 570 Q320 490 660 560 T1280 510 V720 H0Z" fill="#70a33f"/>
    <path d="M510 470 Q445 585 415 720 L495 720 Q515 585 552 470Z" fill="#c79e69"/>
    <ellipse cx="1220" cy="480" rx="85" ry="95" fill="#4f822d"/>
    <ellipse cx="105" cy="605" rx="75" ry="50" fill="#5e8d38"/>
  </svg>`,

  virusBlue: `<svg viewBox="0 0 140 140" width="136" height="136" aria-hidden="true">
    <circle cx="70" cy="70" r="46" fill="#72b5e2"/>
    <circle cx="70" cy="14" r="9" fill="#72b5e2"/><circle cx="70" cy="126" r="9" fill="#72b5e2"/>
    <circle cx="14" cy="70" r="9" fill="#72b5e2"/><circle cx="126" cy="70" r="9" fill="#72b5e2"/>
    <circle cx="30" cy="30" r="8" fill="#72b5e2"/><circle cx="110" cy="30" r="8" fill="#72b5e2"/>
    <circle cx="30" cy="110" r="8" fill="#72b5e2"/><circle cx="110" cy="110" r="8" fill="#72b5e2"/>
    <circle cx="54" cy="62" r="10" fill="#fff"/><circle cx="86" cy="62" r="10" fill="#fff"/>
    <circle cx="56" cy="62" r="5" fill="#222"/><circle cx="84" cy="62" r="5" fill="#222"/>
    <path d="M48 90 Q70 76 92 90 L88 99 H52 Z" fill="#fff"/>
  </svg>`,

  virusOrange: `<svg viewBox="0 0 120 120" width="110" height="110" aria-hidden="true">
    <circle cx="60" cy="60" r="34" fill="#f79b26"/>
    <circle cx="60" cy="16" r="8" fill="#f79b26"/><circle cx="60" cy="104" r="8" fill="#f79b26"/>
    <circle cx="16" cy="60" r="8" fill="#f79b26"/><circle cx="104" cy="60" r="8" fill="#f79b26"/>
    <circle cx="28" cy="28" r="7" fill="#f79b26"/><circle cx="92" cy="28" r="7" fill="#f79b26"/>
    <circle cx="48" cy="54" r="9" fill="#fff"/><circle cx="72" cy="54" r="9" fill="#fff"/>
    <circle cx="49" cy="54" r="4" fill="#222"/><circle cx="71" cy="54" r="4" fill="#222"/>
    <path d="M48 74 Q60 82 72 74" fill="none" stroke="#7a3e00" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  // Page 5 Objectives
  pottedPlant: `<svg viewBox="0 0 130 220" width="130" height="220" aria-hidden="true">
    <path d="M65 140 Q28 96 14 48 Q54 56 65 140Z" fill="#63964f"/>
    <path d="M65 140 Q104 92 120 42 Q76 52 65 140Z" fill="#73ab5c"/>
    <path d="M65 140 Q62 68 65 20 Q84 72 65 140Z" fill="#82bd6a"/>
    <polygon points="30,138 100,138 89,212 41,212" fill="#d99a6c" stroke="#99613b" stroke-width="2.5"/>
  </svg>`,

  heartArrowUp: `<svg viewBox="0 0 140 155" width="132" height="146" aria-hidden="true">
    <path d="M70 16 L46 42 H60 V64 H80 V42 H94 Z" fill="#70b868" stroke="#181818" stroke-width="3.5"/>
    <path d="M70 60 c-16-28 -54-16 -54 16 c0 32 54 64 54 64 s54-32 54-64 c0-32 -38-44 -54-16z" fill="#e85858" stroke="#181818" stroke-width="4"/>
    <polyline points="28,90 52,90 61,68 74,114 85,82 93,90 112,90" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  maskedShieldBoy: `<svg viewBox="0 0 185 170" width="180" height="166" aria-hidden="true">
    <circle cx="110" cy="48" r="24" fill="#f3c1a2"/>
    <path d="M86 42 C86 16 134 16 134 42Z" fill="#4f3321"/>
    <rect x="95" y="50" width="30" height="16" rx="5" fill="#84d2e8"/>
    <rect x="86" y="72" width="48" height="62" rx="12" fill="#fff" stroke="#cad2da" stroke-width="2.5"/>
    <path d="M36 66 H88 V106 C88 128 62 146 62 146 C62 146 36 128 36 106 Z" fill="#8bd3e8" stroke="#456e87" stroke-width="3.5"/>
    <path d="M62 80 V116 M46 98 H78" stroke="#f2849e" stroke-width="11" stroke-linecap="round"/>
    <circle cx="24" cy="40" r="14" fill="#e6928c"/><circle cx="18" cy="112" r="16" fill="#d99a74"/>
    <circle cx="158" cy="64" r="16" fill="#fff" stroke="#a9c6d4" stroke-width="2"/>
    <circle cx="52" cy="152" r="14" fill="#fff" stroke="#b38888" stroke-width="2"/>
  </svg>`,

  virusBanShield: `<svg viewBox="0 0 120 130" width="114" height="124" aria-hidden="true">
    <path d="M16 18 H104 V68 C104 98 60 120 60 120 C60 120 16 98 16 68 Z" fill="#e6faf8" stroke="#d42b2b" stroke-width="7"/>
    <circle cx="60" cy="64" r="24" fill="#0d7377"/>
    <circle cx="60" cy="34" r="4" fill="#0d7377"/><circle cx="60" cy="94" r="4" fill="#0d7377"/>
    <circle cx="30" cy="64" r="4" fill="#0d7377"/><circle cx="90" cy="64" r="4" fill="#0d7377"/>
    <line x1="28" y1="30" x2="92" y2="96" stroke="#d42b2b" stroke-width="7" stroke-linecap="round"/>
  </svg>`,

  // Page 6 Target 3.1
  ultrasoundExam: `<svg viewBox="0 0 190 155" width="180" height="150" aria-hidden="true">
    <rect x="86" y="14" width="66" height="48" rx="6" fill="#63707a"/>
    <path d="M98 48 Q119 26 140 48Z" fill="#9fb8c7"/>
    <rect x="38" y="106" width="138" height="22" rx="5" fill="#e6ecf0"/>
    <circle cx="34" cy="56" r="18" fill="#f3be9c"/>
    <path d="M16 76 H52 V132 H16Z" fill="#fff"/>
    <circle cx="144" cy="92" r="16" fill="#f3be9c"/>
    <path d="M62 96 Q98 74 130 96 V108 H62Z" fill="#f27d8b"/>
  </svg>`,

  pregnantWomanPink: `<svg viewBox="0 0 160 190" width="150" height="180" aria-hidden="true">
    <circle cx="80" cy="42" r="22" fill="#f2ba96"/>
    <path d="M52 44 C48 12 108 12 108 44 C108 68 98 88 98 88 H58Z" fill="#a85648"/>
    <path d="M52 158 C46 96 66 74 90 74 C116 74 126 108 114 158 Z" fill="#f5b8c2"/>
    <circle cx="92" cy="122" r="26" fill="#f8cfd6"/>
  </svg>`,

  threeUltrasounds: `<svg viewBox="0 0 170 155" width="160" height="145" aria-hidden="true">
    <rect x="12" y="20" width="62" height="54" rx="4" fill="#fff" stroke="#ccc" transform="rotate(-12 43 47)"/>
    <rect x="18" y="26" width="50" height="36" fill="#2c445c" transform="rotate(-12 43 47)"/>
    <rect x="82" y="22" width="62" height="54" rx="4" fill="#fff" stroke="#ccc" transform="rotate(14 113 49)"/>
    <rect x="88" y="28" width="50" height="36" fill="#2c445c" transform="rotate(14 113 49)"/>
    <rect x="46" y="74" width="64" height="56" rx="4" fill="#fff" stroke="#ccc"/>
    <rect x="52" y="80" width="52" height="38" fill="#2c445c"/>
  </svg>`,

  ultrasoundMonitor: `<svg viewBox="0 0 140 118" width="128" height="108" aria-hidden="true">
    <rect x="8" y="10" width="124" height="96" rx="14" fill="#e6cfa8"/>
    <polygon points="46,24 122,24 122,92 26,92" fill="#1b1b1b"/>
    <circle cx="74" cy="56" r="15" fill="#fff"/>
    <ellipse cx="90" cy="68" rx="16" ry="12" fill="#fff"/>
  </svg>`,

  // Page 7 Target 3.2
  dashedLoopArrow: `<svg viewBox="0 0 140 130" width="130" height="120" aria-hidden="true">
    <path d="M54 8 C28 32 78 62 52 78 C24 94 6 62 32 52 C58 44 68 88 46 112" fill="none" stroke="#852259" stroke-width="3.5" stroke-dasharray="6 5"/>
    <polygon points="42,102 58,110 44,122" fill="#852259"/>
  </svg>`,

  pastelBalloons: `<svg viewBox="0 0 90 160" width="84" height="150" aria-hidden="true">
    <ellipse cx="28" cy="48" rx="22" ry="26" fill="#f5c9cb"/>
    <ellipse cx="62" cy="36" rx="22" ry="26" fill="#b4daf2"/>
    <path d="M28 74 Q42 110 38 150 M62 62 Q48 100 38 150" fill="none" stroke="#c9b498" stroke-width="2"/>
  </svg>`,

  footprintsRibbon: `<svg viewBox="0 0 110 110" width="104" height="104" aria-hidden="true">
    <ellipse cx="36" cy="64" rx="16" ry="28" fill="#9c1c4e" transform="rotate(-14 36 64)"/>
    <ellipse cx="72" cy="56" rx="16" ry="28" fill="#99cef0" transform="rotate(12 72 56)"/>
    <path d="M40 76 Q54 28 66 72" fill="none" stroke="#ff5e9c" stroke-width="6.5" stroke-linecap="round"/>
  </svg>`,

  swaddledBaby: `<svg viewBox="0 0 110 115" width="104" height="108" aria-hidden="true">
    <ellipse cx="55" cy="72" rx="30" ry="38" fill="#f7c8cf"/>
    <path d="M32 64 L78 84 M30 82 L76 98" stroke="#d9a578" stroke-width="6"/>
    <circle cx="55" cy="40" r="20" fill="#f4c4a2"/>
    <path d="M42 18 Q55 8 68 18 Q55 26 42 18Z" fill="#f7c8cf"/>
  </svg>`,

  babyCloudArrows: `<svg viewBox="0 0 560 310" width="560" height="310" aria-hidden="true">
    <!-- 5 Curved Black Arrows -->
    <path d="M225 110 Q195 75 162 64" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round"/>
    <polyline points="174,56 158,63 167,76" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M336 112 Q370 76 410 68" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round"/>
    <polyline points="396,59 413,67 402,80" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M180 180 Q135 190 100 170" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round"/>
    <polyline points="112,163 96,169 103,183" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M376 190 Q416 208 456 196" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round"/>
    <polyline points="444,187 460,195 450,208" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M300 225 Q300 264 272 288" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round"/>
    <polyline points="270,272 270,290 286,286" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Cloud & Baby -->
    <path d="M210 215 Q176 215 176 184 Q176 154 206 152 Q220 122 256 130 Q300 110 338 130 Q374 126 390 154 Q422 156 422 186 Q422 215 390 215 Z" fill="#efe6f4" stroke="#d5c6de" stroke-width="3.5"/>
    <circle cx="298" cy="144" r="34" fill="#f5c6a3"/>
    <path d="M276 126 Q298 110 318 128" fill="#c98552"/>
    <path d="M280 146 Q286 152 292 146 M304 146 Q310 152 316 146" fill="none" stroke="#5b3a24" stroke-width="3" stroke-linecap="round"/>
    <text x="298" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="#2b2927">KEY POINTS</text>
  </svg>`,

  feetHeartbeat: `<svg viewBox="0 0 220 70" width="210" height="65" aria-hidden="true">
    <polyline points="8,44 48,44 58,20 68,58 76,34 84,44 144,44 154,22 162,56 170,36 178,44 212,44" fill="none" stroke="#eb8fa4" stroke-width="2.5"/>
    <ellipse cx="96" cy="34" rx="10" ry="18" fill="#f5b7c5" transform="rotate(-12 96 34)"/>
    <ellipse cx="124" cy="34" rx="10" ry="18" fill="#f5b7c5" transform="rotate(12 124 34)"/>
  </svg>`,

  // Page 8 & 10
  redVirus: `<svg viewBox="0 0 110 110" width="106" height="106" aria-hidden="true">
    <circle cx="55" cy="55" r="34" fill="#c81616"/>
    <circle cx="55" cy="12" r="6" fill="#c81616"/><circle cx="55" cy="98" r="6" fill="#c81616"/>
    <circle cx="12" cy="55" r="6" fill="#c81616"/><circle cx="98" cy="55" r="6" fill="#c81616"/>
    <circle cx="24" cy="24" r="6" fill="#c81616"/><circle cx="86" cy="24" r="6" fill="#c81616"/>
    <circle cx="24" cy="86" r="6" fill="#c81616"/><circle cx="86" cy="86" r="6" fill="#c81616"/>
  </svg>`,

  virusShieldBlack: `<svg viewBox="0 0 180 180" width="170" height="170" aria-hidden="true">
    <path d="M40 24 H140 V88 C140 126 90 156 90 156 C90 156 40 126 40 88 Z" fill="#fff" stroke="#d42b2b" stroke-width="8"/>
    <circle cx="90" cy="84" r="30" fill="#181818"/>
    <line x1="48" y1="38" x2="132" y2="128" stroke="#d42b2b" stroke-width="8"/>
    <circle cx="24" cy="40" r="14" fill="#333"/><circle cx="158" cy="64" r="12" fill="#333"/><circle cx="22" cy="126" r="12" fill="#333"/>
  </svg>`,

  nurseVaccinate: `<svg viewBox="0 0 180 125" width="174" height="122" aria-hidden="true">
    <circle cx="48" cy="42" r="20" fill="#f1bc98"/>
    <path d="M28 36 C28 14 68 14 68 36Z" fill="#3b281c"/>
    <rect x="38" y="45" width="22" height="11" rx="4" fill="#fff"/>
    <path d="M20 122 C20 74 76 74 76 122Z" fill="#4672a8"/>
    <circle cx="128" cy="38" r="20" fill="#f1bc98"/>
    <path d="M108 34 C108 12 148 12 148 34Z" fill="#233754"/>
    <rect x="118" y="42" width="22" height="11" rx="4" fill="#fff"/>
    <path d="M100 122 L112 64 H146 L158 122Z" fill="#fff" stroke="#ccc"/>
    <line x1="78" y1="78" x2="100" y2="72" stroke="#5cb874" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  sadCapsule: `<svg viewBox="0 0 110 155" width="104" height="148" aria-hidden="true">
    <rect x="16" y="10" width="78" height="135" rx="39" fill="#d9dfe6" stroke="#b0b8c2" stroke-width="2.5"/>
    <path d="M16 48 C16 18 94 18 94 48 V70 H16 Z" fill="#c94f47"/>
    <circle cx="55" cy="78" r="14" fill="#4a82b5"/>
    <path d="M32 122 Q55 86 78 122Z" fill="#2b5580"/>
  </svg>`,

  // Page 9
  stethoLine: `<svg viewBox="0 0 90 105" width="82" height="96" aria-hidden="true">
    <path d="M18 14 V38 C18 54 44 54 44 38 V14" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>
    <path d="M31 50 V74 C31 92 70 92 70 64" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>
    <circle cx="70" cy="58" r="10" fill="#fff" stroke="#222" stroke-width="4"/>
  </svg>`,

  redHeartPulse: `<svg viewBox="0 0 90 80" width="74" height="66" aria-hidden="true">
    <path d="M45 20 c-10-16 -34-8 -34 10 c0 18 34 38 34 38 s34-20 34-38 c0-18 -24-26 -34-10z" fill="#e62e2e"/>
    <polyline points="18,40 34,40 40,26 48,54 55,36 62,40 72,40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  pinkBrain: `<svg viewBox="0 0 90 76" width="76" height="64" aria-hidden="true">
    <path d="M24 44 C12 44 12 24 26 20 C30 8 54 8 60 18 C76 18 82 38 70 48 C68 58 50 58 46 50 C42 58 22 56 24 44Z" fill="#f79fb4" stroke="#b85b72" stroke-width="2.5"/>
  </svg>`,

  cheeringKids: `<svg viewBox="0 0 130 75" width="118" height="68" aria-hidden="true">
    <circle cx="24" cy="20" r="7" fill="#1877d6"/><path d="M12 30 L24 44 L36 30 M18 64 L24 44 L30 64" stroke="#1877d6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="18" r="7" fill="#ff73b3"/><path d="M40 28 L52 42 L64 28 M46 64 L52 42 L58 64" stroke="#ff73b3" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="80" cy="20" r="7" fill="#f2bf27"/><path d="M68 30 L80 44 L92 30 M74 64 L80 44 L86 64" stroke="#f2bf27" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="18" r="7" fill="#32b859"/><path d="M96 28 L108 42 L120 28 M102 64 L108 42 L114 64" stroke="#32b859" stroke-width="6" fill="none" stroke-linecap="round"/>
  </svg>`,

  // Page 10
  pillsPile: `<svg viewBox="0 0 155 68" width="144" height="62" aria-hidden="true">
    <rect x="8" y="34" width="60" height="22" rx="11" fill="#c92e2e"/>
    <rect x="38" y="34" width="30" height="22" rx="11" fill="#fff" stroke="#ccc"/>
    <circle cx="86" cy="24" r="20" fill="#f5b8a4" stroke="#d18d77" stroke-width="2"/>
    <rect x="92" y="42" width="54" height="16" rx="8" fill="#ea7b5c"/>
  </svg>`,

  counselingPair: `<svg viewBox="0 0 180 120" width="170" height="114" aria-hidden="true">
    <path d="M14 58 H54 V98 H14Z" fill="#6ca63d"/>
    <circle cx="34" cy="30" r="14" fill="#f2bc95"/>
    <path d="M20 46 H48 V78 H20Z" fill="#4f6d94"/>
    <path d="M126 58 H166 V98 H126Z" fill="#6ca63d"/>
    <circle cx="146" cy="30" r="14" fill="#f2bc95"/>
    <path d="M132 46 H160 V78 H132Z" fill="#e69138"/>
    <circle cx="90" cy="22" r="18" fill="#405670"/>
  </svg>`,

  helpingHands: `<svg viewBox="0 0 190 210" width="184" height="202" aria-hidden="true">
    <path d="M8 62 L52 84 M182 54 L138 78 M14 148 L56 126 M174 148 L134 128" stroke="#f0d5c2" stroke-width="18" stroke-linecap="round"/>
    <circle cx="95" cy="72" r="22" fill="#f2c4a6"/>
    <path d="M68 78 C66 44 124 44 122 78 C120 112 110 132 110 132 H78Z" fill="#6a442d"/>
    <path d="M62 152 C62 108 128 108 128 152 Z" fill="#9c1c1c"/>
  </svg>`,

  cryingLiver: `<svg viewBox="0 0 150 115" width="144" height="110" aria-hidden="true">
    <rect x="6" y="42" width="22" height="58" rx="4" fill="#d97b2e"/>
    <path d="M34 50 C34 18 134 14 140 50 C142 82 94 98 56 90 C38 86 34 68 34 50Z" fill="#c45c5e"/>
    <circle cx="68" cy="52" r="5" fill="#222"/><circle cx="98" cy="52" r="5" fill="#222"/>
    <path d="M68 72 Q83 62 98 72" fill="none" stroke="#222" stroke-width="3"/>
    <ellipse cx="64" cy="64" rx="4" ry="8" fill="#70c4eb"/>
    <ellipse cx="102" cy="64" rx="4" ry="8" fill="#70c4eb"/>
  </svg>`,

  // Page 11 Road Background & 17 Flat Icons
  roadBackdrop: `<svg viewBox="0 0 1280 720" width="1280" height="720" aria-hidden="true">
    <g opacity=".3">
      <rect x="0" y="458" width="225" height="145" rx="8" fill="#f2b63d"/>
      <rect x="225" y="492" width="84" height="111" rx="8" fill="#e87a38"/>
      <circle cx="74" cy="606" r="26" fill="#2c3e50"/><circle cx="248" cy="606" r="26" fill="#2c3e50"/>
      <rect x="98" y="340" width="54" height="112" rx="10" fill="#4f5459"/>
      <circle cx="125" cy="368" r="10" fill="#e74c3c"/><circle cx="125" cy="396" r="10" fill="#f1c40f"/><circle cx="125" cy="424" r="10" fill="#2ecc71"/>
      <rect x="890" y="446" width="240" height="146" rx="16" fill="#cde3d8"/>
      <rect x="890" y="532" width="240" height="18" fill="#d94e34"/>
    </g>
    <rect x="0" y="616" width="1280" height="72" fill="#46494e"/>
    <line x1="0" y1="652" x2="1280" y2="652" stroke="#fff" stroke-width="8" stroke-dasharray="30 22"/>
  </svg>`,

  roadDart: `<svg viewBox="0 0 110 110" width="102" height="102" aria-hidden="true">
    <circle cx="52" cy="56" r="42" fill="#e62e2e"/>
    <circle cx="52" cy="56" r="29" fill="#fff"/>
    <circle cx="52" cy="56" r="17" fill="#e62e2e"/>
    <circle cx="52" cy="56" r="7" fill="#fff"/>
    <line x1="54" y1="54" x2="96" y2="14" stroke="#18364d" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  roadHeart: `<svg viewBox="0 0 70 64" width="60" height="55" aria-hidden="true">
    <path d="M35 16 c-8-14 -28-7 -28 9 c0 16 28 32 28 32 s28-16 28-32 c0-16 -20-23 -28-9z" fill="#e62e2e"/>
    <polyline points="12,34 26,34 31,22 38,44 43,30 48,34 58,34" fill="none" stroke="#fff" stroke-width="3"/>
  </svg>`,

  roadPeople: `<svg viewBox="0 0 80 64" width="68" height="54" aria-hidden="true">
    <circle cx="22" cy="24" r="9" fill="#133b4a"/><circle cx="58" cy="24" r="9" fill="#133b4a"/><circle cx="40" cy="18" r="11" fill="#133b4a"/>
    <path d="M8 58 C8 38 36 38 36 58Z M44 58 C44 38 72 38 72 58Z M24 58 C24 34 56 34 56 58Z" fill="#133b4a"/>
  </svg>`,

  roadCoins: `<svg viewBox="0 0 80 68" width="68" height="58" aria-hidden="true">
    <ellipse cx="26" cy="54" rx="14" ry="6" fill="#e5a922"/><ellipse cx="26" cy="44" rx="14" ry="6" fill="#ffcf40"/>
    <ellipse cx="52" cy="54" rx="14" ry="6" fill="#e5a922"/><ellipse cx="52" cy="44" rx="14" ry="6" fill="#ffcf40"/>
    <ellipse cx="52" cy="34" rx="14" ry="6" fill="#e5a922"/><ellipse cx="52" cy="24" rx="14" ry="6" fill="#ffcf40"/>
  </svg>`,

  roadCarSpeed: `<svg viewBox="0 0 90 50" width="78" height="44" aria-hidden="true">
    <line x1="2" y1="18" x2="22" y2="18" stroke="#d93829" stroke-width="3"/><line x1="6" y1="27" x2="26" y2="27" stroke="#d93829" stroke-width="3"/>
    <path d="M26 32 L34 14 H66 L78 26 V38 H26 Z" fill="#1a4e73"/>
    <circle cx="38" cy="39" r="6" fill="#222"/><circle cx="66" cy="39" r="6" fill="#222"/>
  </svg>`,

  roadNoPhone: `<svg viewBox="0 0 60 60" width="52" height="52" aria-hidden="true">
    <rect x="20" y="10" width="20" height="40" rx="3" fill="#1b4353"/>
    <rect x="23" y="14" width="14" height="30" fill="#7ec4e8"/>
    <circle cx="30" cy="30" r="22" fill="none" stroke="#d92b2b" stroke-width="5"/>
    <line x1="15" y1="15" x2="45" y2="45" stroke="#d92b2b" stroke-width="5"/>
  </svg>`,

  roadHelmet: `<svg viewBox="0 0 60 54" width="52" height="46" aria-hidden="true">
    <path d="M12 36 C12 12 48 12 48 36 L40 44 H16 Z" fill="#223b54"/>
    <rect x="30" y="24" width="16" height="10" rx="3" fill="#5e7f99"/>
  </svg>`,

  roadDrunk: `<svg viewBox="0 0 60 60" width="50" height="50" aria-hidden="true">
    <rect x="14" y="10" width="12" height="40" rx="3" fill="#263d2b"/>
    <path d="M34 26 H48 L44 38 H38 Z" fill="#f5b832"/>
    <line x1="41" y1="38" x2="41" y2="50" stroke="#f5b832" stroke-width="3"/>
  </svg>`,

  roadCrack: `<svg viewBox="0 0 70 46" width="60" height="40" aria-hidden="true">
    <polygon points="18,8 52,8 66,42 4,42" fill="#848c94"/>
    <polyline points="35,10 30,22 38,28 32,40" fill="none" stroke="#222" stroke-width="3"/>
  </svg>`,

  roadBreakdown: `<svg viewBox="0 0 75 50" width="62" height="42" aria-hidden="true">
    <path d="M6 34 L14 16 H42 L50 28 V38 H6 Z" fill="#1f4e78"/>
    <path d="M52 14 L64 38" stroke="#3b78b8" stroke-width="7" stroke-linecap="round"/>
  </svg>`,

  roadSpeed60: `<svg viewBox="0 0 60 60" width="52" height="52" aria-hidden="true">
    <circle cx="30" cy="30" r="23" fill="#fff" stroke="#d92b2b" stroke-width="6"/>
    <text x="30" y="36" text-anchor="middle" font-weight="900" font-size="18" fill="#111">60</text>
  </svg>`,

  roadLawShield: `<svg viewBox="0 0 64 72" width="56" height="62" aria-hidden="true">
    <path d="M8 10 H56 V38 C56 54 32 64 32 64 C32 64 8 54 8 38 Z" fill="#158f3e"/>
    <polyline points="21,36 29,44 45,26" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>
  </svg>`,

  roadHighway: `<svg viewBox="0 0 80 60" width="68" height="52" aria-hidden="true">
    <polygon points="28,8 52,8 74,54 6,54" fill="#1b435e"/>
    <line x1="40" y1="12" x2="40" y2="52" stroke="#fff" stroke-width="3.5" stroke-dasharray="6 5"/>
  </svg>`,

  roadMegaphone: `<svg viewBox="0 0 76 60" width="66" height="52" aria-hidden="true">
    <polygon points="14,24 54,10 54,48 14,34" fill="#179144"/>
    <rect x="20" y="34" width="9" height="16" fill="#0d5428"/>
  </svg>`,

  // Page 12 Target 3.7
  blueFootprints: `<svg viewBox="0 0 70 70" width="66" height="66" aria-hidden="true">
    <ellipse cx="22" cy="38" rx="9" ry="16" fill="#70b2de" transform="rotate(-10 22 38)"/>
    <ellipse cx="46" cy="34" rx="9" ry="16" fill="#70b2de" transform="rotate(10 46 34)"/>
  </svg>`,

  pregnantCenter: `<svg viewBox="0 0 300 480" width="270" height="432" aria-hidden="true">
    <!-- Hair -->
    <path d="M98 110 C82 32 198 28 210 110 C222 190 226 280 202 330 L94 310Z" fill="#7b4a2e"/>
    <!-- Head -->
    <circle cx="152" cy="96" r="46" fill="#f4bc98"/>
    <path d="M132 94 Q139 87 146 94 M160 94 Q167 87 174 94" fill="none" stroke="#4f3321" stroke-width="3" stroke-linecap="round"/>
    <!-- Pink Dress & Pregnant Belly -->
    <path d="M108 152 H188 L206 430 H96 Z" fill="#ffa8c2"/>
    <circle cx="156" cy="276" r="64" fill="#ffa8c2"/>
    <path d="M138 268 c-6-10 -20-5 -20 6 c0 12 20 24 20 24 s20-12 20-24 c0-11 -14-16 -20-6z" fill="#e6457b"/>
    <path d="M90 230 c-4-7 -15-4 -15 4 c0 8 15 17 15 17 s15-9 15-17 c0-8 -11-11 -15-4z" fill="#f76a9d"/>
  </svg>`,

  sittingBaby: `<svg viewBox="0 0 110 125" width="102" height="116" aria-hidden="true">
    <circle cx="55" cy="40" r="24" fill="#f5c6a3"/>
    <path d="M28 84 C28 60 82 60 82 84 V104 H28 Z" fill="#ffe662" stroke="#333" stroke-width="2.5"/>
    <circle cx="46" cy="40" r="3" fill="#222"/><circle cx="64" cy="40" r="3" fill="#222"/>
    <path d="M48 48 Q55 54 62 48" fill="none" stroke="#222" stroke-width="2.5"/>
  </svg>`,

  dashedArrowsP12: `<svg viewBox="0 0 1280 720" width="1280" height="720" aria-hidden="true">
    <path d="M555 215 Q495 200 440 202" fill="none" stroke="#222" stroke-width="3" stroke-dasharray="7 6"/>
    <polygon points="448,194 432,202 448,210" fill="#222"/>
    <path d="M675 140 Q700 84 765 72" fill="none" stroke="#222" stroke-width="3" stroke-dasharray="7 6"/>
    <polygon points="758,64 774,71 760,80" fill="#222"/>
    <path d="M560 320 Q520 356 472 362" fill="none" stroke="#222" stroke-width="3" stroke-dasharray="7 6"/>
    <polygon points="480,354 464,363 482,370" fill="#222"/>
    <path d="M685 450 Q735 480 806 478" fill="none" stroke="#222" stroke-width="3" stroke-dasharray="7 6"/>
    <polygon points="798,470 814,478 798,486" fill="#222"/>
  </svg>`,

  shieldPlusPink: `<svg viewBox="0 0 70 80" width="62" height="70" aria-hidden="true">
    <path d="M10 12 H60 V44 C60 60 35 72 35 72 C35 72 10 60 10 44 Z" fill="#f7c8d6" stroke="#d4899f" stroke-width="3"/>
    <path d="M35 24 V52 M21 38 H49" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
  </svg>`,

  familyHouse: `<svg viewBox="0 0 84 74" width="74" height="66" aria-hidden="true">
    <polyline points="8,36 42,10 76,36" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/>
    <line x1="16" y1="36" x2="16" y2="66" stroke="#111" stroke-width="5"/><line x1="68" y1="36" x2="68" y2="66" stroke="#111" stroke-width="5"/>
    <circle cx="28" cy="36" r="5" fill="#111"/><circle cx="56" cy="36" r="5" fill="#111"/><circle cx="42" cy="46" r="4" fill="#111"/>
    <rect x="22" y="44" width="12" height="22" rx="3" fill="#111"/><rect x="50" y="44" width="12" height="22" rx="3" fill="#111"/><rect x="37" y="52" width="10" height="14" rx="2" fill="#111"/>
  </svg>`,

  pinkMegaphone: `<svg viewBox="0 0 74 74" width="64" height="64" aria-hidden="true">
    <circle cx="37" cy="37" r="32" fill="#c90d5d"/>
    <polygon points="20,34 46,22 46,48 20,40" fill="#fff"/>
  </svg>`,

  // Page 13 Malaysia UHC
  malaysiaHospital: `<svg viewBox="0 0 210 140" width="198" height="132" aria-hidden="true">
    <rect x="24" y="16" width="152" height="96" fill="#e8eef2" stroke="#b0bec5" stroke-width="2.5"/>
    <rect x="94" y="24" width="14" height="14" fill="#e53935"/>
    <rect x="116" y="64" width="82" height="48" rx="8" fill="#fff" stroke="#78909c" stroke-width="2.5"/>
    <rect x="116" y="86" width="82" height="10" fill="#ff7043"/>
    <circle cx="134" cy="114" r="10" fill="#37474f"/><circle cx="180" cy="114" r="10" fill="#37474f"/>
  </svg>`,

  uhcDoctorPatient: `<svg viewBox="0 0 110 100" width="102" height="92" aria-hidden="true">
    <circle cx="34" cy="28" r="13" fill="#f3be9c"/><path d="M16 90 L24 44 H46 L52 90Z" fill="#fff"/>
    <circle cx="78" cy="36" r="13" fill="#f3be9c"/><path d="M62 90 L66 52 H90 L94 90Z" fill="#6ab5e8"/>
  </svg>`,

  uhcFinanceCard: `<svg viewBox="0 0 120 100" width="114" height="94" aria-hidden="true">
    <rect x="18" y="12" width="48" height="66" rx="4" fill="#fff" stroke="#c98656" stroke-width="4"/>
    <rect x="52" y="48" width="52" height="32" rx="3" fill="#46a352"/>
    <polyline points="4,62 28,62 36,34 46,84 54,54 64,62 114,62" fill="none" stroke="#d92b2b" stroke-width="4"/>
  </svg>`,

  uhcMedsSeal: `<svg viewBox="0 0 120 105" width="112" height="98" aria-hidden="true">
    <rect x="20" y="20" width="38" height="60" rx="5" fill="#d93829"/>
    <rect x="24" y="10" width="30" height="10" fill="#ccc"/>
    <rect x="24" y="34" width="30" height="32" fill="#fff"/><text x="39" y="54" text-anchor="middle" font-weight="900" font-size="14" fill="#184778">Rx</text>
    <circle cx="88" cy="36" r="24" fill="#ffd970" stroke="#e08819" stroke-width="3"/>
    <text x="88" y="41" text-anchor="middle" font-weight="900" font-size="13" fill="#7a4200">$</text>
  </svg>`,

  uhcSyringe: `<svg viewBox="0 0 110 100" width="98" height="90" aria-hidden="true">
    <g transform="translate(12,72) rotate(-42)">
      <rect x="14" y="8" width="66" height="18" fill="#e6eff2" stroke="#555" stroke-width="2"/>
      <rect x="34" y="9" width="28" height="16" fill="#d4b58c"/>
      <line x1="-18" y1="17" x2="14" y2="17" stroke="#555" stroke-width="3"/>
    </g>
  </svg>`,

  uhcBedDoctors: `<svg viewBox="0 0 120 100" width="112" height="94" aria-hidden="true">
    <rect x="18" y="62" width="84" height="24" rx="4" fill="#63b5e6"/>
    <circle cx="28" cy="32" r="11" fill="#f3be9c"/><path d="M16 74 L20 44 H38 L40 74Z" fill="#f7c8cf"/>
    <circle cx="60" cy="40" r="11" fill="#825036"/>
    <circle cx="94" cy="28" r="11" fill="#f3be9c"/><path d="M82 78 L86 42 H104 L108 78Z" fill="#fff"/>
  </svg>`,

  // Page 14 Pollution
  airPollute: `<svg viewBox="0 0 230 130" width="218" height="122" aria-hidden="true">
    <rect x="8" y="60" width="64" height="62" fill="#6b7a85"/>
    <rect x="16" y="28" width="14" height="34" fill="#52606b"/><rect x="38" y="24" width="14" height="38" fill="#52606b"/>
    <ellipse cx="62" cy="18" rx="44" ry="16" fill="#9ea7ad"/>
    <circle cx="128" cy="54" r="24" fill="#f3be9a"/>
    <rect x="114" y="54" width="28" height="15" rx="5" fill="#81c8e8"/>
    <path d="M98 122 C98 86 158 86 158 122Z" fill="#f0d98c"/>
    <path d="M180 120 Q198 62 216 120Z" fill="#e85826"/>
  </svg>`,

  waterPollute: `<svg viewBox="0 0 230 130" width="218" height="122" aria-hidden="true">
    <rect x="0" y="72" width="230" height="58" fill="#4ea3cc"/>
    <rect x="6" y="12" width="66" height="36" fill="#848d94"/>
    <path d="M48 40 Q68 78 44 106" stroke="#6e543a" stroke-width="20" fill="none" stroke-linecap="round"/>
    <rect x="142" y="56" width="66" height="18" fill="#333"/>
    <rect x="156" y="42" width="34" height="14" fill="#d9462f"/>
  </svg>`,

  soilPollute: `<svg viewBox="0 0 210 115" width="198" height="108" aria-hidden="true">
    <path d="M16 106 Q105 24 194 106Z" fill="#706233"/>
    <line x1="105" y1="22" x2="105" y2="62" stroke="#4f3319" stroke-width="5"/>
    <polygon points="105,8 86,38 124,38" fill="#f5c938" stroke="#4f3319" stroke-width="3"/>
    <text x="105" y="34" text-anchor="middle" font-weight="900" font-size="18" fill="#222">!</text>
  </svg>`,

  // Page 15 Tobacco
  tobaccoBg: `<svg viewBox="0 0 1280 720" width="1280" height="720" opacity=".2" aria-hidden="true">
    <g transform="translate(170,60) rotate(-32)"><rect width="32" height="280" fill="#ccc"/><rect y="210" width="32" height="70" fill="#e59e38"/></g>
    <g transform="translate(1010,50) rotate(28)"><rect width="32" height="280" fill="#ccc"/><rect y="210" width="32" height="70" fill="#e59e38"/></g>
    <g transform="translate(135,340)"><rect width="26" height="240" fill="#ccc"/><rect y="170" width="26" height="70" fill="#e59e38"/></g>
    <g transform="translate(920,330)"><rect width="26" height="240" fill="#ccc"/><rect y="170" width="26" height="70" fill="#e59e38"/></g>
  </svg>`,

  noTobaccoCollage: `<svg viewBox="0 0 130 130" width="124" height="124" aria-hidden="true">
    <circle cx="65" cy="65" r="56" fill="#fff" stroke="#c9362b" stroke-width="9"/>
    <rect x="38" y="34" width="54" height="62" fill="#e69138"/>
    <line x1="24" y1="106" x2="106" y2="24" stroke="#c9362b" stroke-width="9"/>
  </svg>`,

  fistCrushCig: `<svg viewBox="0 0 110 135" width="98" height="122" aria-hidden="true">
    <rect x="36" y="72" width="44" height="62" rx="8" fill="#f0ad84"/>
    <rect x="26" y="36" width="60" height="44" rx="14" fill="#f4b995" stroke="#c98059" stroke-width="2"/>
    <line x1="12" y1="48" x2="40" y2="56" stroke="#fff" stroke-width="7"/><line x1="72" y1="44" x2="98" y2="36" stroke="#e59e38" stroke-width="7"/>
  </svg>`,

  noSmokeGlobe: `<svg viewBox="0 0 100 100" width="92" height="92" aria-hidden="true">
    <circle cx="50" cy="50" r="38" fill="#47b05c"/>
    <circle cx="50" cy="50" r="38" fill="none" stroke="#c92e2e" stroke-width="7"/>
    <line x1="26" y1="74" x2="74" y2="26" stroke="#c92e2e" stroke-width="7"/>
  </svg>`,

  // Page 16–19 Target 3.b
  vialSyringe: `<svg viewBox="0 0 220 180" width="208" height="170" aria-hidden="true">
    <rect x="64" y="24" width="56" height="82" rx="12" fill="#d99a56" stroke="#333" stroke-width="3"/>
    <rect x="72" y="8" width="40" height="16" rx="4" fill="#9ea7ad" stroke="#333" stroke-width="3"/>
    <rect x="74" y="48" width="36" height="36" fill="#fff"/>
    <g transform="translate(30,140) rotate(-32)">
      <rect x="20" y="14" width="110" height="28" fill="#e9f2f7" stroke="#333" stroke-width="3"/>
      <rect x="52" y="16" width="48" height="24" fill="#7dc6db"/>
      <line x1="-26" y1="28" x2="20" y2="28" stroke="#333" stroke-width="3.5"/>
    </g>
  </svg>`,

  researcherDoc: `<svg viewBox="0 0 180 155" width="166" height="144" aria-hidden="true">
    <circle cx="90" cy="78" r="56" fill="#c7d8fa"/>
    <circle cx="90" cy="54" r="22" fill="#f3be9c"/>
    <path d="M68 48 C68 24 112 24 112 48Z" fill="#2c3e50"/>
    <path d="M58 134 L68 78 H112 L122 134Z" fill="#fff"/>
    <circle cx="28" cy="48" r="14" fill="#89a8eb"/><circle cx="152" cy="48" r="14" fill="#89a8eb"/>
  </svg>`,

  blueShieldPlus: `<svg viewBox="0 0 140 130" width="132" height="122" aria-hidden="true">
    <path d="M36 22 H104 V68 C104 94 70 112 70 112 C70 112 36 94 36 68 Z" fill="#3b97e3" stroke="#1e5c94" stroke-width="3"/>
    <path d="M70 46 V82 M52 64 H88" stroke="#fff" stroke-width="11" stroke-linecap="round"/>
    <circle cx="16" cy="40" r="10" fill="#e6556c"/><circle cx="122" cy="46" r="9" fill="#e6556c"/><circle cx="20" cy="96" r="9" fill="#e6556c"/>
  </svg>`,

  medBottlesPack: `<svg viewBox="0 0 180 155" width="170" height="146" aria-hidden="true">
    <rect x="54" y="18" width="54" height="92" rx="8" fill="#6b3d24"/>
    <rect x="60" y="8" width="42" height="12" fill="#fff" stroke="#aaa"/>
    <rect x="60" y="42" width="42" height="44" fill="#f7f7f7"/>
    <rect x="18" y="48" width="38" height="62" rx="6" fill="#845236"/>
    <rect x="34" y="92" width="84" height="38" rx="6" fill="#d9dfe6" stroke="#99a4b0" stroke-width="2"/>
    <circle cx="52" cy="104" r="6" fill="#fff"/><circle cx="72" cy="104" r="6" fill="#fff"/><circle cx="92" cy="104" r="6" fill="#fff"/>
  </svg>`,

  docsMagnifier: `<svg viewBox="0 0 170 170" width="156" height="156" aria-hidden="true">
    <rect x="20" y="40" width="66" height="88" rx="4" fill="#6fd6f7" stroke="#222" stroke-width="4" transform="rotate(-12 53 84)"/>
    <rect x="58" y="22" width="66" height="88" rx="4" fill="#fff" stroke="#222" stroke-width="4"/>
    <circle cx="104" cy="92" r="34" fill="rgba(255,255,255,.45)" stroke="#f5be2e" stroke-width="10"/>
    <line x1="128" y1="116" x2="154" y2="146" stroke="#222" stroke-width="10" stroke-linecap="round"/>
  </svg>`,

  phoneDoctor: `<svg viewBox="0 0 185 210" width="175" height="198" aria-hidden="true">
    <rect x="36" y="34" width="112" height="170" rx="16" fill="#4672b8"/>
    <rect x="46" y="46" width="92" height="142" rx="8" fill="#d9e8fa"/>
    <circle cx="92" cy="64" r="24" fill="#f3be9c"/>
    <path d="M68 58 C68 32 116 32 116 58Z" fill="#233347"/>
    <path d="M56 178 L66 94 H118 L128 178Z" fill="#fff"/>
  </svg>`,

  pharmacistCabinet: `<svg viewBox="0 0 210 190" width="198" height="178" aria-hidden="true">
    <rect x="86" y="14" width="110" height="162" fill="#708599" stroke="#536578" stroke-width="3"/>
    <rect x="96" y="24" width="90" height="130" fill="#a8c2d6"/>
    <circle cx="64" cy="54" r="20" fill="#f3be9c"/>
    <path d="M44 48 C44 26 84 26 84 48Z" fill="#222"/>
    <rect x="52" y="56" width="24" height="12" rx="4" fill="#fff"/>
    <path d="M36 178 L46 82 H88 L98 178Z" fill="#fff" stroke="#ccc"/>
    <rect x="14" y="106" width="38" height="54" rx="4" fill="#c99364" transform="rotate(-14 33 133)"/>
  </svg>`,

  glovedSyringe: `<svg viewBox="0 0 190 220" width="176" height="205" aria-hidden="true">
    <path d="M22 195 C14 140 34 114 68 114 C96 114 102 150 86 195Z" fill="#75d0ec"/>
    <path d="M114 195 C106 144 128 118 156 118 C182 118 186 150 172 195Z" fill="#75d0ec"/>
    <rect x="44" y="42" width="22" height="82" fill="#e6f4fa" stroke="#36709e" stroke-width="2.5" transform="rotate(-10 55 83)"/>
    <rect x="128" y="88" width="28" height="44" rx="4" fill="#3d6ea6" transform="rotate(14 142 110)"/>
  </svg>`,

  communityHouse: `<svg viewBox="0 0 110 100" width="98" height="90" aria-hidden="true">
    <polygon points="55,8 12,42 12,92 98,92 98,42" fill="none" stroke="#222" stroke-width="4.5"/>
    <circle cx="55" cy="34" r="9" fill="#222"/><circle cx="30" cy="58" r="8" fill="#222"/><circle cx="80" cy="58" r="8" fill="#222"/>
    <path d="M55 46 c-3-5 -10-3 -10 3 c0 6 10 12 10 12 s10-6 10-12 c0-6 -7-8 -10-3z" fill="#222"/>
  </svg>`,

  affordableBadge: `<svg viewBox="0 0 110 110" width="98" height="98" aria-hidden="true">
    <circle cx="55" cy="55" r="46" fill="#ff9642" stroke="#d93829" stroke-width="4"/>
    <circle cx="55" cy="55" r="24" fill="#f7c873"/>
    <circle cx="48" cy="50" r="10" fill="#ffd942" stroke="#b37800" stroke-width="2"/>
    <text x="48" y="54" text-anchor="middle" font-weight="900" font-size="11" fill="#7a4200">$</text>
  </svg>`,

  docWaveLeft: `<svg viewBox="0 0 140 200" width="132" height="190" aria-hidden="true">
    <circle cx="72" cy="48" r="26" fill="#f3be9c"/>
    <path d="M44 46 C40 16 104 16 100 46Z" fill="#825036"/>
    <path d="M36 196 L48 84 H98 L110 196Z" fill="#fff" stroke="#ccc"/>
    <rect x="60" y="84" width="26" height="90" fill="#3c8287"/>
  </svg>`,

  docClipboardRight: `<svg viewBox="0 0 150 200" width="142" height="190" aria-hidden="true">
    <circle cx="96" cy="44" r="24" fill="#f3be9c"/>
    <path d="M72 40 C72 14 120 14 120 40Z" fill="#1e2d42"/>
    <path d="M62 196 L72 78 H122 L132 196Z" fill="#fff" stroke="#ccc"/>
    <rect x="92" y="106" width="38" height="52" rx="4" fill="#3a86e0"/>
  </svg>`,

  walletCash: `<svg viewBox="0 0 110 110" width="98" height="98" aria-hidden="true">
    <rect x="26" y="16" width="24" height="44" fill="#63b86b" transform="rotate(-14 38 38)"/>
    <rect x="52" y="14" width="24" height="44" fill="#7acc7f" transform="rotate(10 64 36)"/>
    <rect x="14" y="42" width="76" height="54" rx="10" fill="#734625"/>
    <rect x="64" y="60" width="32" height="18" rx="6" fill="#f5be2e"/>
  </svg>`,

  oliveFamilyHeart: `<svg viewBox="0 0 120 105" width="110" height="96" aria-hidden="true">
    <circle cx="34" cy="24" r="12" fill="#d9e3c8" stroke="#677c4e" stroke-width="3.5"/>
    <circle cx="86" cy="24" r="12" fill="#d9e3c8" stroke="#677c4e" stroke-width="3.5"/>
    <path d="M18 82 V52 C18 40 50 40 50 52 V82Z" fill="#d9e3c8" stroke="#677c4e" stroke-width="3.5"/>
    <path d="M70 82 V52 C70 40 102 40 102 52 V82Z" fill="#d9e3c8" stroke="#677c4e" stroke-width="3.5"/>
    <path d="M84 62 c-5-9 -17-5 -17 5 c0 10 17 20 17 20 s17-10 17-20 c0-10 -12-14 -17-5z" fill="#90ab6c" stroke="#53683b" stroke-width="3"/>
  </svg>`,

  // Page 20–22
  globeStetho: `<svg viewBox="0 0 110 110" width="104" height="104" aria-hidden="true">
    <circle cx="55" cy="55" r="38" fill="#50b8e7"/>
    <path d="M32 44 Q52 26 72 46 Q60 70 36 62Z" fill="#77c46b"/>
    <path d="M20 58 C20 94 90 94 90 58" fill="none" stroke="#2c3e50" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M55 32 c-5-9 -16-5 -16 5 c0 10 16 19 16 19 s16-9 16-19 c0-10 -11-14 -16-5z" fill="#e85888"/>
  </svg>`,

  hospitalSimple: `<svg viewBox="0 0 130 110" width="122" height="104" aria-hidden="true">
    <rect x="20" y="22" width="90" height="72" fill="#e8eef2"/>
    <rect x="46" y="14" width="38" height="80" fill="#fff"/>
    <rect x="61" y="24" width="8" height="22" fill="#e53935"/><rect x="54" y="31" width="22" height="8" fill="#e53935"/>
    <rect x="56" y="68" width="18" height="26" fill="#6ea8cf"/>
  </svg>`,

  coinsMoneyBag: `<svg viewBox="0 0 135 120" width="128" height="114" aria-hidden="true">
    <ellipse cx="34" cy="96" rx="22" ry="9" fill="#f5b932"/>
    <ellipse cx="34" cy="82" rx="22" ry="9" fill="#ffd24d"/>
    <ellipse cx="34" cy="68" rx="22" ry="9" fill="#f5b932"/>
    <ellipse cx="34" cy="54" rx="22" ry="9" fill="#ffd24d"/>
    <path d="M58 96 C58 54 118 54 118 96 C118 110 58 110 58 96Z" fill="#239647"/>
    <text x="88" y="92" text-anchor="middle" fill="#ffd24d" font-weight="900" font-size="30">$</text>
  </svg>`,

  doctorNursePair: `<svg viewBox="0 0 140 110" width="132" height="104" aria-hidden="true">
    <circle cx="44" cy="36" r="18" fill="#f2bc96"/>
    <path d="M26 30 C26 12 62 12 62 30Z" fill="#3a281d"/>
    <path d="M16 106 C16 64 72 64 72 106Z" fill="#fff" stroke="#ccc"/>
    <circle cx="98" cy="38" r="18" fill="#f2bc96"/>
    <rect x="82" y="12" width="32" height="13" rx="3" fill="#fff" stroke="#d9462f"/>
    <path d="M70 106 C70 64 126 64 126 106Z" fill="#3997d4"/>
  </svg>`,

  hospitalSiren: `<svg viewBox="0 0 280 180" width="268" height="170" aria-hidden="true">
    <rect x="18" y="6" width="180" height="112" fill="#e6eaed" stroke="#88929a" stroke-width="2.5"/>
    <rect x="74" y="62" width="68" height="56" fill="#639a93"/>
    <rect x="206" y="110" width="46" height="52" rx="8" fill="#e53935"/>
    <rect x="196" y="158" width="66" height="14" fill="#37474f"/>
  </svg>`,

  ambulanceSide: `<svg viewBox="0 0 250 185" width="240" height="178" aria-hidden="true">
    <path d="M26 56 H156 L216 98 V138 H26 Z" fill="#fff" stroke="#222" stroke-width="3.5"/>
    <rect x="26" y="98" width="190" height="14" fill="#d93b2b"/>
    <polygon points="156,64 202,94 156,94" fill="#73b8d9"/>
    <circle cx="68" cy="142" r="20" fill="#333"/><circle cx="176" cy="142" r="20" fill="#333"/>
    <path d="M84 68 V88 M74 78 H94" stroke="#d93b2b" stroke-width="7"/>
  </svg>`,

  birdsPair: `<svg viewBox="0 0 60 28" width="54" height="26" aria-hidden="true">
    <ellipse cx="18" cy="18" rx="10" ry="8" fill="#f5c938"/><circle cx="24" cy="12" r="6" fill="#f5c938"/>
    <ellipse cx="44" cy="18" rx="10" ry="8" fill="#46a3d9"/><circle cx="38" cy="12" r="6" fill="#46a3d9"/>
  </svg>`,

  firstAidHand: `<svg viewBox="0 0 130 120" width="122" height="112" aria-hidden="true">
    <path d="M22 68 Q65 20 108 68 Q65 98 22 68Z" fill="#23a455"/>
    <rect x="34" y="42" width="62" height="48" rx="8" fill="#d93829"/>
    <path d="M65 54 V78 M53 66 H77" stroke="#fff" stroke-width="8"/>
  </svg>`,

  diseaseBrowser: `<svg viewBox="0 0 140 120" width="132" height="112" aria-hidden="true">
    <rect x="12" y="14" width="116" height="86" rx="8" fill="#174e8a"/>
    <rect x="20" y="34" width="100" height="58" fill="#d4ebfa"/>
    <polyline points="26,76 50,58 76,68 106,46" fill="none" stroke="#1e88e5" stroke-width="4"/>
    <circle cx="62" cy="64" r="22" fill="rgba(255,255,255,.45)" stroke="#333" stroke-width="5"/>
    <line x1="46" y1="80" x2="26" y2="108" stroke="#f57c00" stroke-width="9" stroke-linecap="round"/>
  </svg>`,

  greenCorona: `<svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
    <circle cx="60" cy="60" r="34" fill="#63b522"/>
    <circle cx="60" cy="14" r="7" fill="#63b522"/><circle cx="60" cy="106" r="7" fill="#63b522"/>
    <circle cx="14" cy="60" r="7" fill="#63b522"/><circle cx="106" cy="60" r="7" fill="#63b522"/>
    <circle cx="28" cy="28" r="7" fill="#63b522"/><circle cx="92" cy="92" r="7" fill="#63b522"/>
  </svg>`,

  hazmatWorkers: `<svg viewBox="0 0 210 155" width="198" height="148" aria-hidden="true">
    <rect x="6" y="76" width="66" height="62" rx="4" fill="#74c9aa" stroke="#333" stroke-width="2"/>
    <circle cx="106" cy="36" r="16" fill="#9fb5d9"/>
    <path d="M84 148 L92 58 H120 L128 148Z" fill="#9fb5d9"/>
    <circle cx="176" cy="34" r="16" fill="#e6f2fa"/>
    <path d="M156 148 L164 56 H188 L196 148Z" fill="#e6f2fa"/>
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
  </svg>`,

  // Page 24 Conclusion
  hillsCottageBg: `<svg viewBox="0 0 1280 720" width="1280" height="720" aria-hidden="true">
    <path d="M0 490 Q320 420 690 485 T1280 430 V720 H0Z" fill="#a8c474"/>
    <path d="M0 565 Q410 510 820 575 T1280 545 V720 H0Z" fill="#6a9243"/>
    <rect x="1140" y="545" width="90" height="74" fill="#edd8b9" opacity=".6"/>
    <polygon points="1130,545 1185,505 1240,545" fill="#e5926c" opacity=".6"/>
  </svg>`,

  greenShieldPlus: `<svg viewBox="0 0 110 120" width="108" height="118" aria-hidden="true">
    <path d="M16 16 H94 V64 C94 92 55 112 55 112 C55 112 16 92 16 64 Z" fill="#2cc26b" stroke="#181818" stroke-width="5"/>
    <path d="M55 38 V78 M35 58 H75" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
  </svg>`,

  flexingHeart: `<svg viewBox="0 0 175 115" width="168" height="110" aria-hidden="true">
    <path d="M30 62 Q10 42 26 26" fill="none" stroke="#f0c3aa" stroke-width="11" stroke-linecap="round"/>
    <path d="M145 62 Q165 42 149 26" fill="none" stroke="#f0c3aa" stroke-width="11" stroke-linecap="round"/>
    <path d="M88 32 c-14-22 -48-11 -48 14 c0 25 48 50 48 50 s48-25 48-50 c0-25 -34-36 -48-14z" fill="#e63e4a"/>
    <polyline points="56,58 72,58 79,40 89,76 98,52 106,58 120,58" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  communityGroup: `<svg viewBox="0 0 155 130" width="146" height="122" aria-hidden="true">
    <circle cx="78" cy="34" r="16" fill="#d9e3c8" stroke="#677c4e" stroke-width="4"/>
    <circle cx="36" cy="52" r="12" fill="#d9e3c8" stroke="#677c4e" stroke-width="4"/>
    <circle cx="120" cy="52" r="12" fill="#d9e3c8" stroke="#677c4e" stroke-width="4"/>
    <path d="M48 106 V70 C48 56 108 56 108 70 V106Z" fill="#d9e3c8" stroke="#677c4e" stroke-width="4"/>
    <path d="M114 82 c-6-10 -20-5 -20 6 c0 11 20 22 20 22 s20-11 20-22 c0-11 -14-16 -20-6z" fill="#90ab6c" stroke="#53683b" stroke-width="3.5"/>
  </svg>`,

  sageStetho: `<svg viewBox="0 0 150 180" width="144" height="170" aria-hidden="true">
    <path d="M32 10 V66 C32 98 84 98 84 66 V10" fill="none" stroke="#a6ba93" stroke-width="11" stroke-linecap="round"/>
    <path d="M58 92 V136 C58 166 122 166 122 114" fill="none" stroke="#a6ba93" stroke-width="10" stroke-linecap="round"/>
    <circle cx="122" cy="102" r="16" fill="#d9e3c8" stroke="#677c4e" stroke-width="5"/>
  </svg>`,

  vialSyringePills: `<svg viewBox="0 0 175 190" width="166" height="182" aria-hidden="true">
    <rect x="20" y="24" width="46" height="72" rx="8" fill="#e6f2ef" stroke="#3c4c4f" stroke-width="3"/>
    <rect x="25" y="12" width="36" height="12" fill="#df9b46" stroke="#3c4c4f" stroke-width="2.5"/>
    <g transform="translate(82,66) rotate(-35)">
      <rect x="10" y="8" width="66" height="18" fill="#d9f2ee" stroke="#3c4c4f" stroke-width="2.5"/>
    </g>
    <rect x="84" y="64" width="56" height="96" rx="8" fill="#cfd6dd" stroke="#7f8c96" stroke-width="2"/>
    <circle cx="99" cy="84" r="6" fill="#f7e2d6"/><circle cx="124" cy="84" r="6" fill="#f7e2d6"/>
    <circle cx="99" cy="110" r="6" fill="#f7e2d6"/><circle cx="124" cy="110" r="6" fill="#f7e2d6"/>
    <circle cx="99" cy="136" r="6" fill="#f7e2d6"/><circle cx="124" cy="136" r="6" fill="#f7e2d6"/>
  </svg>`,

  sparkleStar: `<svg viewBox="0 0 50 50" width="48" height="48" aria-hidden="true">
    <path d="M25 2 L31 19 L48 25 L31 31 L25 48 L19 31 L2 25 L19 19 Z" fill="#e8dcc4" stroke="#262928" stroke-width="3"/>
  </svg>`
};
