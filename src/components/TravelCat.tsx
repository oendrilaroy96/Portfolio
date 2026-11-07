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

const OR = '#EDB07A', DK = '#D5864C', CR = '#FBF1E4', PK = '#EBA5A0', EY = '#8FA84A', PU = '#2B2420', WH = '#A8927C';
const BODY = 'M-13 -13 C-13 -18 -6 -19.6 2 -18.6 C6 -18.1 9 -17.6 10.6 -15.4 L10.2 -10 C7 -8.4 -3 -8 -9 -9 C-12 -9.5 -13.6 -11 -13 -13Z';
type Leg = [string, number, boolean, boolean, number];
const LEGS: Leg[] = [
    ['FF', 7.2, false, true, Math.PI], ['BF', -8.6, false, false, 0],
    ['FN', 7.2, true, true, 0], ['BN', -8.6, true, false, Math.PI],
];
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const prog = (t: number, s: number, d: number) => clamp((t - s) / d);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const inOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

const legSVG = ([id, hx, near, front]: Leg) => {
    const c = near ? OR : DK, w1 = front ? 2.5 : 3.6;
    return `<g data-leg="${id}"><line x1="${hx}" y1="-10.4" x2="${hx}" y2="-5.2" stroke="${c}" stroke-width="${w1}" stroke-linecap="round"/>
    <g data-knee="${id}"><line x1="${hx}" y1="-5.2" x2="${hx}" y2="-.4" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="${hx + 0.7}" cy="-.5" rx="1.6" ry=".85" fill="${near ? CR : DK}"/></g></g>`;
};
const tail = (d: string, attr: string) => `<g ${attr}><path d="${d}" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${DK}" stroke-width="2.7" stroke-dasharray="1.3 2.6" stroke-dashoffset="-1.5"/></g>`;

const WALK = (uid: string) => `<defs><clipPath id="${uid}-cb"><path d="${BODY}"/></clipPath></defs>
<g data-wbody>
  ${legSVG(LEGS[0])}${legSVG(LEGS[1])}
  ${tail('M-12.5 -14 C-17.5 -14.5 -20 -19 -18.6 -25.5', 'data-wtail')}
  <path d="${BODY}" fill="${OR}"/>
  <g clip-path="url(#${uid}-cb)" stroke="${DK}" stroke-width="1.4" stroke-linecap="round" fill="none">
    <path d="M-9.4 -18.6 Q-8.2 -15.8 -9.8 -13.2"/><path d="M-5.4 -19.4 Q-4.2 -16.4 -5.8 -13.8"/>
    <path d="M-1.4 -19.4 Q-.2 -16.6 -1.8 -14.2"/><path d="M2.6 -19 Q3.6 -16.8 2.4 -14.8"/>
    <ellipse cx="9.6" cy="-12.2" rx="1.9" ry="2.9" fill="${CR}" stroke="none"/>
  </g>
  <g data-whead>
    <polygon points="10.4,-22.2 11.1,-27.8 14.1,-23.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
    <polygon points="11.2,-23 11.6,-26.2 13.3,-23.6" fill="${PK}"/>
    <polygon points="13.6,-23.9 16.7,-27.5 17.5,-22" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
    <polygon points="14.6,-23.7 16.5,-26.2 16.9,-23" fill="${PK}"/>
    <ellipse cx="14" cy="-19.6" rx="5" ry="4.3" fill="${OR}"/>
    <path d="M12.4 -23.5 l.6 1.9 M13.9 -23.8 l.2 1.8" stroke="${DK}" stroke-width=".75" stroke-linecap="round"/>
    <ellipse cx="17.4" cy="-18.3" rx="2.3" ry="1.8" fill="${CR}"/>
    <ellipse cx="19.3" cy="-19" rx=".75" ry=".55" fill="${PK}"/>
    <ellipse cx="15.9" cy="-20.6" rx=".8" ry="1.05" fill="${EY}"/><ellipse cx="16.1" cy="-20.6" rx=".26" ry=".85" fill="${PU}"/>
    <path d="M18.4 -18.2 L22 -19 M18.4 -17.8 L22 -17.2" stroke="${WH}" stroke-width=".22"/>
  </g>
  ${legSVG(LEGS[2])}${legSVG(LEGS[3])}
</g>`;


/* Front view while walking: used in the middle of a turn so the cat appears to
   rotate towards the viewer and away again, instead of flattening like paper. */
