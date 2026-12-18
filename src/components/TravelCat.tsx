import { useEffect, useRef } from 'react';

/*
  The homepage cat, driven by scroll, travelling across sections.
  At the top it sits on the hero chair. Scrolling down, it crouches, leaps to the
  floor, walks the path from Oendrila's sketch and ends on top of the Superatom card, where it
  sits. Scrolling back up plays it all in reverse.

  Start and end points come from two anchors in the page:
    [data-cat-anchor="chair"]  (an invisible box in the hero, sized like the cat)
    [data-cat-anchor="card"]   (the Superatom image card)
  Sizes are in multiples of the cat's own height, so it works on desktop and mobile.
  Reduced motion: the cat stays on the chair.
*/

const SHADE = '#D99C66';
const OR = '#EDB07A', DK = '#D5864C', CR = '#FBF1E4', PK = '#F0A3A8', PU = '#2B2420', WH = '#A8927C';
const BODY = 'M-13.7 -15.4 C-14.2 -18.8 -10.6 -20.1 -6 -19.9 C-1.5 -19.7 2.6 -19.5 5.8 -20.1 C8 -20.6 9.8 -21.8 11.2 -23 L14.8 -18.6 C13.5 -16.8 12.4 -14.6 11.6 -12.4 C10.9 -10.5 9 -9.4 6 -9.2 C2 -9 -2 -9.3 -5 -9.9 C-8.6 -10.7 -13.1 -11.6 -13.7 -15.4Z';
type Leg = { id: string; hx: number; hy: number; near: boolean; front: boolean; off: number };
// off: where in the walk cycle each foot is (a real cat's order: back, then front on the same side)
const LEGS: Leg[] = [
    { id: 'FF', hx: 7.6, hy: -12, near: false, front: true, off: 0.75 },
    { id: 'BF', hx: -8.8, hy: -12, near: false, front: false, off: 0.5 },
    { id: 'FN', hx: 7.6, hy: -12, near: true, front: true, off: 0.25 },
    { id: 'BN', hx: -8.8, hy: -12, near: true, front: false, off: 0 },
];
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const prog = (t: number, s: number, d: number) => clamp((t - s) / d);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const inOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

// each leg is one soft, tapered shape drawn every frame from its joint positions (see pose), plus a rounded paw
const legSVG = (l: Leg) => {
    const sock = l.near ? '#F8ECDA' : '#E6D3B9', fur = l.near ? OR : SHADE;
    const fill = l.front ? sock : `url(#tc-lg-${l.id})`;
    return `<g data-leg="${l.id}">${l.front ? '' : `<linearGradient id="tc-lg-${l.id}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${fur}"/><stop offset=".5" stop-color="${fur}"/><stop offset=".78" stop-color="${sock}"/></linearGradient>`}
    <path data-shape fill="${fill}" stroke="${l.front ? sock : fill}" stroke-width=".5" stroke-linejoin="round"/>
    <ellipse data-paw rx="1.45" ry=".9" fill="${l.near ? '#FFFBF4' : '#EADBC4'}"/></g>`;
};
const tail = (d: string, attr: string) => `<g ${attr}><path d="${d}" fill="none" stroke="${OR}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${CR}" stroke-width="2.2" stroke-dasharray="1.3 2.4" stroke-dashoffset="-1.5" opacity=".8"/></g>`;

