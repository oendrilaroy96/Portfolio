import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';

const DEFAULT_PILL_CLASS =
    'shrink-0 h-10 px-5 inline-flex items-center justify-center rounded-full border border-coral text-[15px] text-gray-800 bg-white select-none';

// Auto-scrolling skill chips — drifts left continuously via rAF, and
// supports a manual drag to skim through faster; dragging pauses the
// auto-drift, and the track wraps seamlessly since the list is duplicated.
const SkillsMarquee = ({
    items,
    pillClassName,
    speed = 28,
}: {
    items: string[];
    pillClassName?: string;
    speed?: number;
}) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const isDragging = useRef(false);
    const [setWidth, setSetWidth] = useState(0);

    useEffect(() => {
        const measure = () => {
            if (trackRef.current) setSetWidth(trackRef.current.scrollWidth / 2);
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    useAnimationFrame((_, delta) => {
        if (isDragging.current || !setWidth) return;
        let next = x.get() - (delta / 1000) * speed;
        if (next <= -setWidth) next += setWidth;
        x.set(next);
    });

    const wrap = () => {
        if (!setWidth) return;
        const v = x.get();
        if (v <= -setWidth) x.set(v + setWidth);
        if (v > 0) x.set(v - setWidth);
    };

    return (
        <div className="overflow-hidden">
            <motion.div
                ref={trackRef}
                className="flex gap-3 w-fit cursor-grab active:cursor-grabbing"
                style={{ x }}
                drag="x"
                dragElastic={0.15}
                dragMomentum={false}
                onDragStart={() => { isDragging.current = true; }}
                onDrag={wrap}
                onDragEnd={() => { isDragging.current = false; }}
            >
                {[...items, ...items].map((tag, i) => (
                    <span key={`${tag}-${i}`} className={pillClassName ?? DEFAULT_PILL_CLASS}>
                        {tag}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default SkillsMarquee;