const FRONT = `<g data-ftail>
    <path d="M3.5 -6 C10 -7 11.5 -13 8.6 -18" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M3.5 -6 C10 -7 11.5 -13 8.6 -18" fill="none" stroke="${DK}" stroke-width="2.7" stroke-dasharray="1.3 2.6" stroke-dashoffset="-1.5"/>
  </g>
  <g data-fbackL><line x1="-4.6" y1="-8" x2="-4.6" y2="-1.4" stroke="${DK}" stroke-width="2.6" stroke-linecap="round"/></g>
  <g data-fbackR><line x1="4.6" y1="-8" x2="4.6" y2="-1.4" stroke="${DK}" stroke-width="2.6" stroke-linecap="round"/></g>
  <ellipse cx="0" cy="-9.6" rx="6.4" ry="5.6" fill="${OR}"/>
  <g stroke="${DK}" stroke-width=".95" stroke-linecap="round" fill="none">
    <path d="M-6 -11 q1.6 .3 2.2 1.6"/><path d="M6 -11 q-1.6 .3 -2.2 1.6"/>
  </g>
  <ellipse cx="0" cy="-9.4" rx="2.8" ry="4.2" fill="${CR}"/>
  <g data-fpawL><line x1="-2.3" y1="-7" x2="-2.3" y2="-.6" stroke="${OR}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-2.3" cy="-.5" rx="1.5" ry=".9" fill="${CR}"/></g>
  <g data-fpawR><line x1="2.3" y1="-7" x2="2.3" y2="-.6" stroke="${OR}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="2.3" cy="-.5" rx="1.5" ry=".9" fill="${CR}"/></g>
  <g data-fhead>
    <polygon points="-5.4,-21.4 -4.7,-28 -1.3,-24.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
    <polygon points="-4.5,-22.6 -4.2,-26.3 -2.3,-24.4" fill="${PK}"/>
    <polygon points="5.4,-21.4 4.7,-28 1.3,-24.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
    <polygon points="4.5,-22.6 4.2,-26.3 2.3,-24.4" fill="${PK}"/>
    <ellipse cx="0" cy="-21.2" rx="6" ry="5.1" fill="${OR}"/>
    <path d="M-1.3 -26 l.35 2 M0 -26.3 v2.2 M1.3 -26 l-.35 2" stroke="${DK}" stroke-width=".75" stroke-linecap="round"/>
    <ellipse cx="-1.05" cy="-18.9" rx="1.55" ry="1.25" fill="${CR}"/><ellipse cx="1.05" cy="-18.9" rx="1.55" ry="1.25" fill="${CR}"/>
    <path d="M-.85 -20.15 h1.7 l-.85 .95z" fill="${PK}"/>
    <ellipse cx="-2.3" cy="-21.7" rx="1.05" ry="1.25" fill="${EY}"/><ellipse data-fpupL cx="-2.3" cy="-21.7" rx=".3" ry="1" fill="${PU}"/>
    <ellipse cx="2.3" cy="-21.7" rx="1.05" ry="1.25" fill="${EY}"/><ellipse data-fpupR cx="2.3" cy="-21.7" rx=".3" ry="1" fill="${PU}"/>
    <path d="M-2.4 -19 L-6.8 -19.7 M-2.4 -18.6 L-6.6 -18 M2.4 -19 L6.8 -19.7 M2.4 -18.6 L6.6 -18" stroke="${WH}" stroke-width=".22"/>
  </g>`;