const WHEAD = 'M9.6 -19.5 C9.4 -22.6 11.8 -24.5 14.4 -24.3 C16.6 -24.1 18.1 -22.7 18.8 -21 C19.9 -20.4 20.9 -19.5 20.9 -18.6 C20.9 -17.6 19.8 -16.9 18.5 -16.7 C17 -15.4 14.6 -15 12.6 -15.6 C10.8 -16.2 9.7 -17.6 9.6 -19.5Z';
const LINE = '#9A5B3C';
const WALK = (uid: string) => `<defs><clipPath id="${uid}-cb"><path d="${BODY}"/></clipPath><clipPath id="tc-wh"><path d="${WHEAD}"/></clipPath></defs>
<g data-wbody>
  ${legSVG(LEGS[0])}${legSVG(LEGS[1])}
  ${tail('M-12.6 -17.4 C-15.6 -18.6 -17.8 -22.4 -18 -27 C-18.1 -29.6 -16.9 -31.3 -15.2 -30.8', 'data-wtail')}
  <path d="${BODY}" fill="url(#tc-fur)"/>
  <g clip-path="url(#${uid}-cb)" stroke="${DK}" stroke-width="1.15" stroke-linecap="round" fill="none"><g opacity=".55">
    <path d="M-9.4 -18.6 Q-8.2 -15.8 -9.8 -13.2"/><path d="M-5.4 -19.4 Q-4.2 -16.4 -5.8 -13.8"/>
    <path d="M-1.4 -19.4 Q-.2 -16.6 -1.8 -14.2"/><path d="M2.6 -19 Q3.6 -16.8 2.4 -14.8"/></g>
    <path d="M15 -19 C13.6 -17 12.4 -14.6 11.6 -12.4 C10.9 -10.5 9.4 -9.6 7.4 -9.3 C7.6 -13 9.6 -16.6 12.6 -19.6Z" fill="${CR}" stroke="none"/><ellipse cx="0" cy="-9.8" rx="9.5" ry="1.5" fill="${CR}" stroke="none"/>
  </g>
  <g data-whead>
  <g transform="translate(.4 -2.2) translate(10.6 -16.6) scale(1.08) translate(-10.6 16.6)">
    <path d="M13.6 -22.6 C13.4 -25.4 14.1 -27.8 14.7 -28.5 C16.1 -27.3 17.5 -25.3 18 -23.4Z" fill="${SHADE}"/>
    <path d="M11 -22.4 C10.5 -25.6 11.2 -28.8 11.9 -29.6 C13.6 -28.2 15.3 -25.9 15.9 -23.7Z" fill="url(#tc-fur)"/>
    <path d="M11.8 -23.3 C11.6 -25.6 12 -27.5 12.3 -28.1 C13.4 -27 14.5 -25.5 14.9 -24.1Z" fill="${PK}"/>
    <path d="${WHEAD}" fill="url(#tc-fur)"/>
    <g clip-path="url(#tc-wh)">
      <path d="M17.7 -24.6 C18.1 -22.6 17.9 -20.6 17.1 -19.2 C16.3 -17.8 15.2 -16.7 13.8 -15.7 L23 -13 L23 -24.6Z" fill="url(#tc-cream)"/>
      <path d="M12.6 -24.6 l.6 2 M14 -24.8 l.3 1.8" stroke="${DK}" stroke-width=".7" stroke-linecap="round" opacity=".7"/>
    </g>
    <path d="M12.2 -15.9 C14.4 -15.1 16.8 -15.5 18.5 -16.7" fill="none" stroke="${SHADE}" stroke-width=".45" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="19.3" cy="-17.75" rx="1.75" ry="1.4" fill="#FFFDF8"/>
    <ellipse cx="20.55" cy="-18.75" rx=".7" ry=".55" fill="${PK}"/>
    <path d="M20.6 -18.2 q-.2 .8 -1 1 M19.6 -17.2 q-.7 .5 -1.5 .2" fill="none" stroke="${LINE}" stroke-width=".22" stroke-linecap="round"/>
    <ellipse cx="15.8" cy="-20.8" rx="1.05" ry="1.3" fill="url(#tc-eye)" stroke="#6E7230" stroke-width=".16"/>
    <ellipse data-pup cx="16.05" cy="-20.75" rx=".42" ry="1.02" fill="${PU}"/><circle cx="15.55" cy="-21.3" r=".3" fill="#fff"/>
    <path d="M14.6 -21.8 Q15.8 -22.8 17 -21.9" fill="none" stroke="${LINE}" stroke-width=".24" stroke-linecap="round"/>
    <circle cx="18.5" cy="-17.75" r=".1" fill="${WH}"/><circle cx="18" cy="-17.35" r=".1" fill="${WH}"/><circle cx="18.6" cy="-17.2" r=".1" fill="${WH}"/>
    <path d="M18.3 -17.7 Q16.2 -17.9 13.9 -17.2 M18.2 -17.4 Q16.2 -17 14.2 -15.7 M18.3 -17.1 Q17 -16 15.6 -14.4" fill="none" stroke="${WH}" stroke-width=".2" stroke-linecap="round"/>
  </g>
  </g>
  ${legSVG(LEGS[2])}${legSVG(LEGS[3])}
</g>`;



/* Seen from above: used whenever the cat is heading up or down the page, and in the
   middle of a turn. It points along the path, so a turn reads as the cat walking round
   a bend instead of flipping like paper. Drawn heading right (+x), centred on 0,0. */
const TOP_BODY = 'M-10.5 0 C-10.5 -4.4 -7 -5.4 -3.5 -5 C0 -4.6 4 -4.6 7.5 -4 C9.8 -3.5 10.8 -1.8 10.8 0 C10.8 1.8 9.8 3.5 7.5 4 C4 4.6 0 4.6 -3.5 5 C-7 5.4 -10.5 4.4 -10.5 0Z';
const TOP_EAR = `<path d="M10.3 -3 L11 -6.6 L13.3 -3.5Z" fill="${OR}" stroke="${OR}" stroke-width=".6" stroke-linejoin="round"/><path d="M11 -3.7 L11.3 -5.6 L12.5 -3.9Z" fill="${PK}"/>`;
const TOP = `<defs><clipPath id="tc-tb"><path d="${TOP_BODY}"/></clipPath></defs>
  <g data-ttail>
    <path d="M-9.5 0 C-13 0 -16.5 1 -21 0" fill="none" stroke="${OR}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-9.5 0 C-13 0 -16.5 1 -21 0" fill="none" stroke="${CR}" stroke-width="2.4" stroke-dasharray="1.2 2.2" stroke-dashoffset="-2.4" opacity=".8"/>
  </g>
  <ellipse data-tp="HL" cx="-6.6" cy="-4.5" rx="1.9" ry="1.15" fill="${CR}"/><ellipse data-tp="HR" cx="-6.6" cy="4.5" rx="1.9" ry="1.15" fill="${CR}"/>
  <ellipse data-tp="FL" cx="6.2" cy="-4" rx="1.9" ry="1.15" fill="${CR}"/><ellipse data-tp="FR" cx="6.2" cy="4" rx="1.9" ry="1.15" fill="${CR}"/>
  <path d="${TOP_BODY}" fill="url(#tc-fur)"/>
  <g clip-path="url(#tc-tb)" stroke="${DK}" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".55">
    <path d="M-7 -6 Q-6.2 0 -7 6"/><path d="M-3.4 -6 Q-2.6 0 -3.4 6"/><path d="M.2 -6 Q1 0 .2 6"/><path d="M3.8 -6 Q4.6 0 3.8 6"/>
  </g>
  <g data-thead>
    ${TOP_EAR}<g transform="scale(1 -1)">${TOP_EAR}</g>
    <path d="M9 0 C9 -3.4 11.4 -4.3 13.4 -3.6 C15.4 -2.9 17.2 -1.4 17.4 0 C17.2 1.4 15.4 2.9 13.4 3.6 C11.4 4.3 9 3.4 9 0Z" fill="url(#tc-fur)"/>
    <path d="M10.4 -1 l1.6 .3 M10.2 0 h1.7 M10.4 1 l1.6 -.3" stroke="${DK}" stroke-width=".7" stroke-linecap="round" opacity=".7"/>
    <path d="M13.2 0 C14.6 -1.1 16.6 -1.2 17.4 0 C16.6 1.2 14.6 1.1 13.2 0Z" fill="${CR}"/>
    <ellipse cx="17.2" cy="0" rx=".55" ry=".7" fill="${PK}"/>
    <path d="M16 -1.2 Q15.9 -3.2 14.6 -5 M16.2 -1.2 Q16.6 -3 16.4 -4.8 M15.8 -1.2 Q14.8 -2.8 13.2 -4.2 M16 1.2 Q15.9 3.2 14.6 5 M16.2 1.2 Q16.6 3 16.4 4.8 M15.8 1.2 Q14.8 2.8 13.2 4.2" fill="none" stroke="${WH}" stroke-width=".2" stroke-linecap="round"/>
  </g>`;

