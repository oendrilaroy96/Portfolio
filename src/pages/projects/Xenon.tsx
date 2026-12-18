import { ProjectHero, ProjectSidebar, ProjectSection, ProjectGallery } from '../../components/project';
import Container from '../../components/design-system/Container';
import NextProject from '../../components/NextProject';
import Cover from '../../assets/Projects/Xenon/Project.webp';

const projectDetails = [
    { label: "Client", value: "Alomind Labs" },
    { label: "Industry", value: "IoT Software" },
    { label: "Timeline", value: "2 months" },
    { label: "Year", value: "2023" },
    { label: "Team Size", value: "Solo" },
    { label: "Role", value: "UI/UX Design & Development" },
    { label: "Tools", value: "Figma, React, TailwindCSS, eCharts" },
];

const Xenon = () => {
    return (
        <>
        <Container maxWidth="default" className="pt-32">
            <ProjectHero
                title="Xenon"
                overview="Xenon is a powerful debugging platform for IoT (Internet of Things) devices, allowing users to monitor real-time data like location, temperature, humidity, pressure, and battery levels. It also supports adding new devices, updating firmware, and managing device settings with ease."
                image={Cover}
            />

            <div className='flex flex-col md:flex-row gap-5 md:gap-20 py-20'>
                <div className='w-full md:w-2/3 space-y-20'>
                    <ProjectSection title="The Challenge">
                        <p>IoT device management requires handling complex real-time data streams while providing an intuitive interface for non-technical users. The platform needed to visualize multiple data points simultaneously and allow seamless device management.</p>
                    </ProjectSection>

                    <ProjectSection title="My Role">
                        <p>I was responsible for designing the complete UI/UX of the application and developing the frontend interface. This included:</p>
                        <ul className="list-disc list-inside space-y-2">
                            <li>Creating wireframes and high-fidelity mockups in Figma</li>
                            <li>Designing the dashboard layout and data visualization patterns</li>
                            <li>Implementing the UI using React and TailwindCSS</li>
                            <li>Integrating dynamic charts with ECharts library</li>
                            <li>Ensuring responsive design across all devices</li>
                        </ul>
                    </ProjectSection>

                    <ProjectGallery
                        title="Dashboard Interface"
                        images={[
                            { src: "https://via.placeholder.com/1200x800/FAC1A8/333333?text=Add+Dashboard+Screenshot", alt: "Dashboard View" },
                            { src: "https://via.placeholder.com/600x400/FAC1A8/333333?text=Add+Device+Monitor", alt: "Device Monitoring" },
                            { src: "https://via.placeholder.com/600x400/FAC1A8/333333?text=Add+Data+Charts", alt: "Data Visualization" },
                        ]}
                        columns={1}
                    />

                    <ProjectSection title="Design Process">
                        <p>Using <strong className="text-coral-text">Figma</strong>, I created a design system that prioritized:</p>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong className="text-coral-text">Data Clarity:</strong> Clear hierarchy and visual grouping of device metrics</li>
                            <li><strong className="text-coral-text">Real-time Updates:</strong> Smooth transitions for live data changes</li>
                            <li><strong className="text-coral-text">User Flow:</strong> Intuitive navigation between devices and settings</li>
                            <li><strong className="text-coral-text">Responsive Layouts:</strong> Adaptive grids for desktop and mobile</li>
                        </ul>
                    </ProjectSection>

                    <ProjectSection title="Technical Implementation">
                        <p>The frontend was built with modern web technologies to ensure performance and maintainability:</p>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong className="text-coral-text">React:</strong> Component-based architecture for reusable UI elements</li>
                            <li><strong className="text-coral-text">TailwindCSS:</strong> Rapid styling with consistent design tokens</li>
                            <li><strong className="text-coral-text">eCharts:</strong> Interactive, real-time data visualization</li>
                            <li><strong className="text-coral-text">WebSocket:</strong> Live data streaming for device metrics</li>
                        </ul>
                    </ProjectSection>

                    <ProjectGallery
                        title="Device Management"
                        images={[
                            { src: "https://via.placeholder.com/800x500/FAC1A8/333333?text=Device+List", alt: "Device List" },
                            { src: "https://via.placeholder.com/400x700/FAC1A8/333333?text=Mobile+Interface", alt: "Mobile Interface" },
                        ]}
                        columns={2}
                    />

                    <ProjectSection title="Key Features">
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong className="text-coral-text">Real-time Monitoring:</strong> Live data updates for temperature, humidity, pressure, battery, and location</li>
                            <li><strong className="text-coral-text">Device Management:</strong> Add new devices, update firmware, and configure settings</li>
                            <li><strong className="text-coral-text">Data Visualization:</strong> Interactive charts showing historical trends and patterns</li>
                            <li><strong className="text-coral-text">Alerts & Notifications:</strong> Configurable thresholds for device parameters</li>
                        </ul>
                    </ProjectSection>

                    <ProjectSection title="Impact">
                        <p>The Xenon platform has significantly improved IoT device management for Alomind Labs:</p>
                        <ul className="list-disc list-inside space-y-2">
                            <li>Reduced debugging time through intuitive data visualization</li>
                            <li>Improved user satisfaction with clean, modern interface</li>
                            <li>Enabled real-time monitoring of thousands of devices</li>
                            <li>Scalable architecture supporting future feature expansion</li>
                        </ul>
                    </ProjectSection>
                </div>

                <ProjectSidebar
                    details={projectDetails}
                    websiteUrl="https://xenon.brokenatom.io/"
                />
            </div>
        </Container>
        <NextProject currentSlug="xenon" />
        </>
    );
};

export default Xenon;
