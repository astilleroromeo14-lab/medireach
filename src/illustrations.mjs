// Original inline illustrations, drawn with the brand palette.
const C = { red: "#C8102E", crim: "#8F1025", coral: "#F16B78", blush: "#FCE8EB", warm: "#FFF7F7", ink: "#252A34", skin: "#C98F6B", skin2: "#A96F52", white: "#FFFFFF" };
const svg = (vb, label, body, cls = "art") => `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;

// A student and a counselor in conversation.
export const conversation = (t) => svg("0 0 560 480", t.alt.conversation, `
  <path d="M40 440V230C40 106 147 20 280 20s240 86 240 210v210z" fill="${C.blush}"/>
  <circle cx="280" cy="168" r="84" fill="${C.white}" opacity=".7"/>
  <g fill="${C.coral}"><path d="M70 372c-30-40-24-92 4-122 20 40 24 80 8 122z"/><path d="M82 372c4-52 30-78 62-84-2 42-24 70-54 86z" opacity=".65"/></g>
  <path d="M58 366h52l-7 62H65z" fill="${C.crim}"/>
  <!-- student -->
  <path d="M120 262c-14 0-22 10-22 24v108h118v-18h-88V286c0-14 0-24-8-24z" fill="${C.ink}"/>
  <path d="M132 394v44M206 394v44" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
  <path d="M142 362c0-14 10-22 24-22h66c16 0 24 10 22 26l-8 66h-26v-50h-54c-16 0-24-8-24-20z" fill="${C.crim}"/>
  <path d="M228 430h30c8 0 12 6 12 12h-44z" fill="${C.ink}"/>
  <path d="M138 350c-4-52 2-112 46-112s54 46 52 112z" fill="${C.red}"/>
  <path d="M170 280c4 30 18 48 52 46" fill="none" stroke="${C.crim}" stroke-width="20" stroke-linecap="round"/>
  <circle cx="226" cy="326" r="11" fill="${C.skin}"/>
  <rect x="180" y="214" width="20" height="30" rx="9" fill="${C.skin}"/>
  <circle cx="196" cy="196" r="34" fill="${C.skin}"/>
  <path d="M160 214c-12-44 12-62 40-60 24 0 36 16 32 34-18 2-36-6-44-18-4 20-10 34-28 44z" fill="${C.ink}"/>
  <!-- counselor -->
  <path d="M440 262c14 0 22 10 22 24v108H344v-18h88V286c0-14 0-24 8-24z" fill="${C.ink}"/>
  <path d="M428 394v44M354 394v44" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
  <path d="M418 362c0-14-10-22-24-22h-66c-16 0-24 10-22 26l8 66h26v-50h54c16 0 24-8 24-20z" fill="${C.ink}"/>
  <path d="M332 430h-30c-8 0-12 6-12 12h44z" fill="${C.crim}"/>
  <path d="M422 350c4-52-2-112-46-112s-54 46-52 112z" fill="${C.white}"/>
  <path d="M392 280c-4 30-18 44-50 40" fill="none" stroke="${C.warm}" stroke-width="20" stroke-linecap="round"/>
  <circle cx="336" cy="320" r="11" fill="${C.skin2}"/>
  <path d="M318 300l-14 34 30 6 12-32z" fill="${C.coral}"/>
  <rect x="360" y="214" width="20" height="30" rx="9" fill="${C.skin2}"/>
  <circle cx="364" cy="196" r="34" fill="${C.skin2}"/>
  <circle cx="398" cy="170" r="19" fill="${C.ink}"/>
  <path d="M330 190c0-26 18-38 40-36 24 2 36 22 30 52-14-4-22-18-24-30-12 10-28 16-46 14z" fill="${C.ink}"/>
  <!-- speech -->
  <g><rect x="206" y="92" width="100" height="52" rx="26" fill="${C.white}"/><path d="M222 138l-6 20 24-16z" fill="${C.white}"/><g fill="${C.red}"><circle cx="234" cy="118" r="5"/><circle cx="256" cy="118" r="5"/><circle cx="278" cy="118" r="5"/></g></g>
  <g><rect x="296" y="120" width="82" height="42" rx="21" fill="${C.red}"/><path d="M362 156l6 18-24-14z" fill="${C.red}"/><path d="M318 141h38" stroke="${C.white}" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M24 442h512" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`);

// A path with stations leading from a campus to a care centre.
export const route = (t) => svg("0 0 520 360", t.alt.route, `
  <rect width="520" height="360" rx="28" fill="${C.blush}"/>
  <path d="M92 270C160 330 250 300 240 220S300 90 420 130" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 16"/>
  <g transform="translate(40 150)"><path d="M0 42L58 6l58 36v8H0z" fill="${C.crim}"/><rect x="8" y="50" width="100" height="66" fill="${C.white}"/><g fill="${C.coral}"><rect x="18" y="62" width="14" height="42"/><rect x="42" y="62" width="14" height="42"/><rect x="66" y="62" width="14" height="42"/><rect x="90" y="62" width="10" height="42"/></g><rect y="116" width="116" height="8" fill="${C.ink}"/></g>
  <g transform="translate(372 66)"><rect width="104" height="112" rx="10" fill="${C.white}"/><path d="M-8 6h120" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/><g fill="${C.blush}"><rect x="16" y="26" width="28" height="22" rx="4"/><rect x="60" y="26" width="28" height="22" rx="4"/><rect x="16" y="58" width="28" height="22" rx="4"/><rect x="60" y="58" width="28" height="22" rx="4"/></g><path d="M38 112V94a14 14 0 0128 0v18z" fill="${C.red}"/></g>
  <g fill="${C.white}" stroke="${C.red}" stroke-width="7"><circle cx="168" cy="304" r="13"/><circle cx="240" cy="218" r="13"/><circle cx="310" cy="128" r="13"/></g>`);

// Connected circles: the referral network.
export const network = (t) => svg("0 0 520 400", t.alt.network, `
  <rect width="520" height="400" rx="28" fill="${C.blush}"/>
  <g stroke="${C.coral}" stroke-width="3" fill="none"><path d="M260 200L120 100M260 200L400 100M260 200L120 300M260 200L400 300"/><circle cx="260" cy="200" r="104" stroke-dasharray="2 12" stroke-linecap="round"/></g>
  <circle cx="260" cy="200" r="52" fill="${C.red}"/>
  <g fill="none" stroke="${C.white}" stroke-width="6" stroke-linecap="round"><circle cx="260" cy="186" r="11"/><path d="M238 224c3-30 41-30 44 0"/></g>
  ${[[120,100],[400,100],[120,300],[400,300]].map(([x,y], i) => `<rect x="${x-78}" y="${y-26}" width="156" height="52" rx="26" fill="${C.white}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="600" font-size="18" fill="${C.ink}">${t.alt.networkLabels[i]}</text>`).join("")}`);