const SIT = `<g data-sbody>
  ${tail('M4.5 -1.2 C11 -1 12.6 -6.5 10 -10.8', 'class="sitting-cat__tail"')}
  <ellipse cx="-4.6" cy="-3.7" rx="3.9" ry="3.8" fill="${OR}"/><ellipse cx="4.6" cy="-3.7" rx="3.9" ry="3.8" fill="${OR}"/>
  <path d="M-5.2 -.5 C-7.4 -6 -5.6 -13 -3 -16.2 L3 -16.2 C5.6 -13 7.4 -6 5.2 -.5Z" fill="${OR}"/>
  <ellipse cx="0" cy="-9.4" rx="2.7" ry="4.7" fill="${CR}"/>
  <g stroke="${DK}" stroke-width=".95" stroke-linecap="round" fill="none">
    <path d="M-6.6 -5.6 q1.6 .3 2.3 1.6"/><path d="M6.6 -5.6 q-1.6 .3 -2.3 1.6"/>
    <path d="M-6 -9.4 q1.4 .2 2 1.2"/><path d="M6 -9.4 q-1.4 .2 -2 1.2"/>
  </g>
  <ellipse cx="-2" cy="-.7" rx="1.9" ry="1.1" fill="${CR}"/><ellipse cx="2" cy="-.7" rx="1.9" ry="1.1" fill="${CR}"/>
  <polygon points="-5.4,-21.4 -4.7,-28 -1.3,-24.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
  <polygon points="-4.5,-22.6 -4.2,-26.3 -2.3,-24.4" fill="${PK}"/>
  <polygon points="5.4,-21.4 4.7,-28 1.3,-24.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
  <polygon points="4.5,-22.6 4.2,-26.3 2.3,-24.4" fill="${PK}"/>
  <ellipse cx="0" cy="-21.2" rx="6" ry="5.1" fill="${OR}"/>
  <path d="M-1.3 -26 l.35 2 M0 -26.3 v2.2 M1.3 -26 l-.35 2" stroke="${DK}" stroke-width=".75" stroke-linecap="round"/>
  <path d="M-6 -20.6 l1.6 .3 M6 -20.6 l-1.6 .3" stroke="${DK}" stroke-width=".7" stroke-linecap="round"/>
  <ellipse cx="-1.05" cy="-18.9" rx="1.55" ry="1.25" fill="${CR}"/><ellipse cx="1.05" cy="-18.9" rx="1.55" ry="1.25" fill="${CR}"/>
  <path d="M-.85 -20.15 h1.7 l-.85 .95z" fill="${PK}"/>
  <g class="sitting-cat__eyes">
    <ellipse cx="-2.3" cy="-21.7" rx="1.05" ry="1.25" fill="${EY}"/><ellipse cx="-2.3" cy="-21.7" rx=".3" ry="1" fill="${PU}"/>
    <ellipse cx="2.3" cy="-21.7" rx="1.05" ry="1.25" fill="${EY}"/><ellipse cx="2.3" cy="-21.7" rx=".3" ry="1" fill="${PU}"/>
  </g>
  <path d="M-2.4 -19 L-6.8 -19.7 M-2.4 -18.6 L-6.6 -18 M2.4 -19 L6.8 -19.7 M2.4 -18.6 L6.6 -18" stroke="${WH}" stroke-width=".22"/>
</g>`;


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
    const face: number[] = [], tilt: number[] = [];
    for (let i = 0; i < out.length; i++) {
        let sum = 0, n = 0, tx = 0, ty = 0;
        for (let j = i; j >= 0 && len[i] - len[j] < win; j--) { sum += raw[j]; n++; }
        for (let j = i + 1; j < out.length && len[j] - len[i] < win; j++) { sum += raw[j]; n++; }
        for (let j = Math.max(1, i - 8); j <= Math.min(out.length - 1, i + 8); j++) { tx += out[j].x - out[j - 1].x; ty += out[j].y - out[j - 1].y; }
        face.push(sum / n);
        tilt.push((Math.atan2(ty, Math.abs(tx) || 0.0001) * 180) / Math.PI);
    }
    return { pts: out, len, total: len[len.length - 1], face, tilt, seg };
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
        inAir: path.seg[i] < AIR_UNTIL,
        airU: path.seg[i] < AIR_UNTIL ? target / (path.len[AIR_UNTIL * 24] || 1) : 1,
    };
};

export const visible = (el: Element) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
export const pick = (sel: string) => [...document.querySelectorAll(sel)].find(visible) as HTMLElement | undefined;

