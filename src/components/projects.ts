import Mindlabs from '../assets/Projects/Mindlabs/Mindlabs_Thumbnail.webp';
import PHCompass from '../assets/Projects/PHCompass/Thumbnail.webp';
import Taftampa from '../assets/Projects/TAFTAMPA/Cover.webp';
import Xenon from '../assets/Projects/Xenon/Cover.webp';
import Superatom from '../assets/Projects/Superatom/Thumbnail.webp';
import DubaiScent from '../assets/Projects/DubaiScent/Thumbnail.webp';

// `status` drives the dot colour on the index row (see STATUS_DOT in
// ProjectsPage.tsx — an unmapped label simply renders without a dot).
// `tags` are the short outcome/scope chips shown beside the status.
// `hidden: true` pulls a project out of the public listing, the "next
// project" rotation, and the homepage featured picks, without deleting its
// page or route — flip it back off to bring the project back.
const allProjects = [
    {
        id: 1,
        slug: 'mindlabs',
        name: 'Mindlabs',
        image: Mindlabs,
        description: 'Product Design & Development',
        year: 2025,
        status: 'Live',
        tags: ['20+ assets', '3 brand identities', 'End-to-end', 'Design System'],
        borderColor: 'border-primary/35'
    },
    {
        id: 7,
        slug: 'superatom',
        name: 'Superatom AI',
        image: Superatom,
        description: 'Brand & Website Design and Development',
        year: 2026,
        status: 'In progress',
        tags: ['Rebrand', 'React website'],
        borderColor: 'border-primary/35'
    },
    {
        id: 8,
        slug: 'dubai-scent',
        name: 'Dubai Scent',
        image: DubaiScent,
        description: 'Shopify Store Design & Build',
        year: 2026,
        status: 'Live',
        tags: ['Shopify', '80+ products'],
        borderColor: 'border-primary/35'
    },
    {
        id: 2,
        slug: 'phcompass',
        name: 'pH Compass',
        image: PHCompass,
        description: '0→1 Product Design',
        year: 2025,
        status: 'Coming soon',
        tags: ['iOS + Android', '16 weeks', 'Phase 1'],
        borderColor: 'border-primary/30',
        // Matched against a testimonial's "company" field (case-insensitive
        // substring) in Testimonials.tsx to link a client quote back to the
        // case study it's actually about.
        client: 'Research Care Pty Ltd'
    },
    {
        id: 5,
        slug: 'taftampa',
        name: 'TAFTAMPA',
        image: Taftampa,
        description: 'Website Design & Development',
        year: 2024,
        status: 'Live',
        tags: ['Website + CMS', 'Multi-page site'],
        borderColor: 'border-primary/40'
    },
    {
        id: 3,
        slug: 'spashta',
        name: 'Spashta',
        image: 'https://imagedelivery.net/qTJ_dJUnesPwzrKwl9Y1uQ/665477ac-caa4-4382-2ff9-15bcde970000/public',
        description: 'Website Design & Development',
        year: 2025,
        status: 'Live',
        tags: ['Multi-page site'],
        borderColor: 'border-primary/30',
        hidden: true
    },
    {
        id: 6,
        slug: 'xenon',
        name: 'Xenon',
        image: Xenon,
        description: 'IOT App Frontend Development',
        year: 2023,
        status: 'Live',
        tags: ['IoT dashboard', 'Frontend build'],
        borderColor: 'border-primary/30',
        hidden: true
    },
];

export const projects = allProjects.filter((p) => !p.hidden);