/* Shared shading: soft light from the top left gives the flat shapes some volume. */
const LT = '#F8CC9C', SH = '#D2915A', LN = '#9A5B3C';
const DEFS = `<defs>
  <radialGradient id="tc-fur" cx="34%" cy="24%" r="80%"><stop offset="0" stop-color="${LT}"/><stop offset=".5" stop-color="${OR}"/><stop offset="1" stop-color="${SH}"/></radialGradient>
  <radialGradient id="tc-cream" cx="40%" cy="25%" r="85%"><stop offset="0" stop-color="#FFFBF4"/><stop offset="1" stop-color="#EFDCC3"/></radialGradient>
  <radialGradient id="tc-eye" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#DADB94"/><stop offset="1" stop-color="#9DA24C"/></radialGradient>
  <filter id="tc-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".55"/></filter>
  <clipPath id="tc-sb"><path d="M-5 -.6 C-7.2 -6 -5.6 -13.2 -3 -16.6 L3 -16.6 C5.6 -13.2 7.2 -6 5 -.6Z"/><ellipse cx="-4.3" cy="-3.8" rx="3.8" ry="3.9"/><ellipse cx="4.3" cy="-3.8" rx="3.8" ry="3.9"/></clipPath>
  <clipPath id="tc-sh"><path d="M0 -26.4 C2.9 -26.4 5.3 -25.2 5.7 -23 C5.9 -21 4.6 -18.9 2.9 -17 C2 -16 1 -15.5 0 -15.5 C-1 -15.5 -2 -16 -2.9 -17 C-4.6 -18.9 -5.9 -21 -5.7 -23 C-5.3 -25.2 -2.9 -26.4 0 -26.4Z"/></clipPath>
</defs>`;

const EAR = `<path d="M-6 -21.6 C-6.7 -25.6 -6.1 -29 -5.5 -29.8 C-3.8 -28.6 -1.7 -26.3 -.8 -24.6Z" fill="url(#tc-fur)"/>
  <path d="M-5.3 -22.8 C-5.7 -25.4 -5.45 -27.6 -5.15 -28.3 C-4 -27.3 -2.7 -25.8 -2 -24.6Z" fill="${PK}"/>
  <path d="M-4.9 -23.4 l.3 -2.2 M-4.1 -23.9 l.5 -1.6" stroke="${CR}" stroke-width=".3" stroke-linecap="round"/>`;
const EYE = (x: number) => `<ellipse cx="${x}" cy="-21.5" rx="1.38" ry="1.52" fill="url(#tc-eye)" stroke="#6E7230" stroke-width=".16"/>
    <ellipse data-pup cx="${x}" cy="-21.45" rx=".4" ry="1.12" fill="${PU}"/>
    <circle cx="${x - 0.42}" cy="-22.05" r=".34" fill="#fff"/><circle cx="${x + 0.38}" cy="-20.95" r=".16" fill="#fff" opacity=".8"/>`;