const TravelCat = () => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        const svg = svgRef.current, wrap = wrapRef.current;
        if (!svg || !wrap) return;
        svg.querySelector('[data-walk]')!.innerHTML = WALK('tc');
        svg.querySelector('[data-sit]')!.innerHTML = SIT;
        svg.querySelector('[data-front]')!.innerHTML = FRONT;
        const sit = svg.querySelector('[data-sit]')!, walk = svg.querySelector('[data-walk]')!, front = svg.querySelector('[data-front]')!;
        const q = (sel: string) => svg.querySelector(sel)!;

        const pose = (phase: number, air: number) => {
            for (const [id, hx, , front, off] of LEGS) {
                const ph = phase + off;
                let hip = Math.sin(ph) * (front ? 26 : 22);
                let bend = Math.max(0, Math.cos(ph)) * (front ? 46 : 32);
                if (air) { hip = lerp(hip, front ? -48 : 50, air); bend = lerp(bend, front ? 8 : -10, air); }
                svg.querySelector(`[data-leg="${id}"]`)!.setAttribute('transform', `rotate(${hip} ${hx} -10.4)`);
                svg.querySelector(`[data-knee="${id}"]`)!.setAttribute('transform', `rotate(${bend} ${hx} -5.2)`);
            }
            const bob = -Math.abs(Math.sin(phase)) * 0.9 * (1 - air);
            svg.querySelector('[data-wbody]')!.setAttribute('transform', `translate(0 ${bob})`);
            const tailA = air ? lerp(0, -38, air) : Math.sin(phase * 0.5) * 10;
            svg.querySelector('[data-wtail]')!.setAttribute('transform', `rotate(${tailA} -12.5 -14)`);
        };
        const showSit = (sx = 1, sy = 1) => {
            sit.setAttribute('opacity', '1'); walk.setAttribute('opacity', '0'); front.setAttribute('opacity', '0');
            sit.setAttribute('transform', `scale(${sx} ${sy})`);
        };
        // facing: -1 (left) .. 1 (right). Around 0 the cat is mid-turn.
        // The turn blends side view -> front view -> other side view:
        //   - the side view narrows only to ~60%, then fades
        //   - the front view fades in, its head and eyes lead towards the new side
        //   - the body dips slightly at the middle of the turn
        const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
        const showWalk = (facing: number, tiltDeg: number, phase: number, air: number) => {
            sit.setAttribute('opacity', '0');
            const m = Math.abs(facing), sgn = facing >= 0 ? 1 : -1;
            const turning = 1 - m;                                   // 0 side-on .. 1 facing us
            // quick swap (no long cross-fade, so there is no ghosted double image)
            const sideOp = air ? 1 : smooth(0.41, 0.47, m);
            const frontOp = air ? 0 : 1 - smooth(0.41, 0.47, m);
            pose(phase, air);
            const sx = sgn * lerp(0.55, 1, smooth(0.44, 1, m)) * 0.86;
            const rot = clamp(tiltDeg, -55, 55) * sgn * smooth(0.25, 0.8, m);
            const dip = turning * 0.9;
            walk.setAttribute('opacity', sideOp.toFixed(3));
            walk.setAttribute('transform', `translate(1.5 ${1 + dip}) rotate(${rot}) scale(${sx} 0.86)`);

            front.setAttribute('opacity', frontOp.toFixed(3));
            if (frontOp > 0.001) {
                // slight three-quarter: the whole front view leans and slides towards the side it is turning to
                const lean = facing;                                  // -1..1, passes 0 mid-turn
                const step = Math.sin(phase);
                const grow = lerp(0.7, 1, 1 - smooth(0, 0.47, m));       // starts narrow where the side view left off
                front.setAttribute('transform', `translate(${1.5 + lean * 1.6} ${1 + dip}) scale(${0.86 * grow} 0.86) skewX(${-lean * 10})`);
                q('[data-fhead]').setAttribute('transform', `translate(${lean * 2.2} ${-Math.abs(step) * 0.4}) rotate(${lean * 10} 0 -21)`);
                q('[data-fpupL]').setAttribute('cx', String(-2.3 + lean * 0.55));
                q('[data-fpupR]').setAttribute('cx', String(2.3 + lean * 0.55));
                q('[data-ftail]').setAttribute('transform', `translate(${-lean * 6} 0) scale(${lean >= 0 ? -1 : 1} 1)`);
                q('[data-fpawL]').setAttribute('transform', `translate(0 ${-Math.max(0, step) * 1.6})`);
                q('[data-fpawR]').setAttribute('transform', `translate(0 ${-Math.max(0, -step) * 1.6})`);
                q('[data-fbackL]').setAttribute('transform', `translate(0 ${-Math.max(0, -step) * 1.1})`);
                q('[data-fbackR]').setAttribute('transform', `translate(0 ${-Math.max(0, step) * 1.1})`);
            }
        };

        // which way the reader is scrolling, eased so the cat turns round smoothly
        let lastY = window.scrollY, dirTarget = 1, dir = 1, dirRaf = 0;
        const easeDir = () => {
            dir += (dirTarget - dir) * 0.18;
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
                // moving backwards along the path when scrolling up: turn to face that way
                showWalk(w.face * dir, w.tilt, (w.dist / H) * 2.4, air);
            } else {                                                 // sits on the card
                x = C.x; y = C.y;
                const s2 = prog(p, 0.96, 0.04);
                showSit(lerp(1.08, 1, s2), lerp(0.86, 1, s2));
            }
            wrap.style.opacity = '1';
            wrap.style.height = `${H}px`;
            wrap.style.transform = `translate3d(${x - (9.5 / 23) * W}px, ${y - (29 / 30.5) * H}px, 0)`;
        };
        const schedule = () => { trackDir(); if (!raf) raf = requestAnimationFrame(draw); };
        draw();
        // layout settles after fonts/images load
        const t1 = window.setTimeout(draw, 300), t2 = window.setTimeout(draw, 1500);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(raf); cancelAnimationFrame(dirRaf); window.clearTimeout(t1); window.clearTimeout(t2);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, [reduce]);

    return (
        <div ref={wrapRef} className="absolute left-0 top-0 z-[60] pointer-events-none will-change-transform" style={{ opacity: 0 }}>
            <svg ref={svgRef} viewBox="-9.5 -29 23 30.5" overflow="visible" className="h-full w-auto block" role="img" aria-label="Orange cat">
                <g data-sit />
                <g data-walk opacity="0" />
                <g data-front opacity="0" />
            </svg>
        </div>
    );
};

export default TravelCat;
