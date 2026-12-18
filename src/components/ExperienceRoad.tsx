import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * A winding "road" timeline — a career-journey metaphor. Renders two
 * variants, toggled by breakpoint (both mounted, only one visible):
 *
 * - Desktop (`md:` and up): the original horizontal road, left to right,
 *   oldest at the start, newest at the end. Fixed pixel size so labels never
 *   get squeezed unreadable; not used on mobile since it would otherwise
 *   require horizontal swiping.
 * - Mobile (below `md`): a vertical road, top to bottom, oldest at the top,
 *   newest at the bottom, following the page's natural scroll direction.
 *   Labels sit to the right of the road instead of above/below it.
 *
 * In both, the avatar (following the path via SVG getPointAtLength, driven
 * by scroll progress) and each milestone's tick + label (revealed once the
 * avatar passes it) are scroll-linked; the road itself is drawn once and
 * stays static.
 */

export type RoadMilestone = {
    period: string;
    company: string;
    role: string;
    description: string;
};

const ROAD_COLOR = '#3a3a3f';
const PIN_COLOR = '#D64545';
const AVATAR_R = 30;

// "Jul 2018 - Dec 2020" -> "2018 - 2020" / "Aug 2025 - Present" -> "2025 - Present"
const shortYears = (period: string) => {
    const parts = period.split('-').map((s) => s.trim());
    const toYear = (s: string) => (s === 'Present' ? s : (s.match(/\d{4}/)?.[0] ?? s));
    return parts.map(toYear).join(' - ');
};

const ExperienceRoad = ({ milestones, avatarSrc }: { milestones: RoadMilestone[]; avatarSrc: string }) => (
    <>
        <div className="hidden md:block">
            <HorizontalRoad milestones={milestones} avatarSrc={avatarSrc} />
        </div>
        <div className="md:hidden">
            <VerticalRoad milestones={milestones} avatarSrc={avatarSrc} />
        </div>
    </>
);

// ---------------------------------------------------------------------------
// Desktop — horizontal, left to right
// ---------------------------------------------------------------------------

const VIEW_W = 1100;
const VIEW_H = 460;
const MARGIN_X = 70;
const WAVE_AMP = 70;
const BASE_Y = 245;
const TICK_LEN = 56;
const LABEL_GAP = 10;
const LABEL_HEIGHT = 84;
const LABEL_WIDTH = 230;

type Waypoint = { x: number; y: number; up: boolean };
type PathNode = { x: number; y: number; flat?: boolean };

// Relative height at each waypoint, as a multiple of WAVE_AMP (negative = up
// the page = a peak, positive = down = a valley) — matches the hand-drawn
// reference: flat start, rising hill, a taller hill, a dip below baseline,
// then a final rise that flattens out. Falls back to a simple alternating
// wave for any other milestone count.
const REFERENCE_PATTERN = [0, -1, -1.6, 1, -1.3];

// The reference sketch dips back down between the two consecutive "up"
// waypoints (Compass -> Brokenatom) before climbing to the taller hill,
// rather than curving straight from one hilltop to the next. This inserts
// that unlabeled via-point between milestone indices `after` and `after + 1`.
const EXTRA_DIP = { after: 1, mult: -0.1 };

// Width of the flat plateau each milestone sits on (matches the sketch's
// flat-topped hills/valleys rather than pointed sine peaks).
const PLATEAU_HALF = 45;

// Straight lead-in/out, flat plateaus at each waypoint, and smooth
// horizontal S-curves for the transitions between them (control points at
// the transition's horizontal midpoint) — the same technique the vertical
// version used with x/y swapped.
const buildRoadPath = (nodes: PathNode[]) => {
    if (nodes.length === 0) return '';
    const pts: { x: number; y: number }[] = [];
    nodes.forEach((n) => {
        if (n.flat) {
            pts.push({ x: n.x - PLATEAU_HALF, y: n.y });
            pts.push({ x: n.x + PLATEAU_HALF, y: n.y });
        } else {
            pts.push({ x: n.x, y: n.y });
        }
    });

    let d = `M ${pts[0].x - MARGIN_X} ${pts[0].y} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        if (p0.y === p1.y) {
            d += ` L ${p1.x} ${p1.y}`;
        } else {
            const midX = (p0.x + p1.x) / 2;
            d += ` C ${midX} ${p0.y} ${midX} ${p1.y} ${p1.x} ${p1.y}`;
        }
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x + MARGIN_X} ${last.y}`;
    return d;
};

