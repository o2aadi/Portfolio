// Crisp 2D SVG illustrations for Pip the Harvest Sprout (rigged for GSAP / HyperFrames 2D character acting) & 2-tone UI icons

export const MASCOTS = {
  // Screen 01, 04, 08: Brand mark (rigged for subtle GSAP character motion)
  logoMark: (size = 64) => `
    <svg class="pip-svg rig-logo-svg" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="overflow:visible;" aria-hidden="true">
      <g class="rig-character">
        <g class="rig-leaves">
          <path class="rig-leaf-r" d="M32 18C32 10 39 5 46 6C46 13 40 19 32 18Z" fill="#217A4B"/>
          <path class="rig-leaf-l" d="M32 18C32 11 25 7 19 9C19 15 25 20 32 18Z" fill="#3B9C66"/>
        </g>
        <circle class="rig-body" cx="32" cy="38" r="19" fill="#F26419"/>
        <g class="rig-face">
          <path class="rig-eye-l" d="M24 35C24 37 25.5 38.5 27.5 38.5C29.5 38.5 31 37 31 35" stroke="#1C1B18" stroke-width="2.4" stroke-linecap="round"/>
          <path class="rig-eye-r" d="M33 35C33 37 34.5 38.5 36.5 38.5C38.5 38.5 40 37 40 35" stroke="#1C1B18" stroke-width="2.4" stroke-linecap="round"/>
          <path class="rig-mouth" d="M26 43.5C28.5 46.2 35.5 46.2 38 43.5" stroke="#1C1B18" stroke-width="2.4" stroke-linecap="round"/>
        </g>
      </g>
    </svg>
  `,

  // Screen 02: Rigged 2D Pip dome rising behind wooden crate
  risingDome: () => `
    <svg class="pip-svg" width="393" height="360" viewBox="0 0 393 360" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Pip the Harvest Sprout rising calmly from a wooden crate">
      <g class="rig-sparkles">
        <path class="rig-sparkle-a" d="M98 44L103 58L117 63L103 68L98 82L93 68L79 63L93 58L98 44Z" fill="#FFB81C"/>
        <circle class="rig-sparkle-b" cx="132" cy="86" r="5.5" fill="#F26419" opacity="0.5"/>
        <rect class="rig-sparkle-c" x="292" y="74" width="12" height="12" rx="2.5" transform="rotate(45 292 74)" fill="#FFB81C"/>
      </g>
      <path d="M-20 265C20 220 90 230 120 255C155 235 215 245 235 268C280 235 355 240 415 272V360H-20V265Z" fill="#EDF6F0"/>
      <g class="rig-dome-body">
        <g class="rig-leaves">
          <path class="rig-leaf-r" d="M196 116C196 86 226 65 256 72C255 98 228 122 196 116Z" fill="#217A4B"/>
          <path class="rig-leaf-l" d="M196 116C196 90 169 72 142 79C144 103 168 122 196 116Z" fill="#3B9C66"/>
        </g>
        <ellipse cx="196.5" cy="275" rx="176" ry="164" fill="#F26419"/>
        <g class="rig-face">
          <path d="M158 178C160 189 178 189 180 178" stroke="#1C1B18" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M213 178C215 189 233 189 235 178" stroke="#1C1B18" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M167 210C181 224 212 224 226 210" stroke="#1C1B18" stroke-width="5.5" stroke-linecap="round"/>
          <ellipse cx="144" cy="198" rx="14" ry="8" fill="#FADCD0" opacity="0.5"/>
          <ellipse cx="249" cy="198" rx="14" ry="8" fill="#FADCD0" opacity="0.5"/>
        </g>
      </g>
      <rect x="28" y="294" width="337" height="72" rx="14" fill="#D4A373"/>
      <rect x="28" y="294" width="337" height="22" rx="8" fill="#E3B98B"/>
      <line x1="28" y1="328" x2="365" y2="328" stroke="#B68352" stroke-width="3"/>
    </svg>
  `,

  // Screen 05: Rigged 2D Full-body Pip standing in sunny orchard holding harvest tote
  welcomeTote: () => `
    <svg class="pip-svg" width="340" height="264" viewBox="0 0 340 264" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="2D Pip holding a harvest basket in a sunny orchard">
      <!-- Ambient Sun & Clouds -->
      <circle class="rig-sun" cx="268" cy="64" r="24" fill="#FFB81C"/>
      <path class="rig-cloud-l" d="M16 108C16 92 30 81 46 84C52 68 74 64 88 76C102 76 114 88 114 102V112H16V108Z" fill="#FFFFFF"/>
      <path class="rig-cloud-r" d="M210 114C210 101 221 93 233 95C239 84 256 83 265 92C275 93 282 102 282 112V118H210V114Z" fill="#FFFFFF"/>
      <!-- Citrus Trees -->
      <rect x="44" y="180" width="6" height="58" rx="3" fill="#B5835A"/>
      <circle cx="47" cy="164" r="24" fill="#217A4B"/>
      <circle cx="40" cy="160" r="4" fill="#FFB81C"/>
      <circle cx="54" cy="170" r="4" fill="#FFB81C"/>
      <rect x="286" y="190" width="5" height="46" rx="2.5" fill="#B5835A"/>
      <circle cx="288.5" cy="178" r="18" fill="#3B9C66"/>
      <circle cx="292" cy="174" r="3.5" fill="#F26419"/>
      <!-- Ground Shadow -->
      <ellipse class="rig-shadow" cx="170" cy="244" rx="68" ry="11" fill="#E4DDD0"/>
      <!-- Whole Pip Character Rig -->
      <g class="rig-character">
        <!-- Legs & Boots -->
        <rect x="145" y="194" width="16" height="32" rx="8" fill="#D95312"/>
        <rect x="179" y="194" width="16" height="32" rx="8" fill="#D95312"/>
        <path d="M132 230C132 222 140 218 154 218H164V240H138C134 240 132 236 132 230Z" fill="#164A32"/>
        <path d="M176 218H186C200 218 208 222 208 230C208 236 206 240 202 240H176V218Z" fill="#164A32"/>
        <!-- Left Arm + Basket (Follow-through offset) -->
        <g class="rig-arm-l">
          <path d="M116 140C96 148 92 172 104 184" stroke="#F26419" stroke-width="16" stroke-linecap="round"/>
          <g class="rig-basket">
            <rect x="76" y="174" width="44" height="34" rx="8" fill="#D4A373"/>
            <path d="M84 174C84 160 112 160 112 174" stroke="#A67449" stroke-width="4" stroke-linecap="round"/>
            <circle cx="91" cy="171" r="7" fill="#C44536"/>
            <circle cx="104" cy="172" r="6" fill="#217A4B"/>
          </g>
        </g>
        <!-- Right Waving Arm -->
        <g class="rig-arm-r">
          <path d="M224 140C246 128 256 104 248 90" stroke="#F26419" stroke-width="16" stroke-linecap="round"/>
        </g>
        <!-- Sprout Leaves Crown -->
        <g class="rig-leaves">
          <path class="rig-leaf-r" d="M170 66C170 40 196 26 218 32C216 54 196 70 170 66Z" fill="#217A4B"/>
          <path class="rig-leaf-l" d="M170 66C170 44 148 31 128 38C130 57 148 70 170 66Z" fill="#3B9C66"/>
        </g>
        <!-- Pip Body + Apron + Face -->
        <g class="rig-body">
          <path d="M110 136C110 90 136 64 170 64C204 64 230 90 230 136C230 182 206 206 170 206C134 206 110 182 110 136Z" fill="#F26419"/>
          <path d="M132 150H208V192C208 199 191 206 170 206C149 206 132 199 132 192V150Z" fill="#FAF7F2"/>
          <rect x="155" y="164" width="30" height="22" rx="6" fill="#F3EDE3"/>
          <g class="rig-face">
            <ellipse class="rig-eye-l" cx="147" cy="110" rx="4.5" ry="4.5" fill="#1C1B18"/>
            <ellipse class="rig-eye-r" cx="193" cy="110" rx="4.5" ry="4.5" fill="#1C1B18"/>
            <ellipse cx="136" cy="120" rx="8" ry="4.5" fill="#FADCD0" opacity="0.65"/>
            <ellipse cx="204" cy="120" rx="8" ry="4.5" fill="#FADCD0" opacity="0.65"/>
            <path class="rig-mouth" d="M153 126C160 139 180 139 187 126Z" fill="#1C1B18"/>
            <path d="M162 133C167 130 173 130 178 133C174 137 166 137 162 133Z" fill="#FADCD0"/>
          </g>
        </g>
      </g>
    </svg>
  `,

  // Screen 11: Sunrise Trial Header Pip (cleared below Dynamic Island 54pt)
  sunriseTrial: () => `
    <svg width="393" height="192" viewBox="0 0 393 192" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="393" height="192" fill="#FFF3D6"/>
      <circle cx="196.5" cy="144" r="88" fill="#FFE29A"/>
      <circle cx="196.5" cy="144" r="68" fill="#FFFFFF"/>
      <path d="M196 74C196 58 212 48 226 52C224 66 212 77 196 74Z" fill="#217A4B"/>
      <path d="M196 74C196 60 182 51 169 55C171 67 182 77 196 74Z" fill="#3B9C66"/>
      <circle cx="196.5" cy="136" r="56" fill="#F26419"/>
      <path d="M179 120C180 126 190 126 191 120" stroke="#1C1B18" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M202 120C203 126 213 126 214 120" stroke="#1C1B18" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M184 136C190 143 203 143 209 136" stroke="#1C1B18" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M0 172C90 148 290 148 393 172V192H0V172Z" fill="#FAF7F2"/>
    </svg>
  `,

  // Screen 12: Rigged 2D Winking Pip with Peach Notification Card
  winkAlert: () => `
    <svg class="pip-svg" width="310" height="244" viewBox="0 0 310 244" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="2D Pip winking at a delivery notification card">
      <g class="rig-rays">
        <rect x="242" y="18" width="6" height="18" rx="3" fill="#164A32"/>
        <rect x="264" y="26" width="6" height="18" rx="3" transform="rotate(35 264 26)" fill="#164A32"/>
        <rect x="275" y="52" width="18" height="6" rx="3" fill="#164A32"/>
      </g>
      <g class="rig-character">
        <g class="rig-leaves">
          <path class="rig-leaf-r" d="M148 56C148 34 168 22 186 27C184 44 168 58 148 56Z" fill="#217A4B"/>
          <path class="rig-leaf-l" d="M148 56C148 38 130 27 114 33C116 48 130 58 148 56Z" fill="#3B9C66"/>
        </g>
        <circle cx="150" cy="144" r="88" fill="#FFB81C"/>
        <path d="M120 156C124 166 142 166 146 156" stroke="#1C1B18" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="174" cy="146" r="16" fill="#FFFFFF"/>
        <circle class="rig-pupil" cx="178" cy="138" r="8" fill="#1C1B18"/>
        <path d="M134 182C146 193 170 191 180 179" stroke="#1C1B18" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <g class="rig-alert-card" filter="url(#cardShadow)">
        <rect x="148" y="42" width="128" height="64" rx="18" fill="#FADCD0"/>
        <circle cx="178" cy="74" r="16" fill="#F26419"/>
        <path d="M178 65V74L184 78" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="204" y="64" width="54" height="8" rx="4" fill="#E89A82"/>
        <rect x="204" y="79" width="36" height="8" rx="4" fill="#E89A82"/>
      </g>
      <path class="rig-cloud-l" d="M40 198C40 186 50 178 62 180C66 170 80 170 86 178C94 179 100 186 100 194V202H40V198Z" fill="#FFFFFF"/>
      <defs>
        <filter id="cardShadow" x="136" y="34" width="152" height="88" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#1C1B18" flood-opacity="0.10"/>
        </filter>
      </defs>
    </svg>
  `,

  // Screen 13: Rigged 2D Celebration Pip + Golden Harvest Seal (2D Only)
  celebrate: () => `
    <svg class="pip-svg" width="220" height="196" viewBox="0 0 220 196" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="2D Pip celebrating with golden harvest checkmark">
      <!-- Orbiting Sparkles -->
      <g class="rig-sparkles">
        <path class="rig-sparkle-a" d="M182 26L186 36L196 40L186 44L182 54L178 44L168 40L178 36L182 26Z" fill="#FFB81C"/>
        <path class="rig-sparkle-b" d="M36 42L39 50L47 53L39 56L36 64L33 56L25 53L33 50L36 42Z" fill="#FADCD0"/>
        <circle class="rig-sparkle-c" cx="188" cy="144" r="6" fill="#F26419"/>
        <circle cx="34" cy="138" r="4.5" fill="#9EE2B9"/>
      </g>
      <!-- Outer Halo -->
      <circle class="rig-halo" cx="110" cy="108" r="76" fill="rgba(255, 184, 28, 0.18)"/>
      <!-- Pip Character Celebrating -->
      <g class="rig-character">
        <g class="rig-leaves">
          <path class="rig-leaf-r" d="M110 44C110 24 130 14 146 19C144 35 128 46 110 44Z" fill="#3B9C66"/>
          <path class="rig-leaf-l" d="M110 44C110 26 92 17 76 23C78 37 92 46 110 44Z" fill="#9EE2B9"/>
        </g>
        <!-- Raised cheering arms -->
        <path class="rig-arm-l" d="M62 112C44 96 42 74 52 62" stroke="#F26419" stroke-width="13" stroke-linecap="round"/>
        <path class="rig-arm-r" d="M158 112C176 96 178 74 168 62" stroke="#F26419" stroke-width="13" stroke-linecap="round"/>
        <!-- Orange Body -->
        <circle cx="110" cy="108" r="58" fill="#F26419"/>
        <!-- Peaceful Happy Eyes & Cheering Smile -->
        <path d="M84 96C87 104 97 104 100 96" stroke="#1C1B18" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M120 96C123 104 133 104 136 96" stroke="#1C1B18" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M94 114C102 126 118 126 126 114Z" fill="#1C1B18"/>
        <ellipse cx="78" cy="108" rx="8" ry="4.5" fill="#FADCD0" opacity="0.6"/>
        <ellipse cx="142" cy="108" rx="8" ry="4.5" fill="#FADCD0" opacity="0.6"/>
        <!-- Golden Seal Badge held on chest -->
        <g class="rig-badge">
          <circle cx="110" cy="154" r="26" fill="#FFB81C" stroke="#FAF7F2" stroke-width="3"/>
          <path class="rig-check-path" d="M98 154L106 162L123 145" stroke="#164A32" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
    </svg>
  `
};