const SIT = `${DEFS}<g data-sbody>
  <ellipse cx=".6" cy="-.1" rx="8" ry="1.2" fill="#3A2A1A" opacity=".28" filter="url(#tc-soft)"/>
  <g class="sitting-cat__tail" data-stail>
    <path d="M4.2 -1.5 C11.3 -.9 12.9 -7 10 -11.5" fill="none" stroke="${SH}" stroke-width="3" stroke-linecap="round"/>
    <path d="M4.2 -1.7 C11.1 -1.2 12.6 -7 9.9 -11.4" fill="none" stroke="${OR}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M4.2 -1.7 C11.1 -1.2 12.6 -7 9.9 -11.4" fill="none" stroke="${CR}" stroke-width="2.4" stroke-dasharray="1 1.9" stroke-dashoffset="-3.4" opacity=".8"/>
  </g>
  <ellipse cx="-4.3" cy="-3.8" rx="3.8" ry="3.9" fill="url(#tc-fur)"/><ellipse cx="4.3" cy="-3.8" rx="3.8" ry="3.9" fill="url(#tc-fur)"/>
  <path d="M-5 -.6 C-7.2 -6 -5.6 -13.2 -3 -16.6 L3 -16.6 C5.6 -13.2 7.2 -6 5 -.6Z" fill="url(#tc-fur)"/>
  <g clip-path="url(#tc-sb)">
    <ellipse cx="0" cy="-15.6" rx="5" ry="2.2" fill="#8E4E22" opacity=".3" filter="url(#tc-soft)"/>
    <g stroke="${DK}" stroke-width=".9" stroke-linecap="round" fill="none" opacity=".55">
      <path d="M-8.6 -5.2 q2.2 .2 3 1.6"/><path d="M8.6 -5.2 q-2.2 .2 -3 1.6"/>
      <path d="M-7 -9.6 q1.8 .2 2.4 1.2"/><path d="M7 -9.6 q-1.8 .2 -2.4 1.2"/>
    </g>
    <path d="M-3.3 -16.6 C-5 -13.6 -5.3 -8 -4.5 -.6 L4.5 -.6 C5.3 -8 5 -13.6 3.3 -16.6Z" fill="url(#tc-cream)"/>
  </g>
  <path d="M-3.4 -9.4 C-3.65 -6 -3.55 -3 -3.45 -1.2 L-.4 -1.2 C-.35 -3.4 -.35 -6 -.6 -8.2Z" fill="url(#tc-cream)"/>
  <path d="M3.4 -9.4 C3.65 -6 3.55 -3 3.45 -1.2 L.4 -1.2 C.35 -3.4 .35 -6 .6 -8.2Z" fill="url(#tc-cream)"/>
  <path d="M0 -6.6 V-1.2 M-3.5 -8 C-3.65 -5.6 -3.6 -3.4 -3.5 -1.6 M3.5 -8 C3.65 -5.6 3.6 -3.4 3.5 -1.6" fill="none" stroke="#D9C2A2" stroke-width=".35" stroke-linecap="round"/>
  <ellipse cx="-5.9" cy="-.8" rx="1.9" ry="1.05" fill="url(#tc-cream)"/><ellipse cx="5.9" cy="-.8" rx="1.9" ry="1.05" fill="url(#tc-cream)"/>
  <ellipse cx="-1.95" cy="-.85" rx="1.95" ry="1.25" fill="url(#tc-cream)"/><ellipse cx="1.95" cy="-.85" rx="1.95" ry="1.25" fill="url(#tc-cream)"/>
  <path d="M-2.5 -.3 v-.7 M-1.4 -.3 v-.7 M2.5 -.3 v-.7 M1.4 -.3 v-.7" stroke="#CDB497" stroke-width=".22" stroke-linecap="round"/>
  <g data-shead>${EAR}<g transform="scale(-1 1)">${EAR}</g>
  <path d="M0 -26.4 C2.9 -26.4 5.3 -25.2 5.7 -23 C5.9 -21 4.6 -18.9 2.9 -17 C2 -16 1 -15.5 0 -15.5 C-1 -15.5 -2 -16 -2.9 -17 C-4.6 -18.9 -5.9 -21 -5.7 -23 C-5.3 -25.2 -2.9 -26.4 0 -26.4Z" fill="url(#tc-fur)"/>
  <g clip-path="url(#tc-sh)">
    <path d="M0 -25.6 C.5 -24.6 .8 -23.5 1.1 -22.5 C1.5 -21 3.9 -20.4 4.4 -18.8 L4.4 -15 L-4.4 -15 L-4.4 -18.8 C-3.9 -20.4 -1.5 -21 -1.1 -22.5 C-.8 -23.5 -.5 -24.6 0 -25.6Z" fill="url(#tc-cream)"/>
    <path d="M-2.7 -26.6 l.5 2.4 M-1.5 -26.8 l.3 2 M2.7 -26.6 l-.5 2.4 M1.5 -26.8 l-.3 2" stroke="${DK}" stroke-width=".7" stroke-linecap="round" opacity=".7"/>
  </g>
  <ellipse cx="0" cy="-16.75" rx="1" ry=".75" fill="#FFFDF8"/>
  <ellipse cx="-1" cy="-18.1" rx="1.45" ry="1.2" fill="#FFFDF8"/><ellipse cx="1" cy="-18.1" rx="1.45" ry="1.2" fill="#FFFDF8"/>
  <path d="M-.9 -19.5 Q0 -19.8 .9 -19.5 Q.45 -18.65 0 -18.5 Q-.45 -18.65 -.9 -19.5Z" fill="${PK}"/>
  <path d="M0 -18.5 v.4 M0 -18.1 q-.5 .6 -1 .2 M0 -18.1 q.5 .6 1 .2" fill="none" stroke="${LN}" stroke-width=".22" stroke-linecap="round"/>
  <circle cx="-1.6" cy="-18.3" r=".1" fill="${WH}"/><circle cx="-1.2" cy="-17.85" r=".1" fill="${WH}"/><circle cx="1.6" cy="-18.3" r=".1" fill="${WH}"/><circle cx="1.2" cy="-17.85" r=".1" fill="${WH}"/>
  <g class="sitting-cat__eyes" data-seyes>${EYE(-2.5)}${EYE(2.5)}</g>
  <path d="M-3.95 -22.4 Q-2.5 -23.5 -1.1 -22.5 M3.95 -22.4 Q2.5 -23.5 1.1 -22.5" fill="none" stroke="${LN}" stroke-width=".26" stroke-linecap="round"/>
  <path d="M-2.2 -18.4 Q-4.2 -19.2 -6.2 -19.3 M-2.2 -18.1 Q-4.2 -18 -6.1 -17.7 M-2.1 -17.8 Q-3.8 -17.2 -5.4 -16.5 M2.2 -18.4 Q4.2 -19.2 6.2 -19.3 M2.2 -18.1 Q4.2 -18 6.1 -17.7 M2.1 -17.8 Q3.8 -17.2 5.4 -16.5" fill="none" stroke="${WH}" stroke-width=".18" stroke-linecap="round"/>
  <ellipse cx="-2.4" cy="-24.7" rx="2.3" ry=".95" fill="#fff" opacity=".16" transform="rotate(-18 -2.4 -24.7)"/>
</g></g>`;


