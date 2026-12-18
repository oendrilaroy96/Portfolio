// Original illustration for the case study: scattered dashboards on one side,
// Superatom's atom in the middle, one clear decision on the other. A turbulence
// filter roughens the linework so it reads as hand drawn on paper.

const INK = '#0D1738';
const PURPLE = '#533AFD';
const LILAC = '#C7BDFF';
const ORANGE = '#FF7600';

const Sheet = ({ x, y, r, children }: { x: number; y: number; r: number; children: React.ReactNode }) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
        <rect x="6" y="8" width="150" height="104" rx="10" fill={INK} opacity="0.1" />
        <rect width="150" height="104" rx="10" fill="#FFFFFF" />
        <path d="M14 18h58" />
        {children}
    </g>
);

const StoryIllustration = () => (
    <figure className="flex flex-col gap-3">
        <svg
            viewBox="0 0 900 480"
            className="w-full h-auto rounded-xl border border-[#0D1738]/15"
            role="img"
            aria-label="Illustration: scattered dashboards flow into an atom and come out as one clear decision"
        >
            <defs>
                <filter id="sa-rough" x="-5%" y="-5%" width="110%" height="110%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
                    <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
                </filter>
                <filter id="sa-grain">
                    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" />
                    <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.16 0" />
                </filter>
            </defs>

            <rect width="900" height="480" fill="#F8F3EA" />
            <circle cx="452" cy="220" r="150" fill={LILAC} opacity="0.35" />
            <circle cx="760" cy="96" r="44" fill="#FFCEA3" opacity="0.8" />

            <g filter="url(#sa-rough)" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {/* too many dashboards */}
                <Sheet x={52} y={50} r={-8}>
                    <path d="M22 90V64h16v26M48 90V44h16v46M74 90V56h16v34" fill={LILAC} />
                    <path d="M100 90V74h16v16" fill={ORANGE} />
                </Sheet>
                <Sheet x={96} y={178} r={6}>
                    <path d="M16 82l24-20 22 10 26-34 24 16 22-20" />
                </Sheet>
                <Sheet x={40} y={300} r={-4}>
                    <circle cx="44" cy="64" r="24" fill={LILAC} />
                    <path d="M44 64V40a24 24 0 0 1 22 34z" fill={ORANGE} />
                    <path d="M84 50h50M84 66h38M84 82h46" />
                </Sheet>

                {/* threads into the atom */}
                <g strokeDasharray="4 10">
                    <path d="M214 100C290 96 320 190 376 208" />
                    <path d="M262 236C300 250 330 224 376 224" />
                    <path d="M200 340C292 350 318 258 378 240" />
                    <path d="M528 222C570 222 590 206 626 206" />
                </g>

                {/* the atom */}
                <ellipse cx="452" cy="222" rx="96" ry="36" />
                <ellipse cx="452" cy="222" rx="96" ry="36" transform="rotate(60 452 222)" />
                <ellipse cx="452" cy="222" rx="96" ry="36" transform="rotate(-60 452 222)" />
                <circle cx="452" cy="222" r="30" fill={PURPLE} />
                <circle cx="548" cy="222" r="9" fill={ORANGE} />
                <circle cx="404" cy="139" r="9" fill="#FFFFFF" />
                <circle cx="404" cy="305" r="9" fill={LILAC} />

                {/* one clear decision */}
                <g transform="translate(628 138) rotate(3)">
                    <rect x="8" y="10" width="208" height="140" rx="14" fill={INK} opacity="0.12" stroke="none" />
                    <rect width="208" height="140" rx="14" fill="#FFFFFF" />
                    <circle cx="44" cy="46" r="22" fill={ORANGE} />
                    <path d="M33 46l8 9 15-18" stroke="#FFFFFF" strokeWidth="4" />
                    <path d="M80 36h100M80 56h70M22 90h164" />
                    <rect x="22" y="104" width="92" height="22" rx="11" fill={PURPLE} />
                </g>

                {/* desk */}
                <path d="M24 438H876" strokeWidth="3" />
                <rect x="388" y="356" width="128" height="72" rx="8" fill={INK} />
                <path d="M362 428h180l-8 10H370z" fill="#FFFFFF" />
                <circle cx="452" cy="392" r="8" fill={ORANGE} stroke="none" />
                <path d="M626 438v-44h46v44z" fill={ORANGE} />
                <path d="M672 402c24 0 24 26 0 26M638 380c-8-10 8-14 0-24M656 380c-8-10 8-14 0-24" />
                <path d="M758 438l-8-40h56l-8 40z" fill="#FFCEA3" />
                <path d="M778 398c-2-34-24-46-40-44 2 26 18 40 40 44zM778 398c0-42 18-62 40-64 2 30-12 56-40 64z" fill={LILAC} />
            </g>

            <rect width="900" height="480" filter="url(#sa-grain)" />

            <g fill={INK} fontFamily="Manrope, sans-serif" fontSize="17" fontWeight="600" textAnchor="middle">
                <text x="140" y="464">Many dashboards</text>
                <text x="452" y="464">One intelligence layer</text>
                <text x="730" y="330">A clear decision</text>
            </g>
        </svg>
    </figure>
);

export default StoryIllustration;
