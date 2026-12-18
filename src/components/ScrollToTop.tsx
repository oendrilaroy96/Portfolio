import { useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ScrollToTop = () => {

    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const element = document.querySelector(hash);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        } else {
            window.scrollTo(0, 0);
        }

        // On a client-side route change, the new page's ScrollTriggers (e.g. the
        // case-study Body reveal) get created by their own mount effects *before*
        // the browser has actually settled at the scroll position set above — so
        // their start/end pixel ranges get computed against the old page's scroll
        // offset and end up permanently wrong. A refresh on the next frame (after
        // layout/scroll has settled) recalculates every active trigger against
        // the correct, current positions.
        requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
    }, [pathname, hash]);

    return (
        <div>

        </div>
    )
}

export default ScrollToTop