const HorizontalRoad = ({ milestones, avatarSrc }: { milestones: RoadMilestone[]; avatarSrc: string }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const avatarGroupRef = useRef<SVGGElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start 0.6', 'end 0.7'],
    });

    const isReference = milestones.length === REFERENCE_PATTERN.length;
    const points: Waypoint[] = milestones.map((_, i) => {
        const x = milestones.length === 1
            ? VIEW_W / 2
            : MARGIN_X + (i * (VIEW_W - 2 * MARGIN_X)) / (milestones.length - 1);
        const mult = isReference
            ? REFERENCE_PATTERN[i]
            : (i === 0 ? 0 : (i % 2 === 1 ? -1 : 1));
        const up = mult < 0;
        const y = BASE_Y + mult * WAVE_AMP;
        return { x, y, up };
    });

    // Every milestone sits on a flat plateau; when matching the reference
    // pattern, splice in the unlabeled dip between Compass and Brokenatom.
    const pathNodes: PathNode[] = points.flatMap((p, i) => {
        const node: PathNode = { x: p.x, y: p.y, flat: true };
        if (isReference && i === EXTRA_DIP.after) {
            const next = points[i + 1];
            const dip: PathNode = { x: (p.x + next.x) / 2, y: BASE_Y + EXTRA_DIP.mult * WAVE_AMP };
            return [node, dip];
        }
        return [node];
    });
    const d = buildRoadPath(pathNodes);

    // Move the avatar along the actual rendered path length, not just the
    // straight-line waypoints, so it follows the curves rather than cutting
    // corners.
    useEffect(() => {
        const moveTo = (v: number) => {
            const path = pathRef.current;
            const group = avatarGroupRef.current;
            if (!path || !group) return;
            const len = path.getTotalLength();
            const clamped = Math.max(0, Math.min(1, v));
            const pt = path.getPointAtLength(clamped * len);
            group.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
        };
        moveTo(scrollYProgress.get());
        const unsubscribe = scrollYProgress.on('change', moveTo);
        return unsubscribe;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div
            ref={sectionRef}
            className="w-full rounded-3xl overflow-hidden py-20 px-0 border border-[#e4e3de]"
            style={{ background: 'linear-gradient(135deg, #EAF0FB, #FBEDE7, #EFF5EA)' }}
        >
            <svg
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                className="block mx-auto w-full h-auto"
                aria-hidden
            >
                {/* Road */}
                <path ref={pathRef} d={d} fill="none" stroke={ROAD_COLOR} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />
                <path d={d} fill="none" stroke="#fff" strokeWidth={3.5} strokeDasharray="18 18" strokeLinecap="round" />

                {milestones.map((m, i) => {
                    const fraction = milestones.length === 1 ? 0 : i / (milestones.length - 1);
                    return (
                        <Milestone
                            key={`${m.period}-${m.company}`}
                            point={points[i]}
                            milestone={m}
                            scrollYProgress={scrollYProgress}
                            revealAt={fraction}
                        />
                    );
                })}

                {/* Avatar — the profile photo, clipped to a circle, riding the path. */}
                <g ref={avatarGroupRef}>
                    <circle r={AVATAR_R + 5} fill="#fff" />
                    <clipPath id="avatar-clip-h">
                        <circle r={AVATAR_R} />
                    </clipPath>
                    <image
                        href={avatarSrc}
                        x={-AVATAR_R}
                        y={-AVATAR_R}
                        width={AVATAR_R * 2}
                        height={AVATAR_R * 2}
                        clipPath="url(#avatar-clip-h)"
                        preserveAspectRatio="xMidYMid slice"
                    />
                    <circle r={AVATAR_R} fill="none" stroke={PIN_COLOR} strokeWidth={4} />
                </g>
            </svg>
        </div>
    );
};

