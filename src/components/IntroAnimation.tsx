import { useEffect, useRef, useState } from 'react';

/*
  Homepage intro: "Oh, right on time." types itself out (the O and r turn green), the other letters fall away, the O and R
  travel into the logo, the cat walks in, pounces onto the O, then hops down to its
  chair while the logo rises into the header. The overlay then fades out and reveals
  the real site underneath.

  - Plays on every full page load or refresh of the homepage (not when moving
    between pages inside the site).
  - Skipped entirely for people who ask for reduced motion.
  - "Skip intro" button, a click anywhere, or Esc ends it early (WCAG 2.2.2).

  Coordinates use a 320 x 200 stage, the same aspect ratio as a 1440 x 900 screen,
  so the logo ends roughly where the real header logo sits.
*/

const END = 9100;      // overlay starts fading here (ms)
const FADE = 500;

const NAME = 'Oh, right on time.';
const FS = 7, BASE = 102;
const FONT = "font-family: 'Space Grotesk', system-ui, sans-serif; white-space: pre";
const INK = [26, 25, 22], GREEN = [92, 122, 76];
const TYPE0 = 250, TYPE_STEP = 62, TINT = 1600;
const GLYPH: Record<string, [number, number]> = { O: [0.72, 0.36], r: [0.5, 0.25] };
const LOGO_K = 0.7; // logo size on the intro stage (was 1.4)
const LOGO = { x: 160 - 37.57 * LOGO_K, y: 100 - 27 * LOGO_K, k: LOGO_K };
const CAT_S = LOGO_K / 1.4;
const OC: [number, number] = [27, 27], RC: [number, number] = [60.7, 30.3];
const NS = 'http://www.w3.org/2000/svg';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, s: number, d: number) => clamp((t - s) / d);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const E = {
    inQuad: (u: number) => u * u,
    outCubic: (u: number) => 1 - Math.pow(1 - u, 3),
    inOutCubic: (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
    outBack: (u: number, s = 1.70158) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2),
};
const toLogo = ([x, y]: [number, number]): [number, number] => [(x - LOGO.x) / LOGO.k, (y - LOGO.y) / LOGO.k];
const toStage = ([x, y]: [number, number]): [number, number] => [LOGO.x + x * LOGO.k, LOGO.y + y * LOGO.k];


/* ---------- cat artwork ---------- */
const OR = '#EDB07A', DK = '#D5864C', CR = '#FBF1E4', PK = '#EBA5A0', EY = '#8FA84A', PU = '#2B2420', WH = '#A8927C';
const BODY = 'M-13 -13 C-13 -18 -6 -19.6 2 -18.6 C6 -18.1 9 -17.6 10.6 -15.4 L10.2 -10 C7 -8.4 -3 -8 -9 -9 C-12 -9.5 -13.6 -11 -13 -13Z';
type Leg = [string, number, boolean, boolean, number];
const LEGS: Leg[] = [
    ['lgFF', 7.2, false, true, Math.PI], ['lgBF', -8.6, false, false, 0],
    ['lgFN', 7.2, true, true, 0], ['lgBN', -8.6, true, false, Math.PI],
];
const legSVG = ([id, hx, near, front]: Leg) => {
    const c = near ? OR : DK, w1 = front ? 2.5 : 3.6, w2 = 2.2;
    return `<g id="i-${id}"><line x1="${hx}" y1="-10.4" x2="${hx}" y2="-5.2" stroke="${c}" stroke-width="${w1}" stroke-linecap="round"/>
    <g id="i-${id}k"><line x1="${hx}" y1="-5.2" x2="${hx}" y2="-.4" stroke="${c}" stroke-width="${w2}" stroke-linecap="round"/>
    <ellipse cx="${hx + 0.7}" cy="-.5" rx="1.6" ry=".85" fill="${near ? CR : DK}"/></g></g>`;
};
const tail = (d: string, id: string) => `<g id="i-${id}"><path d="${d}" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${DK}" stroke-width="2.7" stroke-dasharray="1.3 2.6" stroke-dashoffset="-1.5"/></g>`;

