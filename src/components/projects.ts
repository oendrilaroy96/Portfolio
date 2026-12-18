import Mindlabs from '../assets/Projects/Mindlabs/Cover-poster.webp';
import MindlabsVideo from '../assets/Projects/Mindlabs/website-video.mp4';
import SpashtaPoster from '../assets/Projects/Spashta/Cover-poster.webp';
import SpashtaVideo from '../assets/Projects/Spashta/Cover.mp4';
import PHCompass from '../assets/Projects/PHCompass/Cover-poster.webp';
import PHCompassVideo from '../assets/Projects/PHCompass/Cover.mp4';
import Taftampa from '../assets/Projects/TAFTAMPA/Cover-poster.webp';
import TaftampaVideo from '../assets/Projects/TAFTAMPA/Cover.mp4';
import Xenon from '../assets/Projects/Xenon/Cover.webp';
import Superatom from '../assets/Projects/Superatom/Cover-poster.webp';
import SuperatomPlatform from '../assets/Projects/Superatom/Platform-cover-poster.webp';
import SuperatomPlatformVideo from '../assets/Projects/Superatom/Platform-cover.mp4';
import MindlabsDashboard from '../assets/Projects/Mindlabs/Dashboard-cover-poster.webp';
import MindlabsDashboardVideo from '../assets/Projects/Mindlabs/Dashboard-cover.mp4';
import DubaiScent from '../assets/Projects/DubaiScent/Cover-poster.webp';
import DubaiScentVideo from '../assets/Projects/DubaiScent/Cover.mp4';

// `status` drives the dot colour on the index row (see STATUS_DOT in
// ProjectsPage.tsx — an unmapped label simply renders without a dot).
// `tags` are the short outcome/scope chips shown beside the status.
// `hidden: true` pulls a project out of the public listing, the "next
// project" rotation, and the homepage featured picks, without deleting its
// page or route — flip it back off to bring the project back.
export interface Project {
    id: number;
    slug: string;
    name: string;
    image: string;
    /** Optional looping cover video; `image` is its poster / reduced-motion fallback. */
    video?: string;
    /** Optional YouTube id shown muted and looping inside a laptop mock-up as the cover. */
    youtube?: string;
    description: string;
    year: number;
    status: string;
    tags: string[];
    borderColor: string;
    client?: string;
    hidden?: boolean;
    /** For an entry that shares a case study with another project: the page it opens. */
    to?: string;
    /** Short labels shown beside the title on the home page cards. */
    labels: string[];
}

// Newest work first. "Platform" / "Dashboard" entries are separate pieces of work that
// live inside their parent's case study, so they link to that page (see `to`).
const allProjects: Project[] = [
    {
        id: 7,
        slug: 'superatom',
        name: 'Superatom',
        image: Superatom,
        youtube: 'tFPYCzMh9OA',
        description: 'Branding, Website Design & Deck Design',
        year: 2026,
        status: 'Live',
        tags: ['Rebrand', 'React website', 'Decks'],
        borderColor: 'border-primary/35',
        labels: ['Branding', 'Website', 'Decks']
    },
    {
        id: 9,
        slug: 'superatom-platform',
        name: 'Superatom Platform',
        image: SuperatomPlatform,
        video: SuperatomPlatformVideo,
        description: 'Platform Design',
        year: 2026,
        status: 'Coming soon',
        tags: ['Platform UI'],
        borderColor: 'border-primary/35',
        labels: ['Platform', 'SaaS', 'AI']
    },
    {
        id: 1,
        slug: 'mindlabs',
        name: 'Mindlabs',
        image: Mindlabs,
        video: MindlabsVideo,
        description: 'Branding, Website Design & Deck Design',
        year: 2025,
        status: 'Live',
        tags: ['20+ assets', '3 brand identities', 'End-to-end', 'Design System'],
        borderColor: 'border-primary/35',
        labels: ['Branding', 'Website', 'Decks']
    },
    {
        id: 10,
        slug: 'mindlabs-dashboard',
        name: 'Mindlabs Dashboard',
        image: MindlabsDashboard,
        video: MindlabsDashboardVideo,
        description: 'Internal Dashboard & Platform Design',
        year: 2025,
        status: 'Coming soon',
        tags: ['Internal dashboard', 'Platform UI'],
        borderColor: 'border-primary/35',
        labels: ['Dashboard', 'Internal tool']
    },
    {
        id: 8,
        slug: 'dubai-scent',
        name: 'Dubai Scent',
        image: DubaiScent,
        video: DubaiScentVideo,
        description: 'Shopify Store Design & Build',
        year: 2026,
        status: 'Live',
        tags: ['Shopify', '80+ products'],
        borderColor: 'border-primary/35',
        labels: ['Shopify', 'E-commerce']
    },
    {
        id: 2,
        slug: 'phcompass',
        name: 'pH Compass',
        image: PHCompass,
        video: PHCompassVideo,
        description: '0→1 Product Design',
        year: 2025,
        status: 'Coming soon',
        tags: ['iOS + Android', '16 weeks', 'Phase 1'],
        borderColor: 'border-primary/30',
        labels: ['0→1', 'App', 'Healthcare'],
        // Matched against a testimonial's "company" field (case-insensitive
        // substring) in Testimonials.tsx to link a client quote back to the
        // case study it's actually about.
        client: 'Research Care Pty Ltd'
    },
    {
        id: 3,
        slug: 'spashta',
        name: 'Spashta',
        image: SpashtaPoster,
        video: SpashtaVideo,
        description: 'Website Design & Development',
        year: 2025,
        status: 'Live',
        tags: ['Multi-page site'],
        borderColor: 'border-primary/30',
        labels: ['Website']
    },
    {
        id: 5,
        slug: 'taftampa',
        name: 'TAFTAMPA',
        image: Taftampa,
        video: TaftampaVideo,
        description: 'Website Application with CMS, Events & Ticket Booking',
        year: 2024,
        status: 'Live',
        tags: ['Website + CMS', 'Events', 'Ticket booking'],
        borderColor: 'border-primary/40',
        labels: ['Website', 'CMS', 'Events']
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
        labels: ['IoT', 'Dashboard'],
        hidden: true
    },
];

export const projects = allProjects.filter((p) => !p.hidden);

/** The page a project card opens. */
export const projectPath = (p: Project) => p.to ?? `/work/${p.slug}`;