const Milestone = ({
    point,
    milestone,
    scrollYProgress,
    revealAt,
}: {
    point: Waypoint;
    milestone: RoadMilestone;
    scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
    revealAt: number;
}) => {
    const opacity = useTransform(scrollYProgress, [Math.max(0, revealAt - 0.1), revealAt], [0, 1]);
    const y = useTransform(scrollYProgress, [Math.max(0, revealAt - 0.1), revealAt], [point.up ? 14 : -14, 0]);

    // Tick mark crosses the road at the waypoint; the label sits just beyond
    // whichever end of the tick is clear of the road — above it on a peak,
    // below it in a valley — directly on the road, no card/box.
    const tickY1 = point.y - TICK_LEN / 2;
    const tickY2 = point.y + TICK_LEN / 2;
    const labelY = point.up ? tickY1 - LABEL_GAP - LABEL_HEIGHT : tickY2 + LABEL_GAP;
    // Keep the label from running past either edge of the road (it still
    // starts near the pin everywhere in between).
    const labelX = Math.max(30, Math.min(point.x - 70, VIEW_W - LABEL_WIDTH - 10));

    return (
        <motion.g style={{ opacity, y }}>
            <line x1={point.x} y1={tickY1} x2={point.x} y2={tickY2} stroke={PIN_COLOR} strokeWidth={3} />
            <circle cx={point.x} cy={point.y} r={5} fill={PIN_COLOR} />
            <circle cx={point.x} cy={point.up ? tickY1 : tickY2} r={5} fill={PIN_COLOR} />
            <foreignObject x={labelX} y={labelY} width={LABEL_WIDTH} height={LABEL_HEIGHT}>
                <div className="font-grotesk text-left">
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-[#6b6962]">{shortYears(milestone.period)}</span>
                    <span className="block font-bold text-lg text-[#1a1916] leading-tight mt-1">{milestone.company}</span>
                    <span className="block text-[13px] text-[#6a6860] leading-snug mt-1">{milestone.description}</span>
                </div>
            </foreignObject>
        </motion.g>
    );
};

// ---------------------------------------------------------------------------
// Mobile — vertical, top to bottom
// ---------------------------------------------------------------------------

const VIEW_W_V = 380;
const MARGIN_Y_V = 60;
const GAP_Y_V = 190;
// Extra room below the last waypoint so its label's last line (label
// height is derived from GAP_Y_V) isn't clipped by the card's rounded edge.
const LABEL_BOTTOM_PAD_V = 140;
const WAVE_AMP_X = 55;
const BASE_X_V = VIEW_W_V / 2;
const TICK_LEN_V = 46;
// Wide enough to clear the avatar (it can sit dead-centre on the road at
// the first/last, unleaned waypoints) as well as the road's own stroke.
const LABEL_GAP_V = 38;
const LABEL_MARGIN_V = 14;
const PLATEAU_HALF_V = 28;
// Each label sits on the side OPPOSITE its own waypoint's lean (road curves
// left -> label on the right, and vice versa), measured from the road's
// centreline so both columns get the same width regardless of side.
const LABEL_WIDTH_V = BASE_X_V - LABEL_GAP_V - LABEL_MARGIN_V;

type WaypointV = { x: number; y: number; labelLeft: boolean };
type PathNodeV = { x: number; y: number; flat?: boolean };

// Deterministic (not Math.random, which would jitter on every re-render)
// lean sequence for the interior waypoints — irregular rather than a
// predictable alternating left-right-left zigzag.
const LEAN_PATTERN = [-1, 1, 1, -1, 1, -1, -1, 1];

// Same flat-plateau + smooth-curve technique as the horizontal road, with
// the travel axis swapped to vertical: plateaus extend along y, and curve
// control points land at the transition's vertical midpoint.
const buildRoadPathVertical = (nodes: PathNodeV[]) => {
    if (nodes.length === 0) return '';
    const pts: { x: number; y: number }[] = [];
    nodes.forEach((n) => {
        if (n.flat) {
            pts.push({ x: n.x, y: n.y - PLATEAU_HALF_V });
            pts.push({ x: n.x, y: n.y + PLATEAU_HALF_V });
        } else {
            pts.push({ x: n.x, y: n.y });
        }
    });

    let d = `M ${pts[0].x} ${pts[0].y - MARGIN_Y_V} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        if (p0.x === p1.x) {
            d += ` L ${p1.x} ${p1.y}`;
        } else {
            const midY = (p0.y + p1.y) / 2;
            d += ` C ${p0.x} ${midY} ${p1.x} ${midY} ${p1.x} ${p1.y}`;
        }
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x} ${last.y + MARGIN_Y_V}`;
    return d;
};

const VerticalRoad = ({ milestones, avatarSrc }: { milestones: RoadMilestone[]; avatarSrc: string }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const avatarGroupRef = useRef<SVGGElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start 0.75', 'end 0.8'],
    });

    const points: WaypointV[] = milestones.map((_, i) => {
        const y = MARGIN_Y_V + i * GAP_Y_V;
        // First and last stay centred (clean lead-in/out); the rest lean
        // left/right in a shuffled order so the road — and its opposite-side
        // labels — don't fall into a predictable left-right-left zigzag.
        const mult = i === 0 || i === milestones.length - 1 ? 0 : LEAN_PATTERN[(i - 1) % LEAN_PATTERN.length];
        const x = BASE_X_V + mult * WAVE_AMP_X;
        return { x, y, labelLeft: mult >= 0 };
    });
    // The last milestone's label has no "next plateau" below it to give it
    // room (every other label is spaced by GAP_Y_V), so its 3-line text
    // needs its own extra allowance or the container clips its last line.
    const viewH = MARGIN_Y_V * 2 + (milestones.length - 1) * GAP_Y_V + LABEL_BOTTOM_PAD_V;

    const pathNodes: PathNodeV[] = points.map((p) => ({ x: p.x, y: p.y, flat: true }));
    const d = buildRoadPathVertical(pathNodes);

    useEffect(() => {
        const moveTo = (v: number) => {
            const path = pathRef.current;
            const group = avatarGroupRef.current;
            if (!path || !group) return;
            const len = path.getTotalLength();
            const clamped = Math.max(0, Math.min(1, v));
            const pt = path.getPointAtLength(clamped * len);
            group.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
        };
        moveTo(scrollYProgress.get());
        const unsubscribe = scrollYProgress.on('change', moveTo);
        return unsubscribe;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div
            ref={sectionRef}
            className="w-full rounded-3xl overflow-hidden py-0 md:py-14 px-2 md:px-0 border border-[#e4e3de]"
            style={{ background: 'linear-gradient(135deg, #EAF0FB, #FBEDE7, #EFF5EA)' }}
        >
            <svg viewBox={`0 0 ${VIEW_W_V} ${viewH}`} className="block mx-auto w-full h-auto" aria-hidden>
                <path ref={pathRef} d={d} fill="none" stroke={ROAD_COLOR} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
                <path d={d} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="14 14" strokeLinecap="round" />

                {milestones.map((m, i) => {
                    const fraction = milestones.length === 1 ? 0 : i / (milestones.length - 1);
                    return (
                        <MilestoneVertical
                            key={`${m.period}-${m.company}`}
                            point={points[i]}
                            milestone={m}
                            scrollYProgress={scrollYProgress}
                            revealAt={fraction}
                        />
                    );
                })}

                <g ref={avatarGroupRef}>
                    <circle r={AVATAR_R - 4} fill="#fff" />
                    <clipPath id="avatar-clip-v">
                        <circle r={AVATAR_R - 8} />
                    </clipPath>
                    <image
                        href={avatarSrc}
                        x={-(AVATAR_R - 8)}
                        y={-(AVATAR_R - 8)}
                        width={(AVATAR_R - 8) * 2}
                        height={(AVATAR_R - 8) * 2}
                        clipPath="url(#avatar-clip-v)"
                        preserveAspectRatio="xMidYMid slice"
                    />
                    <circle r={AVATAR_R - 8} fill="none" stroke={PIN_COLOR} strokeWidth={3} />
                </g>
            </svg>
        </div>
    );
};