/*
  The path, traced from Oendrila's second sketch (2576 x 1409 screenshot).
  x: fraction of page width. v: 0 at the cat on the chair, 1 at the card top.
  The cat jumps up off the chair, arcs over to the left, climbs down in front of
  the desk, walks right below the scene, round the curve on the right and back
  onto the card. First and last points are replaced by the real chair and card.
*/
const SK_Y0 = 340, SK_Y1 = 1084;
export const SKETCH = [
    [1065, 340], [1040, 300], [990, 290], [930, 305], [895, 345], [878, 420], [880, 500], [900, 565],
    [925, 600], [1000, 640], [1100, 685], [1250, 705], [1450, 722], [1700, 745], [1880, 800],
    [2010, 870], [2072, 940], [2075, 1000], [2045, 1050], [1975, 1080], [1875, 1084],
].map(([x, y]) => [x / 2576, (y - SK_Y0) / (SK_Y1 - SK_Y0)] as [number, number]);
export const AIR_UNTIL = 4;   // the jump: from the chair to this point

export type Pt = { x: number; y: number };
// Catmull-Rom spline through the points, sampled finely, with cumulative length.
// Each sample also gets a smoothed facing (-1 left .. 1 right) and tilt, so turns
// ease over a short distance instead of flipping instantly.
export const buildPath = (pts: Pt[], H: number) => {
    const out: Pt[] = [];
    const seg: number[] = [];
    const get = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
        for (let k = 0; k < 24; k++) {
            const t = k / 24, t2 = t * t, t3 = t2 * t;
            const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
            out.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) });
            seg.push(i);
        }
    }
    out.push(pts[pts.length - 1]); seg.push(pts.length - 2);
    const len = [0];
    for (let i = 1; i < out.length; i++) len.push(len[i - 1] + Math.hypot(out[i].x - out[i - 1].x, out[i].y - out[i - 1].y));
    // raw facing per sample (keep the previous one where the path is nearly vertical)
    const raw: number[] = [];
    let last = -1;
    for (let i = 0; i < out.length; i++) {
        const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)];
        const dx = b.x - a.x;
        if (Math.abs(dx) > 0.15 * Math.hypot(dx, b.y - a.y)) last = Math.sign(dx);
        raw.push(last);
    }
    // smooth over about one cat-length of path
    const win = 0.45 * H;
    const face: number[] = [], tilt: number[] = [], ang: number[] = [];
    for (let i = 0; i < out.length; i++) {
        let sum = 0, n = 0, tx = 0, ty = 0;
        for (let j = i; j >= 0 && len[i] - len[j] < win; j--) { sum += raw[j]; n++; }
        for (let j = i + 1; j < out.length && len[j] - len[i] < win; j++) { sum += raw[j]; n++; }
        for (let j = Math.max(1, i - 8); j <= Math.min(out.length - 1, i + 8); j++) { tx += out[j].x - out[j - 1].x; ty += out[j].y - out[j - 1].y; }
        face.push(sum / n);
        tilt.push((Math.atan2(ty, Math.abs(tx) || 0.0001) * 180) / Math.PI);
        // heading (radians, y down), smoothed a little wider and kept continuous through full turns
        let hx = 0, hy = 0;
        for (let j = Math.max(1, i - 12); j <= Math.min(out.length - 1, i + 12); j++) { hx += out[j].x - out[j - 1].x; hy += out[j].y - out[j - 1].y; }
        let a = Math.atan2(hy, hx);
        if (ang.length) { const prev = ang[ang.length - 1]; while (a - prev > Math.PI) a -= 2 * Math.PI; while (a - prev < -Math.PI) a += 2 * Math.PI; }
        ang.push(a);
    }
    return { pts: out, len, total: len[len.length - 1], face, tilt, ang, seg };
};
export const along = (path: ReturnType<typeof buildPath>, u: number) => {
    const target = clamp(u) * path.total;
    let i = 1;
    while (i < path.len.length - 1 && path.len[i] < target) i++;
    const a = path.pts[i - 1], b = path.pts[i];
    const d = path.len[i] - path.len[i - 1] || 1;
    const k = (target - path.len[i - 1]) / d;
    return {
        x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), dist: target,
        face: lerp(path.face[i - 1], path.face[i], k),
        tilt: lerp(path.tilt[i - 1], path.tilt[i], k),
        ang: lerp(path.ang[i - 1], path.ang[i], k),
        inAir: path.seg[i] < AIR_UNTIL,
        airU: path.seg[i] < AIR_UNTIL ? target / (path.len[AIR_UNTIL * 24] || 1) : 1,
    };
};

export const visible = (el: Element) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
export const pick = (sel: string) => [...document.querySelectorAll(sel)].find(visible) as HTMLElement | undefined;

