import { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { catPeekArt } from './TravelCat';

/*
  The cat peeking over the top edge of the About photo.
  Place it inside a `relative` wrapper, before the photo card (which needs `relative z-10`).
  - Two paws hook over the edge first, then the head and tail rise from behind the card.
  - The eyes blink and follow the cursor.
  - Decorative only (aria-hidden). With reduced motion it is simply shown, without the rise or the eye tracking.
*/
const ART = catPeekArt('pk');
const U = 4.4;                      // px per drawing unit
const VB = { x: -9, w: 26 };        // shared horizontal frame so head and paws line up
const EDGE = -19.3;                 // drawing y that sits on the card's top edge (just under the eyes)
const TOP = -31;

// className: where along the edge (default: near the right corner). drop: px to sit lower than the wrapper's top,
// for things like headings whose letters start a little below the top of their box.
const PeekCat = ({ className = 'right-5', drop = 0 }: { className?: string; drop?: number }) => {
    const ref = useRef<SVGSVGElement>(null);
    const reduce = useReducedMotion();

    useEffect(() => {
        const svg = ref.current;
        if (!svg) return;
        svg.querySelector('[data-art]')!.innerHTML = ART;
        if (reduce) return;
        const pups = [...svg.querySelectorAll('[data-pup]')];
        const move = (e: PointerEvent) => {
            const r = svg.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width * 0.35), dy = e.clientY - (r.top + r.height * 0.7);
            const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
            pups.forEach((p) => p.setAttribute('transform', `translate(${((dx / d) * 0.5 * k).toFixed(2)} ${((dy / d) * 0.28 * k).toFixed(2)})`));
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
    }, [reduce]);

    // watch the (unmoving) frame the head rises in: the head itself starts hidden, so it can't be watched directly
    const frameRef = useRef<HTMLDivElement>(null);
    const seen = useInView(frameRef, { once: true, amount: 1 });
    const up = seen || !!reduce;
    return (
        <div aria-hidden="true" className="pointer-events-none">
            {/* head + tail: clipped at the card's top edge, so they rise from behind it */}
            <div ref={frameRef} className={`absolute overflow-hidden ${className}`} style={{ width: VB.w * U, height: (EDGE - TOP) * U, bottom: `calc(100% - ${drop}px)` }}>
                <motion.div
                    initial={reduce ? false : { y: '100%' }}
                    animate={{ y: up ? 0 : '100%' }}
                    transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.55 }}
                >
                    <svg ref={ref} viewBox={`${VB.x} ${TOP} ${VB.w} ${EDGE - TOP}`} width={VB.w * U} height={(EDGE - TOP) * U} className="block">
                        <g className="peek-cat__tail">
                            <path d="M10.6 -18 C10.4 -23 11.4 -27.2 13.4 -27.4 C14.6 -27.5 15 -26.4 14.4 -25.6" fill="none" stroke="#EDB07A" strokeWidth="2.3" strokeLinecap="round" />
                            <path d="M10.6 -18 C10.4 -23 11.4 -27.2 13.4 -27.4 C14.6 -27.5 15 -26.4 14.4 -25.6" fill="none" stroke="#FBF1E4" strokeWidth="2.3" strokeDasharray="1 2" strokeDashoffset="-1.6" opacity=".8" />
                        </g>
                        <g data-art />
                    </svg>
                </motion.div>
            </div>
            {/* paws hooked over the edge, in front of the card */}
            <motion.svg
                viewBox={`${VB.x} -1.7 ${VB.w} 3.4`}
                width={VB.w * U}
                height={3.4 * U}
                className={`absolute z-20 ${className}`}
                style={{ top: -1.25 * U + drop }}
                initial={reduce ? false : { opacity: 0, y: -6 }}
                animate={up ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, delay: 0.35 }}
            >
                {[-5.3, 5.3].map((x) => (
                    <g key={x}>
                        <ellipse cx={x} cy="0" rx="2.15" ry="1.35" fill="#FFFBF4" stroke="#D9C2A2" strokeWidth=".22" />
                        <path d={`M${x - 0.7} .9 v-.9 M${x + 0.7} .9 v-.9`} stroke="#CDB497" strokeWidth=".24" strokeLinecap="round" />
                    </g>
                ))}
            </motion.svg>
        </div>
    );
};

export default PeekCat;