const WALK_SVG = `<defs><clipPath id="i-cb"><path d="${BODY}"/></clipPath></defs>
<g id="i-wbody">
  ${legSVG(LEGS[0])}${legSVG(LEGS[1])}
  ${tail('M-12.5 -14 C-17.5 -14.5 -20 -19 -18.6 -25.5', 'wtail')}
  <path d="${BODY}" fill="${OR}"/>
  <g clip-path="url(#i-cb)" stroke="${DK}" stroke-width="1.4" stroke-linecap="round" fill="none">
    <path d="M-9.4 -18.6 Q-8.2 -15.8 -9.8 -13.2"/><path d="M-5.4 -19.4 Q-4.2 -16.4 -5.8 -13.8"/>
    <path d="M-1.4 -19.4 Q-.2 -16.6 -1.8 -14.2"/><path d="M2.6 -19 Q3.6 -16.8 2.4 -14.8"/>
    <ellipse cx="9.6" cy="-12.2" rx="1.9" ry="2.9" fill="${CR}" stroke="none"/>
  </g>
  <g id="i-whead">
    <polygon points="10.4,-22.2 11.1,-27.8 14.1,-23.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
    <polygon points="11.2,-23 11.6,-26.2 13.3,-23.6" fill="${PK}"/>
    <polygon points="13.6,-23.9 16.7,-27.5 17.5,-22" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
    <polygon points="14.6,-23.7 16.5,-26.2 16.9,-23" fill="${PK}"/>
    <ellipse cx="14" cy="-19.6" rx="5" ry="4.3" fill="${OR}"/>
    <path d="M12.4 -23.5 l.6 1.9 M13.9 -23.8 l.2 1.8" stroke="${DK}" stroke-width=".75" stroke-linecap="round"/>
    <ellipse cx="17.4" cy="-18.3" rx="2.3" ry="1.8" fill="${CR}"/>
    <ellipse cx="19.3" cy="-19" rx=".75" ry=".55" fill="${PK}"/>
    <g><ellipse cx="15.9" cy="-20.6" rx=".8" ry="1.05" fill="${EY}"/><ellipse cx="16.1" cy="-20.6" rx=".26" ry=".85" fill="${PU}"/></g>
    <path d="M18.4 -18.2 L22 -19 M18.4 -17.8 L22 -17.2" stroke="${WH}" stroke-width=".22"/>
  </g>
  ${legSVG(LEGS[2])}${legSVG(LEGS[3])}
</g>`;

const SIT_SVG = `<g>
  ${tail('M4.5 -1.2 C11 -1 12.6 -6.5 10 -10.8', 'stail')}
  <ellipse cx="-4.6" cy="-3.7" rx="3.9" ry="3.8" fill="${OR}"/><ellipse cx="4.6" cy="-3.7" rx="3.9" ry="3.8" fill="${OR}"/>
  <path d="M-5.2 -.5 C-7.4 -6 -5.6 -13 -3 -16.2 L3 -16.2 C5.6 -13 7.4 -6 5.2 -.5Z" fill="${OR}"/>
  <ellipse cx="0" cy="-9.4" rx="2.7" ry="4.7" fill="${CR}"/>
  <g stroke="${DK}" stroke-width=".95" stroke-linecap="round" fill="none">
    <path d="M-6.6 -5.6 q1.6 .3 2.3 1.6"/><path d="M6.6 -5.6 q-1.6 .3 -2.3 1.6"/>
    <path d="M-6 -9.4 q1.4 .2 2 1.2"/><path d="M6 -9.4 q-1.4 .2 -2 1.2"/>
  </g>
  <ellipse cx="-2" cy="-.7" rx="1.9" ry="1.1" fill="${CR}"/><ellipse cx="2" cy="-.7" rx="1.9" ry="1.1" fill="${CR}"/>
  <g id="i-shead">
    <g><polygon points="-5.4,-21.4 -4.7,-28 -1.3,-24.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
      <polygon points="-4.5,-22.6 -4.2,-26.3 -2.3,-24.4" fill="${PK}"/></g>
    <g id="i-earR"><polygon points="5.4,-21.4 4.7,-28 1.3,-24.6" fill="${OR}" stroke="${OR}" stroke-width=".7" stroke-linejoin="round"/>
      <polygon points="4.5,-22.6 4.2,-26.3 2.3,-24.4" fill="${PK}"/></g>
    <ellipse cx="0" cy="-21.2" rx="6" ry="5.1" fill="${OR}"/>
    <path d="M-1.3 -26 l.35 2 M0 -26.3 v2.2 M1.3 -26 l-.35 2" stroke="${DK}" stroke-width=".75" stroke-linecap="round"/>
    <path d="M-6 -20.6 l1.6 .3 M6 -20.6 l-1.6 .3" stroke="${DK}" stroke-width=".7" stroke-linecap="round"/>
    <ellipse cx="-1.05" cy="-18.9" rx="1.55" ry="1.25" fill="${CR}"/><ellipse cx="1.05" cy="-18.9" rx="1.55" ry="1.25" fill="${CR}"/>
    <path d="M-.85 -20.15 h1.7 l-.85 .95z" fill="${PK}"/>
    <g id="i-eyes">
      <ellipse cx="-2.3" cy="-21.7" rx="1.05" ry="1.25" fill="${EY}"/><ellipse id="i-pupL" cx="-2.3" cy="-21.7" rx=".3" ry="1" fill="${PU}"/>
      <ellipse cx="2.3" cy="-21.7" rx="1.05" ry="1.25" fill="${EY}"/><ellipse id="i-pupR" cx="2.3" cy="-21.7" rx=".3" ry="1" fill="${PU}"/>
    </g>
    <path d="M-2.4 -19 L-6.8 -19.7 M-2.4 -18.6 L-6.6 -18 M2.4 -19 L6.8 -19.7 M2.4 -18.6 L6.6 -18" stroke="${WH}" stroke-width=".22"/>
  </g>
</g>`;