/*
  The walk, shared by the scroll cat and the intro.
  makeLegPoser(root) finds the four legs inside a walking-cat group and returns a function that
  draws them for a point in the walk cycle. u: cycles walked so far. air: 0..1, legs stretched out
  in a jump. bodyDy: how far the body is currently shifted down (bob, crouch), so the feet stay on
  the ground and the legs bend instead.
*/
export const makeLegPoser = (root: Element) => {
const legEls = LEGS.map((l) => {
    const g = root.querySelector(`[data-leg="${l.id}"]`)!;
    return { l, shape: g.querySelector('[data-shape]')!, paw: g.querySelector('[data-paw]')!, grad: g.querySelector('linearGradient') };
});
const f1 = (n: number) => n.toFixed(2);
// two-bone joint: where the knee or elbow sits between a (hip) and b (ankle). side 1 bends backwards, -1 forwards.
const joint = (ax: number, ay: number, bx: number, by: number, l1: number, l2: number, side: number) => {
    let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 0.001;
    const max = l1 + l2 - 0.02;
    if (d > max) { dx *= max / d; dy *= max / d; d = max; }
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    return { jx: ax + (dx * a) / d + (side * h * -dy) / d, jy: ay + (dy * a) / d + (side * h * dx) / d, ex: ax + dx, ey: ay + dy };
};
// a soft tapered limb through the given joints: smooth curve down the middle, width easing from w[0] to w[n]
const limb = (pts: [number, number][], w: number[]) => {
    const n = pts.length, L: string[] = [], R: string[] = [];
    const at = (i: number) => pts[Math.max(0, Math.min(n - 1, i))];
    const STEPS = 7;
    for (let i = 0; i < n - 1; i++) {
        const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
        for (let k = 0; k <= (i === n - 2 ? STEPS : STEPS - 1); k++) {
            const t = k / STEPS, t2 = t * t, t3 = t2 * t;
            const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
            const dc = (a: number, b: number, cc: number, d: number) => 0.5 * ((-a + cc) + 2 * (2 * a - 5 * b + 4 * cc - d) * t + 3 * (-a + 3 * b - 3 * cc + d) * t2);
            const x = c(p0[0], p1[0], p2[0], p3[0]), y = c(p0[1], p1[1], p2[1], p3[1]);
            let tx = dc(p0[0], p1[0], p2[0], p3[0]), ty = dc(p0[1], p1[1], p2[1], p3[1]);
            const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
            const hw = lerp(w[i], w[i + 1], t * t * (3 - 2 * t)) / 2;
            L.push(`${f1(x - ty * hw)} ${f1(y + tx * hw)}`); R.push(`${f1(x + ty * hw)} ${f1(y - tx * hw)}`);
        }
    }
    return `M${L.join(' L')} L${R.reverse().join(' L')}Z`;
};
const soften = (j: [number, number], a: [number, number], b: [number, number], k: number): [number, number] =>
    [lerp(j[0], (a[0] + b[0]) / 2, k), lerp(j[1], (a[1] + b[1]) / 2, k)];
// each foot stays planted while the body moves over it, then lifts and swings forward
    return (u: number, air: number, bodyDy: number) => {
    for (const { l, shape, paw, grad } of legEls) {
        const cyc = (((u + l.off) % 1) + 1) % 1, DUTY = 0.62;
        const S = l.front ? 3.4 : 3.8;
        let fx: number, lift = 0, sw = 0;
        if (cyc < DUTY) fx = S * (1 - (2 * cyc) / DUTY);
        else { sw = (cyc - DUTY) / (1 - DUTY); const e = sw * sw * (3 - 2 * sw); fx = -S + 2 * S * e; lift = Math.sin(Math.PI * sw) * (l.front ? 2.9 : 2.2); }
        let Fx = l.hx + (l.front ? 0.6 : -0.6) + fx, Fy = -0.5 - lift - bodyDy;
        // in the air the legs stretch out: front ones forward, back ones behind
        Fx = lerp(Fx, l.hx + (l.front ? 7.2 : -7.6), air); Fy = lerp(Fy, l.hy + (l.front ? 2.6 : 3.2), air);
        const dl = Math.hypot(Fx - l.hx, Fy - l.hy) || 1, ux = (Fx - l.hx) / dl, uy = (Fy - l.hy) / dl;
        const hip: [number, number] = [l.hx, l.hy], foot: [number, number] = [Fx, Fy];
        if (l.front) {
            const wx = Fx + lerp(-0.2, -ux * 1.6, air), wy = Fy + lerp(-1.5 - Math.sin(Math.PI * sw) * 0.5, -uy * 1.6, air);
            const j = joint(l.hx, l.hy, wx, wy, 5.4, 5.6, 1);                     // elbow points back
            const wrist: [number, number] = [j.ex, j.ey];
            const elbow = soften([j.jx, j.jy], hip, wrist, 0.35);
            shape.setAttribute('d', limb([[l.hx, l.hy - 1.2], elbow, wrist, foot], [3.4, 2.7, 2.2, 2]));
        } else {
            const hkx = Fx + lerp(-1.2 - fx * 0.1 + Math.sin(Math.PI * sw) * 0.9, -ux * 3.2, air), hky = Fy + lerp(-3, -uy * 3.2, air);
            const j = joint(l.hx, l.hy, hkx, hky, 5.7, 5.5, -1);                // knee points forward, hock back
            const hock: [number, number] = [j.ex, j.ey];
            const knee = soften([j.jx, j.jy], hip, hock, 0.3);
            shape.setAttribute('d', limb([[l.hx - 0.6, l.hy - 2.6], knee, soften(hock, knee, foot, 0.25), foot], [7.6, 4.3, 2.3, 2]));
            if (grad) { grad.setAttribute('x1', f1(l.hx)); grad.setAttribute('y1', f1(l.hy)); grad.setAttribute('x2', f1(hock[0])); grad.setAttribute('y2', f1(hock[1])); }
        }
        const droop = lerp(Math.sin(Math.PI * sw) * 28, (Math.atan2(uy, ux) * 180) / Math.PI, air);
        paw.setAttribute('cx', f1(Fx + lerp(0.7, ux * 0.8, air))); paw.setAttribute('cy', f1(Fy + lerp(-0.15, uy * 0.8, air)));
        paw.setAttribute('transform', `rotate(${f1(droop)} ${f1(Fx)} ${f1(Fy)})`);
    }
    };
};

