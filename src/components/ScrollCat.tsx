import { useEffect, useRef, type RefObject } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

/*
  The hero cat, driven by scroll. At the top of the page it sits on the chair.
  As the hero scrolls away it crouches, leaps down to the floor and walks out of
  the scene to the left. Scrolling back up plays it in reverse.

  Same artwork as the homepage intro. Distances are in multiples of the cat's own
  height, so it behaves the same in the desktop and mobile scenes.
  Reduced motion: the cat just stays on the chair.
*/

const OR = '#EDB07A', DK = '#D5864C', CR = '#FBF1E4', PK = '#EBA5A0', EY = '#8FA84A', PU = '#2B2420', WH = '#A8927C';
const BODY = 'M-13 -13 C-13 -18 -6 -19.6 2 -18.6 C6 -18.1 9 -17.6 10.6 -15.4 L10.2 -10 C7 -8.4 -3 -8 -9 -9 C-12 -9.5 -13.6 -11 -13 -13Z';
type Leg = [string, number, boolean, boolean, number];
const LEGS: Leg[] = [
    ['FF', 7.2, false, true, Math.PI], ['BF', -8.6, false, false, 0],
    ['FN', 7.2, true, true, 0], ['BN', -8.6, true, false, Math.PI],
];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, s: number, d: number) => clamp((t - s) / d);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const inOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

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

let counter = 0;

type Props = {
    /** the hero section whose scroll drives the cat */
    scrollTarget: RefObject<HTMLElement>;
    /** positions the cat on the chair (same classes the static cat used) */
    className?: string;
    /** how far down the floor is, in cat heights */
    drop?: number;
};

const ScrollCat = ({ scrollTarget, className = '', drop = 1.15 }: Props) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const uid = useRef(`sc${++counter}`).current;
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // progress = how far the page has scrolled, in viewport heights
    const { scrollY } = useScroll();
    const toP = (y: number) => y / (window.innerHeight || 800);
    void scrollTarget;

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        svg.querySelector('[data-walk]')!.innerHTML = WALK(uid);
        svg.querySelector('[data-sit]')!.innerHTML = SIT;
        draw(toP(scrollY.get()));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const draw = (p: number) => {
        const svg = svgRef.current, wrap = wrapRef.current;
        if (!svg || !wrap) return;
        if (reduce) p = 0;
        const q = <T extends Element>(sel: string) => svg.querySelector<T>(sel)!;
        const sit = q('[data-sit]'), walk = q('[data-walk]');
        const H = wrap.offsetHeight || 100;           // 1 unit = one cat height (px)

        // timeline (viewport heights scrolled)
        const crouch = inOut(prog(p, 0.01, 0.05));
        const jump = prog(p, 0.07, 0.15);
        const walkOut = prog(p, 0.25, 0.3);

        let dx = 0, dy = 0, opacity = 1;
        if (jump <= 0) {
            sit.setAttribute('opacity', '1'); walk.setAttribute('opacity', '0');
            sit.setAttribute('transform', `scale(${1 + crouch * 0.06} ${1 - crouch * 0.12})`);
        } else {
            sit.setAttribute('opacity', '0'); walk.setAttribute('opacity', '1');
            const j = inOut(jump);
            // arc: forward-left and down onto the floor
            dx = lerp(0, -0.9, j) * H;
            dy = (drop * j - 0.55 * Math.sin(Math.PI * jump)) * H;
            const air = jump < 1 ? Math.sin(Math.PI * Math.min(1, jump * 1.1)) : 0;
            let phase = 0, rot = air ? lerp(-25, 18, j) : 0;
            if (walkOut > 0) {
                dx += -6 * walkOut * H;                // walks off to the left
                phase = walkOut * 40;
                rot = 0;
                opacity = 1 - prog(walkOut, 0.75, 0.25);
            }
            pose(phase, air);
            walk.setAttribute('transform', `translate(1.5 1) rotate(${-rot}) scale(-0.86 0.86)`);
        }
        wrap.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        wrap.style.opacity = String(opacity);
    };

    const pose = (phase: number, air: number) => {
        const svg = svgRef.current!;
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

    useMotionValueEvent(scrollY, 'change', (y) => draw(toP(y)));

    return (
        <div ref={wrapRef} className={`${className} will-change-transform pointer-events-none`}>
            <svg ref={svgRef} viewBox="-9.5 -29 23 30.5" overflow="visible" className="h-full w-auto block" role="img" aria-label="Orange cat sitting on the chair">
                <g data-sit />
                <g data-walk opacity="0" />
            </svg>
        </div>
    );
};

export default ScrollCat;
