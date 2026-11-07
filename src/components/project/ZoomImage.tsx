import { useRef, useState } from 'react';

// Hover-to-zoom for dense reference images (diagrams, screenshots with small
// text) where the point is to read detail, not just glance at a thumbnail.
// The image scales up under the cursor and the zoom follows mouse position —
// like a standard e-commerce product-image zoom — so moving the mouse pans
// across the enlarged image instead of only ever zooming toward one spot.
const ZoomImage = ({
    src,
    alt,
    className = '',
    imgClassName = '',
    fit = 'contain',
    zoom = 2,
}: {
    src: string;
    alt: string;
    className?: string;
    // Extra classes for the <img> itself — e.g. `object-top` for a crop that
    // shouldn't center vertically.
    imgClassName?: string;
    // 'contain' (default): the box hugs the image's natural size, like a
    // plain inline screenshot. 'cover': the image fills whatever box the
    // caller already sized (a fixed aspect-ratio or height container) and
    // crops to match — pass `className="absolute inset-0"` or `"w-full
    // h-full"` to match how the <img> it's replacing was positioned.
    fit?: 'contain' | 'cover';
    zoom?: number;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [origin, setOrigin] = useState('50% 50%');
    const [isZoomed, setIsZoomed] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setOrigin(`${x}% ${y}%`);
    };

    const imgBaseClass = fit === 'cover' ? 'w-full h-full object-cover' : 'w-full h-auto object-contain';

    return (
        <div
            ref={containerRef}
            className={`overflow-hidden cursor-zoom-in ${className}`}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
        >
            <img
                src={src}
                alt={alt}
                className={`${imgBaseClass} transition-transform duration-300 ease-out ${imgClassName}`}
                style={{ transform: isZoomed ? `scale(${zoom})` : 'scale(1)', transformOrigin: origin }}
            />
        </div>
    );
};

export default ZoomImage;