const shouldPlay = () => {
    if (typeof window === 'undefined') return false;
    if (window.location.pathname !== '/') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
};

const IntroAnimation = () => {
    const [show, setShow] = useState(shouldPlay);
    const [fading, setFading] = useState(false);
    const svgRef = useRef<SVGSVGElement>(null);
    const skipRef = useRef<HTMLButtonElement>(null);

    const finish = () => {
        setFading(true);
        window.setTimeout(() => setShow(false), FADE);
    };

    useEffect(() => {
        if (!show) return;
        const svg = svgRef.current;
        if (!svg) return;
        const $ = (id: string) => svg.querySelector<SVGElement>(`#i-${id}`)!;
        const set = (el: Element, k: string, v: string | number) => el.setAttribute(k, String(v));

        document.body.style.overflow = 'hidden';
        skipRef.current?.focus({ preventScroll: true });
        $('walk').innerHTML = WALK_SVG;
        $('sit').innerHTML = SIT_SVG;

        type L = { el: SVGTextElement; left: number; right: number; cx: number; cy: number; rot: number; dx: number };
        let letters: L[] = [];
        let oIdx = 0, rIdx = 0;

        const layoutName = () => {
            const g = $('name'); g.innerHTML = '';
            const widths = [...NAME].map((ch) => {
                const t = document.createElementNS(NS, 'text') as SVGTextElement;
                set(t, 'font-size', FS); t.setAttribute('style', FONT); t.textContent = ch;
                g.appendChild(t); const w = t.getComputedTextLength(); t.remove(); return w;
            });
            const total = widths.reduce((a, b) => a + b, 0);
            let x = 160 - total / 2;
            letters = [...NAME].map((ch, i) => {
                const t = document.createElementNS(NS, 'text') as SVGTextElement;
                set(t, 'font-size', FS); set(t, 'x', x); set(t, 'y', BASE); set(t, 'fill', `rgb(${INK})`);
                t.setAttribute('style', FONT);
                t.textContent = ch === ' ' ? '' : ch; g.appendChild(t);
                const l = { el: t, left: x, right: x + widths[i], cx: x + widths[i] / 2, cy: BASE - FS * (GLYPH[ch]?.[1] ?? 0.367), rot: ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 70, dx: Math.cos(i * 7.1) * 10 };
                x += widths[i]; return l;
            });
            oIdx = 0; rIdx = NAME.search(/[Rr]/);
        };

        const walkPose = (phase: number, o: { crouch?: number; lookUp?: number; wiggle?: number; air?: number; stretch?: number } = {}) => {
            const { crouch = 0, lookUp = 0, wiggle = 0, air = 0, stretch = 0 } = o;
            for (const [id, hx, , front, off] of LEGS) {
                const p = phase + off;
                let hip = Math.sin(p) * (front ? 26 : 22);
                let bend = Math.max(0, Math.cos(p)) * (front ? 46 : 32);
                if (crouch) { hip *= 1 - crouch; bend = lerp(bend, front ? 18 : 40, crouch); }
                if (air) { hip = lerp(hip, front ? -48 : 50, air); bend = lerp(bend, front ? 8 : -10, air); }
                set($(id), 'transform', `rotate(${hip} ${hx} -10.4)`);
                set($(id + 'k'), 'transform', `rotate(${bend} ${hx} -5.2)`);
            }
            const bob = -Math.abs(Math.sin(phase)) * 0.9 * (1 - crouch) * (1 - air);
            const roll = Math.sin(phase * 2) * 1.2 * (1 - crouch) * (1 - air);
            const sway = wiggle * Math.sin(phase * 9) * 3;
            set($('wbody'), 'transform', `translate(0 ${bob + crouch * 3}) rotate(${roll + sway} 6 -10) translate(6 -10) scale(${1 + stretch * 0.16} ${1 - crouch * 0.16 - stretch * 0.06}) translate(-6 10)`);
            set($('whead'), 'transform', `rotate(${-lookUp * 18 - bob * 1.5} 10.5 -16)`);
            const tailA = air ? lerp(0, -38, air) : Math.sin(phase * 0.5) * 10 + Math.sin(phase * 1.3) * 4 + wiggle * Math.sin(phase * 6) * 18 - crouch * 8;
            set($('wtail'), 'transform', `rotate(${tailA} -12.5 -14)`);
        };

        const sitPose = (it: number, look = 0, tuck = 0) => {
            set($('stail'), 'transform', `rotate(${Math.sin(it / 420) * 12 + Math.sin(it / 170) * 3 - tuck * 10} 4.5 -1.2)`);
            const turn = look * 9 + Math.sin(it / 1500) * 3;
            set($('shead'), 'transform', `translate(${look * 0.6} ${tuck * 1.2}) rotate(${turn} 0 -17)`);
            set($('pupL'), 'cx', -2.3 + look * 0.45); set($('pupR'), 'cx', 2.3 + look * 0.45);
            const tw = it % 2600, twitch = tw > 2350 ? Math.sin(((tw - 2350) / 250) * Math.PI * 2) * 14 : 0;
            set($('earR'), 'transform', `rotate(${twitch} 3.4 -23)`);
            const bl = (it + 900) % 3200, blink = bl > 3050 ? Math.abs(Math.cos(((bl - 3050) / 150) * Math.PI)) : 1;
            set($('eyes'), 'transform', `translate(0 -21.7) scale(1 ${Math.max(0.1, blink)}) translate(0 21.7)`);
        };

        const render = (t: number) => {
            /* 1. the note types out, the O and r turn green, the rest fall away */
            const tint = E.inOutCubic(prog(t, TINT, 300));
            let typed = -1;
            letters.forEach((l, i) => {
                const on = t >= TYPE0 + i * TYPE_STEP;
                if (on) typed = i;
                let y = 0, op = on ? 1 : 0, x = 0, r = 0;
                if (i === oIdx || i === rIdx) {
                    const c = INK.map((v, k) => Math.round(lerp(v, GREEN[k], tint)));
                    set(l.el, 'fill', `rgb(${c})`);
                }
                if (i !== oIdx && i !== rIdx) {
                    const f = prog(t, 2100 + i * 35, 650);
                    y += E.inQuad(f) * 46; x = l.dx * f; r = l.rot * f; op *= 1 - E.inQuad(f);
                }
                set(l.el, 'opacity', op.toFixed(3));
                set(l.el, 'transform', `translate(${x} ${y}) rotate(${r} ${l.cx} ${l.cy})`);
            });

            /* caret follows the typing, blinks, then goes away */
            const caret = $('caret');
            const last = letters[typed];
            const doneTyping = t > TYPE0 + letters.length * TYPE_STEP;
            const blink = doneTyping ? (Math.floor(t / 420) % 2 === 0 ? 1 : 0) : 1;
            set(caret, 'x', last ? last.right + 0.5 : letters[0]?.left ?? 160);
            set(caret, 'opacity', t < TYPE0 - 150 || t > 2050 ? 0 : blink);

            /* 2. O and r slide together, then grow as one into the logo (no spin) */
            const A: [number, number] = [160, 100];
            const s0 = (FS * GLYPH.O[0]) / (54 * LOGO.k);
            const slide = E.inOutCubic(prog(t, 2250, 650));
            const grow = E.inOutCubic(prog(t, 2900, 700));
            const P = lerp(s0, 1, grow);
            const swap = prog(t, 2950, 350);
            const at = (c: [number, number], q: number): [number, number] => {
                const [sx, sy] = toStage(c);
                return [A[0] + (sx - A[0]) * q, A[1] + (sy - A[1]) * q];
            };
            ([[oIdx, OC], [rIdx, RC]] as [number, [number, number]][]).forEach(([i, c]) => {
                const l = letters[i]; if (!l || t < 2200) return;
                const mini = at(c, s0), big = at(c, P);
                const px = lerp(l.cx, mini[0], slide) + big[0] - mini[0];
                const py = lerp(l.cy, mini[1], slide) + big[1] - mini[1];
                set(l.el, 'transform', `translate(${px} ${py}) scale(${P / s0}) translate(${-l.cx} ${-l.cy})`);
                set(l.el, 'opacity', (1 - swap).toFixed(3));
            });
            const [ax, ay] = toLogo(A);
            for (const id of ['lc', 'lr']) {
                set($(id), 'transform', `translate(${ax} ${ay}) scale(${P}) translate(${-ax} ${-ay})`);
                set($(id), 'opacity', swap.toFixed(3));
            }

            /* 3. cat walks in, eyes up the O, wiggles, pounces */
            const WALK0 = 3700, WALK1 = 6000, X0 = -30, X1 = LOGO.x - 31 * CAT_S, GROUND = LOGO.y + 54 * LOGO.k, K = 1.3 * CAT_S;
            const walk = $('walk'), sit = $('sit'), sh = $('shadow');
            const [tx, ty] = toStage([27.5, 0.5]);
            const LAND = 7050;
            if (t < LAND) {
                set(sit, 'opacity', 0);
                const u = prog(t, WALK0, WALK1 - WALK0);
                const d = u < 0.7 ? u : 0.7 + (u - 0.7) - (u - 0.7) ** 2 / 0.6;
                let x = lerp(X0, X1, d / 0.85), y = GROUND, rot = 0;
                let phase = (x - X0) * 0.3;
                let pose: Parameters<typeof walkPose>[1] = {};
                if (t > WALK1) {
                    const look = E.inOutCubic(prog(t, 6000, 300));
                    const gather = E.inOutCubic(prog(t, 6250, 250));
                    const wig = Math.sin(Math.PI * prog(t, 6400, 300));
                    pose = { lookUp: look * (1 - prog(t, 6700, 100)), crouch: gather, wiggle: wig };
                    phase = (X1 - X0) * 0.3 + (t > 6400 ? (t - 6400) / 60 : 0);
                }
                if (t > 6700) {
                    const j = prog(t, 6700, 380);
                    x = lerp(X1, tx, E.inOutCubic(j)); y = lerp(GROUND, ty, j) - 46 * CAT_S * Math.sin(Math.PI * j);
                    rot = lerp(-30, 12, E.inOutCubic(j));
                    pose = { air: Math.sin(Math.PI * Math.min(1, j * 1.15)), stretch: Math.max(0, 1 - j * 2.5), crouch: Math.max(0, 1 - j * 6) };
                    phase = (X1 - X0) * 0.3;
                }
                walkPose(phase, pose);
                set(walk, 'opacity', t > WALK0 ? 1 : 0);
                set(walk, 'transform', `translate(${x} ${y}) rotate(${rot}) scale(${K})`);
                set(sh, 'cx', x);
                set(sh, 'rx', 14 * CAT_S * (1 - clamp((GROUND - y) / 60) * 0.6));
                set(sh, 'opacity', t > WALK0 && t < 6950 ? (0.13 * (1 - clamp((GROUND - y) / 60))).toFixed(3) : 0);
            } else {
                /* 4. lands on the O and looks around; 5. hops down towards the chair */
                set(sh, 'opacity', 0);
                const it = t - LAND;
                if (t < 8250) {
                    set(walk, 'opacity', 0); set(sit, 'opacity', 1);
                    const land = E.outBack(prog(t, LAND, 420), 2.4);
                    const prep = E.inOutCubic(prog(t, 7950, 300));
                    const sq = lerp(0.74, 1, land) - prep * 0.14;
                    const look = Math.sin(Math.PI * prog(t, 7350, 700)) * 0.9 - prep;
                    set(sit, 'transform', `translate(${tx - prep * 1.2} ${ty}) scale(${K * (2 - sq)} ${K * sq})`);
                    sitPose(it, look, prep);
                } else if (t < 8950) {
                    const j = prog(t, 8250, 700), v = 1 - j;
                    const x = v * v * tx + 2 * v * j * 52 + j * j * 130.3, y = v * v * ty + 2 * v * j * 48 + j * j * 164.6;
                    const k = lerp(K, 0.78, j);
                    set(sit, 'opacity', 0); set(walk, 'opacity', 1);
                    walkPose(0, { air: Math.sin(Math.PI * Math.min(1, j * 1.1)), stretch: Math.max(0, 1 - j * 3) });
                    set(walk, 'transform', `translate(${x} ${y}) rotate(${lerp(-30, 26, E.inOutCubic(j)) * -1}) scale(${-k} ${k})`);
                } else {
                    set(walk, 'opacity', 0);
                    const sq = lerp(0.76, 1, E.outBack(prog(t, 8950, 380), 2.4));
                    set(sit, 'opacity', 1);
                    set(sit, 'transform', `translate(130.3 164.6) scale(${0.78 * (2 - sq)} ${0.78 * sq})`);
                    sitPose(it, -0.3);
                }
            }

            /* 6. logo rises into the header position */
            const mv = E.inOutCubic(prog(t, 8300, 700)), kk = lerp(1, 8.9 / (54 * LOGO.k), mv);
            set($('lockup'), 'transform', `translate(160 ${lerp(100, 8.9, mv)}) scale(${kk}) translate(-160 -100)`);
        };

        let raf = 0, start: number | undefined, done = false;
        const loop = (now: number) => {
            start ??= now;
            const t = now - start;
            render(t);
            if (t >= END && !done) { done = true; finish(); }
            raf = requestAnimationFrame(loop);
        };

        let cancelled = false;
        const begin = () => { if (!cancelled) { layoutName(); render(0); raf = requestAnimationFrame(loop); } };
        // wait for the serif so letter widths are measured correctly
        (document.fonts?.load("16px 'Space Grotesk'") ?? Promise.resolve()).catch(() => {}).then(begin);

        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish(); };
        window.addEventListener('keydown', onKey);
        return () => {
            cancelled = true;
            cancelAnimationFrame(raf);
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [show]);

    if (!show) return null;

    return (
        <div
            className={`fixed inset-0 z-[300] bg-[#FAF6EF] transition-opacity duration-500 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            onClick={finish}
        >
            <svg ref={svgRef} viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" className="w-full h-full block" role="img" aria-label="Intro animation: Oh, right on time. The O and R become the OR logo, and a cat jumps onto it">
                <defs>
                    <mask id="i-cut" maskUnits="userSpaceOnUse" x="-300" y="-300" width="700" height="700">
                        <rect x="-300" y="-300" width="700" height="700" fill="#fff" />
                        <path d="M38.3671 38.3732C28.133 48.6046 14.692 51.7556 8.34592 45.4113C1.99988 39.067 5.15179 25.6295 15.3859 15.3982C25.62 5.16678 39.0608 2.01571 45.407 8.36008C51.753 14.7044 48.6012 28.1418 38.3671 38.3732Z" fill="#000" />
                    </mask>
                </defs>
                <g id="i-name" />
                <rect id="i-caret" x="160" y={BASE - FS * 0.78} width="0.35" height={FS * 0.95} fill="#5C7A4C" opacity="0" />
                <g id="i-lockup">
                    <g transform={`translate(${LOGO.x} ${LOGO.y}) scale(${LOGO.k})`}>
                        <g id="i-lc" opacity="0">
                            <g mask="url(#i-cut)">
                                <path fill="#5C7A4C" d="M54.0143 27C54.0143 41.9117 41.9228 54 27.0071 54C12.0915 54 0 41.9117 0 27C0 12.0883 12.0915 0 27.0071 0C41.9228 0 54.0143 12.0883 54.0143 27Z" />
                            </g>
                        </g>
                        <g id="i-lr" opacity="0">
                            <path fill="#5C7A4C" fillRule="evenodd" d="M59.9003 28.3608C58.5586 29.2387 56.9263 29.6777 55.0037 29.6777H55.9049C56.4498 29.6777 56.9738 29.692 57.4768 29.7207C56.688 29.7718 55.8637 29.7974 55.0037 29.7974H54.7034C56.5459 29.7974 57.9877 30.1267 59.0291 30.7853C60.0906 31.4438 60.8615 32.3317 61.3421 33.4492C61.8228 34.5467 62.1333 35.784 62.2733 37.1608C62.4135 38.5377 62.4938 39.9645 62.5136 41.441C62.5337 42.9177 62.5939 44.3446 62.694 45.7215C62.8142 47.0983 63.0944 48.3455 63.535 49.4631C63.9757 50.5606 64.6765 51.4385 65.6378 52.097C66.6191 52.7556 67.9811 53.0847 69.7232 53.0847C71.0451 53.0847 72.1564 52.9851 73.0578 52.7855C73.9589 52.6059 74.6497 52.3863 75.1304 52.127L75.0702 52.067C74.6497 52.2665 74.1591 52.4363 73.5984 52.5759C73.0377 52.7156 72.4369 52.7855 71.7961 52.7855C70.7346 52.7855 70.0136 52.3664 69.6332 51.5282C69.2527 50.6902 69.0423 49.5927 69.0024 48.2357C68.9623 46.8589 68.9323 45.3522 68.9122 43.7161C68.9122 42.0597 68.772 40.4134 68.4917 38.7771C68.2113 37.1209 67.6406 35.6142 66.7794 34.2573C65.9382 32.8804 64.6465 31.773 62.9041 30.935C61.5007 30.2519 59.6917 29.8472 57.4768 29.7207C59.6454 29.5803 61.5445 29.2467 63.1747 28.7199C65.4176 27.9816 67.1198 26.8241 68.2814 25.2477C69.4429 23.6513 70.0237 21.5562 70.0237 18.962C70.0237 16.3678 69.4028 14.2626 68.1612 12.6462C66.9196 11.01 65.1673 9.81266 62.9041 9.05437C57.1013 7.47624 50.8274 7.53063 47.3976 7.56033C46.9864 7.5639 46.6159 7.56711 46.2922 7.56711V7.68685C48.2149 7.68685 56.2055 8.28699 58.6086 9.58693C59.9102 10.1869 62.2634 11.5886 62.9643 13.2449C63.6653 14.8812 64.0157 16.7869 64.0157 18.962C64.0157 21.1371 63.6653 23.0327 62.9643 24.6492C62.2634 26.2456 61.242 27.4827 59.9003 28.3608Z" />
                        </g>
                    </g>
                </g>
                <g id="i-sit" opacity="0" />
                <ellipse id="i-shadow" cx="0" cy={LOGO.y + 54 * LOGO.k + 0.4} rx="14" ry="1.3" fill="#2B2B2B" opacity="0" />
                <g id="i-walk" opacity="0" />
            </svg>
            <button
                ref={skipRef}
                type="button"
                onClick={(e) => { e.stopPropagation(); finish(); }}
                className="absolute bottom-6 right-6 font-grotesk text-sm px-5 py-2.5 rounded-full border border-[#d8d4cb] bg-white text-[#1a1916] hover:border-[#5C7A4C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C7A4C]"
            >
                Skip intro
            </button>
        </div>
    );
};

export default IntroAnimation;
