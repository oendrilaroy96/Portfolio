import ProductPage from '../../components/project/ProductPage';
import overview from '../../assets/Projects/Mindlabs/Mindlabs_Dashboard.webp';
import sales from '../../assets/Projects/Mindlabs/Sales_Dashboard.webp';

const MindlabsDashboard = () => (
    <ProductPage
        slug="mindlabs-dashboard"
        eyebrow="Internal Dashboard & Platform · MindLabs · 2025"
        title={<>Designing MindLabs&rsquo; <br className="hidden md:block" /> internal dashboards</>}
        metaTitle="MindLabs Dashboard | Oendrila Roy"
        metaDescription="Design of the internal dashboards used by the MindLabs team."
        heroImage={overview}
        heroAlt="MindLabs internal dashboard on desktop and mobile"
        facts={[
            { label: 'Role', value: 'Product Designer' },
            { label: 'Timeline', value: '2025' },
            { label: 'Scope', value: '2 internal dashboards • Desktop and mobile' },
            { label: 'Built by', value: 'MindLabs developers, from my designs' },
            { label: 'Industry', value: 'Hardware • Internal tools' },
        ]}
        overview={[
            'MindLabs needed internal tools for its own team. I designed two dashboards, an overview and a sales view, for desktop and mobile.',
            'The dashboards are designed to match the MindLabs brand system, and both are in internal use. Developers built them from my designs.',
        ]}
        scope="Dashboard design · Sales view · Desktop and mobile layouts"
        gallery={[
            { src: overview, alt: 'MindLabs internal overview dashboard', caption: 'Overview dashboard' },
            { src: sales, alt: 'MindLabs internal sales dashboard', caption: 'Sales dashboard' },
        ]}
        note="A full write-up of the dashboards, covering the problem, the decisions and the results, is coming soon. The dashboards are part of the wider MindLabs brand and website project."
        parent={{ label: 'See the MindLabs brand system case study', to: '/work/mindlabs' }}
    />
);

export default MindlabsDashboard;
