import ProductPage from '../../components/project/ProductPage';
import hero from '../../assets/Projects/Superatom/Platform.webp';
import features from '../../assets/Projects/Superatom/Features.webp';
import inventory from '../../assets/Projects/Superatom/Inventory.webp';

const SuperatomPlatform = () => (
    <ProductPage
        slug="superatom-platform"
        eyebrow="Platform Design · Superatom · 2026"
        title={<>Designing the Superatom <br className="hidden md:block" /> decision-intelligence platform</>}
        metaTitle="Superatom Platform | Oendrila Roy"
        metaDescription="Platform design for Superatom, an AI decision-intelligence product for enterprise supply chains."
        heroImage={hero}
        heroAlt="Superatom platform interface"
        facts={[
            { label: 'Role', value: 'Product Designer' },
            { label: 'Timeline', value: '2026, in progress' },
            { label: 'Scope', value: 'Platform UI • Natural-language interface • Inventory views' },
            { label: 'Client', value: 'Superatom' },
            { label: 'Industry', value: 'Enterprise software • Supply chain' },
        ]}
        overview={[
            'Superatom brings together enterprise data, business context and rules, and AI to help teams make decisions about inventory every day.',
            'I am designing the platform itself: how people ask questions in plain language, see inventory across plants and warehouses, and act on what the system recommends.',
        ]}
        scope="Platform design · Natural-language chat interface · Inventory intelligence views"
        gallery={[
            { src: features, alt: 'Superatom platform features', caption: 'Platform features' },
            { src: inventory, alt: 'Superatom inventory intelligence views', caption: 'Inventory intelligence' },
        ]}
        note="This work is in progress and the platform is not public yet. A full write-up, covering the problem, the design decisions and the outcome, will be added when it ships."
        parent={{ label: 'See the Superatom brand & website case study', to: '/work/superatom' }}
    />
);

export default SuperatomPlatform;