export const ICONS = {
  back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  checkWhite: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  checkGreen: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#217A4B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
  lock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>`,
  bell: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  apple: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#1C1B18"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>`,
  google: `<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.74 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-8.97z"/><path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.14H1.03v3.14C3.04 21.17 7.2 24 12 24z"/><path fill="#FBBC05" d="M5.03 14.03c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.17H1.03C.37 7.5 0 9.01 0 11.67s.37 4.17 1.03 5.5l4-3.14z"/><path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.2 0 3.04 2.83 1.03 6.83l4 3.14c.98-2.95 3.73-5.22 6.97-5.22z"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  sliders: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.5" fill="#FAF7F2"/><circle cx="15" cy="17" r="2.5" fill="#FAF7F2"/></svg>`,
  swap: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>`,
  heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
  box: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-4-9 4v8l9 4 9-4V8z"/><path d="M3 8l9 4 9-4"/><path d="M12 12v8"/></svg>`,
  store: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/><path d="M5 12v8h14v-8"/></svg>`,
  book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
  leaf: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
};

export const DIET_ICONS = {
  omnivore: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#FFF3D6"/><path d="M9 15c0-3 2.5-6 5-6s5 3 5 6-2 5-5 5-5-2-5-5z" fill="#F26419"/><path d="M14 9c0-2 1.8-3.5 3.5-3.5 0 1.8-1.5 3.5-3.5 3.5z" fill="#217A4B"/></svg>`,
  plant: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#EDF6F0"/><path d="M14 21V11M14 14c-3.5 0-5.5-2.2-5.5-5 3.5 0 5.5 2 5.5 5zM14 16c3.5 0 5.5-2.2 5.5-5-3.5 0-5.5 2-5.5 5z" stroke="#217A4B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  glutenFree: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#FFF3D6"/><path d="M14 7v14M10.5 11.5L14 14l3.5-2.5M10.5 15.5L14 18l3.5-2.5" stroke="#B68352" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="20" x2="20" y2="8" stroke="#C44536" stroke-width="2" stroke-linecap="round"/></svg>`,
  baker: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#FADCD0"/><path d="M7.5 16.5c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6v2H7.5v-2z" fill="#D4A373"/><path d="M11 12.5l1.5 2.5M15.5 12.5l1.5 2.5" stroke="#FAF7F2" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  pantry: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#F3EDE3"/><rect x="9.5" y="10" width="9" height="11" rx="2.5" fill="#FFB81C"/><rect x="10.5" y="7.5" width="7" height="2.5" rx="1" fill="#164A32"/></svg>`,
  dairyFree: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#EDF6F0"/><path d="M14 7.5c2.8 3.6 4.5 6.2 4.5 8.5a4.5 4.5 0 11-9 0c0-2.3 1.7-4.9 4.5-8.5z" fill="#FFFFFF" stroke="#164A32" stroke-width="1.8"/></svg>`
};