const MilestoneVertical = ({
    point,
    milestone,
    scrollYProgress,
    revealAt,
}: {
    point: WaypointV;
    milestone: RoadMilestone;
    scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
    revealAt: number;
}) => {
    const opacity = useTransform(scrollYProgress, [Math.max(0, revealAt - 0.1), revealAt], [0, 1]);
    const x = useTransform(scrollYProgress, [Math.max(0, revealAt - 0.1), revealAt], [point.labelLeft ? -14 : 14, 0]);

    // Horizontal tick crosses the road at the waypoint; the label sits on
    // whichever side is opposite this waypoint's lean, measured from the
    // road's centreline so it always has a full, uncramped column to sit in.
    const tickX1 = point.x - TICK_LEN_V / 2;
    const tickX2 = point.x + TICK_LEN_V / 2;
    const labelX = point.labelLeft ? LABEL_MARGIN_V : BASE_X_V + LABEL_GAP_V;
    const labelY = point.y - 26;

    return (
        <motion.g style={{ opacity, x }}>
            <line x1={tickX1} y1={point.y} x2={tickX2} y2={point.y} stroke={PIN_COLOR} strokeWidth={3} />
            <circle cx={point.x} cy={point.y} r={5} fill={PIN_COLOR} />
            <circle cx={point.labelLeft ? tickX1 : tickX2} cy={point.y} r={5} fill={PIN_COLOR} />
            <foreignObject x={labelX} y={labelY} width={LABEL_WIDTH_V} height={GAP_Y_V - 20}>
                <div className={`font-grotesk ${point.labelLeft ? 'text-right' : 'text-left'}`}>
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-[#6b6962]">{shortYears(milestone.period)}</span>
                    <span className="block font-bold text-base text-[#1a1916] leading-tight mt-1">{milestone.company}</span>
                    <span className="block text-sm text-[#6a6860] leading-snug mt-1">{milestone.description}</span>
                </div>
            </foreignObject>
        </motion.g>
    );
};

export default ExperienceRoad;