/* The whole walking pose for one point in the walk: legs, body bob, head and tail. u: cycles walked. air: 0..1 in a jump. */
export const makeWalkPose = (walk: Element) => {
    const legs = makeLegPoser(walk);
    const q = (sel: string) => walk.querySelector(sel)!;
    const f1 = (n: number) => n.toFixed(2), TAU = Math.PI * 2;
    return (u: number, air: number) => {
        const bob = (0.4 * Math.sin(2 * TAU * u) - 0.25) * (1 - air);
        const pitch = Math.sin(2 * TAU * u + 1) * 1.2 * (1 - air);
        legs(u, air, bob);
        q('[data-wbody]').setAttribute('transform', `translate(0 ${f1(bob)}) rotate(${f1(pitch)} 0 -13)`);
        q('[data-whead]').setAttribute('transform', `rotate(${f1(-pitch * 1.4 + Math.sin(2 * TAU * u + 2.2) * 1.4 - air * 6)} 11 -17)`);
        const tailA = lerp(Math.sin(TAU * u) * 9 + Math.sin(2 * TAU * u + 0.6) * 3, -38, air);
        q('[data-wtail]').setAttribute('transform', `rotate(${f1(tailA)} -12.5 -14)`);
    };
};

/*
  Eyes that follow the cursor. Moves every pupil ([data-pup]) inside the given svg a little towards
  the pointer. Works for the sitting cat (two eyes) and the walking cat (one eye, flipped when it
  faces left). Returns a function that stops it. Does nothing with reduced motion.
*/
export const trackEyes = (svg: SVGSVGElement) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    const move = (e: PointerEvent) => {
        const r = svg.getBoundingClientRect();
        if (!r.width) return;
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.3);
        const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260), nx = dx / d, ny = dy / d;
        svg.querySelectorAll('[data-pup]').forEach((p) => {
            const walk = p.closest('[data-walk]');
            if (!walk) { p.setAttribute('transform', `translate(${(nx * 0.5 * k).toFixed(2)} ${(ny * 0.28 * k).toFixed(2)})`); return; }
            const flip = (walk.getAttribute('transform') || '').includes('scale(-') ? -1 : 1;   // facing left
            p.setAttribute('transform', `translate(${(nx * flip * 0.24 * k).toFixed(2)} ${(ny * 0.2 * k).toFixed(2)})`);
        });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
};

/* The cat drawings with their ids prefixed, so two cats can be on the page at once. */
export const catArt = (prefix: string) => {
    const fix = (m: string) => m.replace(/tc-/g, `${prefix}-`);
    return {
        walk: fix(WALK('tc')),
        // the intro moves the tail and eyes itself, so it gets the drawing without the CSS idle animation
        sit: fix(SIT).replace(/class="sitting-cat__(tail|eyes)" /g, ''),
    };
};

/* Just the head (ears, face, eyes) for the cat that peeks over the About photo. */
export const catPeekArt = (prefix: string) => {
    const head = SIT.slice(SIT.indexOf('<g data-shead>'), SIT.lastIndexOf('</g>'));
    return (DEFS + head).replace(/tc-/g, `${prefix}-`);
};

