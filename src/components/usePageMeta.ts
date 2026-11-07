import { useEffect } from 'react';

const DEFAULT_TITLE = 'Oendrila Roy | UI/UX Designer & Website Developer';
const DEFAULT_DESCRIPTION =
    'Oendrila Roy is a UI/UX designer and frontend developer in Hyderabad, India. She designs and builds websites, Shopify stores and digital products. Open to freelance projects and full-time roles.';

// Sets the browser tab title, meta description and canonical URL for the
// current page, and restores the site defaults when the page unmounts.
const usePageMeta = (title?: string, description?: string) => {
    useEffect(() => {
        document.title = title ?? DEFAULT_TITLE;
        const desc = document.querySelector('meta[name="description"]');
        desc?.setAttribute('content', description ?? DEFAULT_DESCRIPTION);
        const canonical = document.querySelector('link[rel="canonical"]');
        canonical?.setAttribute('href', `https://oendrila.com${window.location.pathname === '/' ? '/' : window.location.pathname}`);
        return () => {
            document.title = DEFAULT_TITLE;
            desc?.setAttribute('content', DEFAULT_DESCRIPTION);
        };
    }, [title, description]);
};

export default usePageMeta;
