// The orange tabby from the homepage intro, sitting. Replaces the old cat image
// on the chair so the intro cat and the hero cat are the same character.
// Idle motion (tail swish, blink) is CSS only and turns off for reduced motion.
const OR = '#EDB07A', DK = '#D5864C', CR = '#FBF1E4', PK = '#EBA5A0', EY = '#8FA84A', PU = '#2B2420', WH = '#A8927C';
const TAIL = 'M4.5 -1.2 C11 -1 12.6 -6.5 10 -10.8';

const SittingCat = ({ className = '' }: { className?: string }) => (
    <svg viewBox="-9.5 -29 23 30.5" className={`sitting-cat ${className}`} role="img" aria-label="Orange cat sitting on the chair">
        <g className="sitting-cat__tail">
            <path d={TAIL} fill="none" stroke={OR} strokeWidth="2.6" strokeLinecap="round" />
            <path d={TAIL} fill="none" stroke={DK} strokeWidth="2.7" strokeDasharray="1.3 2.6" strokeDashoffset="-1.5" />
        </g>
        <ellipse cx="-4.6" cy="-3.7" rx="3.9" ry="3.8" fill={OR} />
        <ellipse cx="4.6" cy="-3.7" rx="3.9" ry="3.8" fill={OR} />
        <path d="M-5.2 -.5 C-7.4 -6 -5.6 -13 -3 -16.2 L3 -16.2 C5.6 -13 7.4 -6 5.2 -.5Z" fill={OR} />
        <ellipse cx="0" cy="-9.4" rx="2.7" ry="4.7" fill={CR} />
        <g stroke={DK} strokeWidth=".95" strokeLinecap="round" fill="none">
            <path d="M-6.6 -5.6 q1.6 .3 2.3 1.6" /><path d="M6.6 -5.6 q-1.6 .3 -2.3 1.6" />
            <path d="M-6 -9.4 q1.4 .2 2 1.2" /><path d="M6 -9.4 q-1.4 .2 -2 1.2" />
        </g>
        <ellipse cx="-2" cy="-.7" rx="1.9" ry="1.1" fill={CR} />
        <ellipse cx="2" cy="-.7" rx="1.9" ry="1.1" fill={CR} />
        <g>
            <polygon points="-5.4,-21.4 -4.7,-28 -1.3,-24.6" fill={OR} stroke={OR} strokeWidth=".7" strokeLinejoin="round" />
            <polygon points="-4.5,-22.6 -4.2,-26.3 -2.3,-24.4" fill={PK} />
            <polygon points="5.4,-21.4 4.7,-28 1.3,-24.6" fill={OR} stroke={OR} strokeWidth=".7" strokeLinejoin="round" />
            <polygon points="4.5,-22.6 4.2,-26.3 2.3,-24.4" fill={PK} />
            <ellipse cx="0" cy="-21.2" rx="6" ry="5.1" fill={OR} />
            <path d="M-1.3 -26 l.35 2 M0 -26.3 v2.2 M1.3 -26 l-.35 2" stroke={DK} strokeWidth=".75" strokeLinecap="round" />
            <path d="M-6 -20.6 l1.6 .3 M6 -20.6 l-1.6 .3" stroke={DK} strokeWidth=".7" strokeLinecap="round" />
            <ellipse cx="-1.05" cy="-18.9" rx="1.55" ry="1.25" fill={CR} />
            <ellipse cx="1.05" cy="-18.9" rx="1.55" ry="1.25" fill={CR} />
            <path d="M-.85 -20.15 h1.7 l-.85 .95z" fill={PK} />
            <g className="sitting-cat__eyes">
                <ellipse cx="-2.3" cy="-21.7" rx="1.05" ry="1.25" fill={EY} />
                <ellipse cx="-2.3" cy="-21.7" rx=".3" ry="1" fill={PU} />
                <ellipse cx="2.3" cy="-21.7" rx="1.05" ry="1.25" fill={EY} />
                <ellipse cx="2.3" cy="-21.7" rx=".3" ry="1" fill={PU} />
            </g>
            <path d="M-2.4 -19 L-6.8 -19.7 M-2.4 -18.6 L-6.6 -18 M2.4 -19 L6.8 -19.7 M2.4 -18.6 L6.6 -18" stroke={WH} strokeWidth=".22" />
        </g>
    </svg>
);

export default SittingCat;