const TravelCat = () => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        const svg = svgRef.current, wrap = wrapRef.current;
        if (!svg || !wrap) return;
        svg.querySelector('[data-walk]')!.innerHTML = WALK('tc');
        svg.querySelector('[data-sit]')!.innerHTML = SIT;
        svg.querySelector('[data-top]')!.innerHTML = TOP;
        const sit = svg.querySelector('[data-sit]')!, walk = svg.querySelector('[data-walk]')!, top = svg.querySelector('[data-top]')!;
        const q = (sel: string) => svg.querySelector(sel)!;

        const f1 = (n: number) => n.toFixed(2);
        const TAU = Math.PI * 2;
        const pose = makeWalkPose(walk);
        const showSit = (sx = 1, sy = 1) => {
            sit.setAttribute('opacity', '1'); walk.setAttribute('opacity', '0'); top.setAttribute('opacity', '0');
            sit.setAttribute('transform', `scale(${sx} ${sy})`);
        };
        const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
        // head: the way the cat is heading on screen (radians). Mostly sideways -> side view, tilted to the slope.
        // Mostly up or down the page -> view from above, pointing along the path. The swap is quick, so no ghosting.
        const showWalk = (head: number, face: number, tiltDeg: number, u: number, air: number, inAir: boolean) => {
            sit.setAttribute('opacity', '0');
            pose(u, air);
            const cs = Math.cos(head), sn = Math.sin(head);
            const V = inAir ? 0 : Math.abs(sn);
            const topOp = smooth(0.8, 0.87, V);
            const sgn = (inAir ? face : cs) >= 0 ? 1 : -1;
            const rot = inAir ? clamp(tiltDeg, -55, 55) * sgn : (sgn * Math.atan2(sn, Math.abs(cs)) * 180) / Math.PI;
            const squash = lerp(1, 0.84, smooth(0.62, 0.87, V));
            walk.setAttribute('opacity', (1 - topOp).toFixed(3));
            walk.setAttribute('transform', `translate(1.5 1) rotate(${f1(rot)}) scale(${sgn * 0.86} ${f1(0.86 * squash)})`);
            top.setAttribute('opacity', topOp.toFixed(3));
            if (topOp > 0.001) {
                const st = Math.sin(TAU * u);
                top.setAttribute('transform', `translate(1.5 -5) rotate(${f1((head * 180) / Math.PI + st * 2)}) scale(0.86)`);
                q('[data-tp="FL"]').setAttribute('transform', `translate(${f1(st * 1.8)} 0)`);
                q('[data-tp="HR"]').setAttribute('transform', `translate(${f1(st * 1.8)} 0)`);
                q('[data-tp="FR"]').setAttribute('transform', `translate(${f1(-st * 1.8)} 0)`);
                q('[data-tp="HL"]').setAttribute('transform', `translate(${f1(-st * 1.8)} 0)`);
                q('[data-ttail]').setAttribute('transform', `rotate(${f1(-st * 10)} -9.5 0)`);
                q('[data-thead]').setAttribute('transform', `rotate(${f1(-st * 4)} 9.5 0)`);
            }
        };

        // which way the reader is scrolling, eased so the cat turns round smoothly
        let lastY = window.scrollY, dirTarget = 1, dir = 1, dirRaf = 0;
        const easeDir = () => {
            dir += (dirTarget - dir) * 0.11;
            if (Math.abs(dirTarget - dir) < 0.01) { dir = dirTarget; dirRaf = 0; draw(); return; }
            draw();
            dirRaf = requestAnimationFrame(easeDir);
        };
        const trackDir = () => {
            const y = window.scrollY, dy = y - lastY;
            if (Math.abs(dy) > 2) {
                const t = dy > 0 ? 1 : -1;
                if (t !== dirTarget) { dirTarget = t; if (!dirRaf) dirRaf = requestAnimationFrame(easeDir); }
                lastY = y;
            }
        };

        let raf = 0;
        const draw = () => {
            raf = 0;
            const chair = pick('[data-cat-anchor="chair"]');
            const card = pick('[data-cat-anchor="card"]');
            const host = wrap.offsetParent as HTMLElement | null;
            if (!chair || !host) { wrap.style.opacity = '0'; return; }
            const hostR = host.getBoundingClientRect();
            const cr = chair.getBoundingClientRect();
            const H = cr.height || 100;
            const W = (23 / 30.5) * H;
            // document-space points (relative to the positioned host)
            const A = { x: cr.left + cr.width / 2 - hostR.left, y: cr.bottom - hostR.top };
            const vw = host.clientWidth || window.innerWidth;
            let C: Pt = A;
            let endScroll = 1;
            let path: ReturnType<typeof buildPath> | null = null;
            if (card) {
                const kr = card.getBoundingClientRect();
                C = { x: kr.left + kr.width * 0.72 - hostR.left, y: kr.top - hostR.top };
                const span = C.y - A.y;
                const pts = SKETCH.map(([u, v]) => ({ x: u * vw, y: A.y + v * span }));
                // keep the sketch's shape around the chair, but start exactly on the cat
                const shift = A.x - pts[0].x;
                for (let i = 0; i < 9; i++) pts[i].x += shift * (1 - i / 9);
                pts[0] = A; pts[pts.length - 1] = C;
                path = buildPath(pts, H);
                const cardDocTop = kr.top + window.scrollY;
                endScroll = Math.max(window.innerHeight * 0.4, cardDocTop - window.innerHeight * 0.55);
            }
            const p = reduce || !path ? 0 : clamp(window.scrollY / endScroll);

            let x = A.x, y = A.y;
            if (p < 0.05 || !path) {
                const c = inOut(prog(p, 0.01, 0.04));
                showSit(1 + c * 0.06, 1 - c * 0.12);
            } else if (p < 0.96) {                                   // jump, then walk the drawn path
                const w = along(path, prog(p, 0.05, 0.91));
                x = w.x; y = w.y;
                const air = w.inAir ? Math.sin(Math.PI * clamp(w.airU)) : 0;
                // scrolling up: the cat turns round (through the view from above) and walks back the way it came
                showWalk(w.ang + ((1 - dir) / 2) * Math.PI, w.face * dir, w.tilt, (w.dist / H) * 1.5, air, w.inAir);
            } else {                                                 // sits on the card
                x = C.x; y = C.y;
                const s2 = prog(p, 0.96, 0.04);
                showSit(lerp(1.08, 1, s2), lerp(0.86, 1, s2));
            }
            wrap.style.opacity = '1';
            wrap.style.height = `${H}px`;
            wrap.style.transform = `translate3d(${x - (9.5 / 23) * W}px, ${y - (29 / 30.5) * H}px, 0)`;
        };
        const stopEyes = trackEyes(svg);
        const schedule = () => { trackDir(); if (!raf) raf = requestAnimationFrame(draw); };
        draw();
        // layout settles after fonts/images load
        const t1 = window.setTimeout(draw, 300), t2 = window.setTimeout(draw, 1500);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(raf); cancelAnimationFrame(dirRaf); window.clearTimeout(t1); window.clearTimeout(t2);
            stopEyes();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, [reduce]);

    return (
        <div ref={wrapRef} data-travel-cat className="absolute left-0 top-0 z-[60] pointer-events-none will-change-transform" style={{ opacity: 0 }}>
            <svg ref={svgRef} viewBox="-9.5 -29 23 30.5" overflow="visible" className="h-full w-auto block" role="img" aria-label="Orange cat">
                <g data-sit />
                <g data-walk opacity="0" />
                <g data-top opacity="0" />
            </svg>
        </div>
    );
};

export default TravelCat;
