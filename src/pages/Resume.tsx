// A faithful HTML reproduction of Resume.pdf (src/assets/Resume.pdf) — same
// content, same layout, same type system (Archivo Black / JetBrains Mono /
// Lato) as the PDF that's already linked from the header nav. Styled with a
// scoped <style> block (selectors prefixed under .resume-doc) rather than
// Tailwind utilities, since the resume is its own fixed print-style document
// design, not part of the site's component system.
import { Link } from 'react-router-dom';
import ResumePdf from '../assets/Resume.pdf';
import Button from '../components/design-system/Button';
import usePageMeta from '../components/usePageMeta';

const Resume = () => {
    usePageMeta('Resume | Oendrila Roy', 'Resume of Oendrila Roy, UI/UX designer and frontend developer based in Hyderabad, India.');
    return (
        <div className="resume-doc">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=JetBrains+Mono:wght@400;500;700&family=Lato:wght@400;500;600;700&display=swap');

                .resume-doc {
                    --navy: #16233F;
                    --grey: #5A5A5A;
                    --bg: #FAF6EF;
                    --mono: 'JetBrains Mono', 'Consolas', monospace;
                    --heavy: 'Archivo Black', 'Arial Black', sans-serif;
                    --sans: 'Lato', sans-serif;
                }

                .resume-doc, .resume-doc * { box-sizing: border-box; }

                .resume-doc {
                    color: #2B2B2B;
                    font-family: var(--sans);
                }

                .resume-doc .page {
                    max-width: 850px;
                    margin: 0 auto;
                    padding: 0.42in 0.55in;
                    background: var(--bg);
                    border: 1px solid #e4e3de;
                    border-radius: 20px;
                    overflow: hidden;
                }

                .resume-doc header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-bottom: 14px;
                }

                .resume-doc .name {
                    font-family: var(--heavy);
                    font-size: 37px;
                    color: var(--navy);
                    line-height: 1;
                    margin: 0 0 8px 0;
                    letter-spacing: 0.5px;
                }

                .resume-doc .title-line {
                    font-family: var(--mono);
                    font-weight: 700;
                    font-size: 15px;
                    color: var(--navy);
                    margin: 0;
                }

                .resume-doc .contact {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    margin-top: 6px;
                    align-items: flex-start;
                    min-width: 230px;
                }

                .resume-doc .contact a, .resume-doc .contact span.row {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    font-family: var(--mono);
                    font-size: 12.5px;
                    color: var(--navy);
                    text-decoration: none;
                    white-space: nowrap;
                }

                .resume-doc .contact a:hover { text-decoration: underline; }

                .resume-doc .icon {
                    width: 16px;
                    height: 16px;
                    flex-shrink: 0;
                }

                .resume-doc h2.section {
                    font-family: var(--mono);
                    font-weight: 700;
                    font-size: 15.5px;
                    color: var(--navy);
                    letter-spacing: 0.5px;
                    margin: 0 0 9px 0;
                    padding: 0;
                }

                .resume-doc .body-grid {
                    display: grid;
                    grid-template-columns: 65% 35%;
                    gap: 0 28px;
                }

                .resume-doc .entry {
                    display: grid;
                    grid-template-columns: 128px 1fr;
                    gap: 0 12px;
                    margin-bottom: 11px;
                    break-inside: avoid;
                }

                .resume-doc .entry .company {
                    font-family: var(--mono);
                    font-weight: 700;
                    font-size: 12.5px;
                    color: var(--navy);
                    margin: 0 0 4px 0;
                    line-height: 1.3;
                }

                .resume-doc .entry .dates {
                    font-family: var(--mono);
                    font-size: 11.5px;
                    color: var(--grey);
                    margin: 0;
                }

                .resume-doc .entry .role {
                    font-family: var(--mono);
                    font-weight: 700;
                    font-size: 14.5px;
                    color: var(--navy);
                    margin: 0 0 2px 0;
                }

                .resume-doc .entry .location {
                    font-family: var(--mono);
                    font-size: 12px;
                    color: var(--grey);
                    margin: 0 0 6px 0;
                }

                .resume-doc .entry ul {
                    list-style: disc;
                    margin: 0;
                    padding-left: 17px;
                }

                .resume-doc .entry li {
                    font-family: var(--sans);
                    font-size: 12.5px;
                    line-height: 1.34;
                    color: #2B2B2B;
                    margin-bottom: 4px;
                }

                .resume-doc .entry li::marker { color: var(--navy); }

                .resume-doc .sidebar-section { margin-bottom: 20px; }

                .resume-doc .side-item {
                    font-family: var(--sans);
                    font-size: 13px;
                    color: var(--navy);
                    margin: 0 0 8px 0;
                }

                .resume-doc .edu-block { margin-bottom: 13px; }

                .resume-doc .edu-program {
                    font-family: var(--sans);
                    font-weight: 700;
                    font-size: 13px;
                    color: var(--navy);
                    margin: 0 0 2px 0;
                    line-height: 1.3;
                }

                .resume-doc .edu-school {
                    font-family: var(--sans);
                    font-size: 12px;
                    color: var(--grey);
                    margin: 0;
                }

                .resume-doc .edu-date {
                    font-family: var(--sans);
                    font-size: 11.5px;
                    color: #6b6b6b;
                    margin: 2px 0 0 0;
                }

                .resume-doc .sub-role { margin-top: 14px; }
                .resume-doc .sub-role:first-of-type { margin-top: 0; }

                @media (max-width: 820px) {
                    .resume-doc .page { padding: 0.42in 0.3in; }
                    .resume-doc .body-grid { grid-template-columns: 1fr; }
                    .resume-doc .entry { grid-template-columns: 1fr; gap: 2px 0; }
                    .resume-doc .entry .dates { margin-bottom: 8px; }
                }

                @media print {
                    .resume-doc { background: white; }
                    .resume-doc .page { width: auto; max-width: none; padding: 0; margin: 0; border: none; border-radius: 0; }
                    .resume-topbar { display: none; }
                    @page { size: Letter; margin: 0.55in 0.6in; }
                }
            `}</style>

            <div className="max-w-[850px] mx-auto px-6 xs:px-4 md:px-0 py-16 md:py-24">
                <div className="resume-topbar flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8 md:mb-10">
                    <h1 className="font-grotesk text-lg sm:text-xl text-[#9A968E] !leading-tight">
                        Download a copy or <Link to="/contact" className="font-bold underline text-[#2e2c28] hover:text-coral-ink transition-colors">get in touch</Link>.
                    </h1>
                    <a href={ResumePdf} download className="inline-block w-fit">
                        <Button
                            variant="primary"
                            size="sm"
                            icon={
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 3v12" />
                                    <path d="M7 10l5 5 5-5" />
                                    <path d="M4 19h16" />
                                </svg>
                            }
                        >
                            Download PDF
                        </Button>
                    </a>
                </div>

                <div className="page">
                    <header>
                        <div>
                            <p className="name">OENDRILA ROY</p>
                            <p className="title-line">UX/UI Designer</p>
                        </div>
                        <div className="contact">
                            <a href="https://oendrila.com" target="_blank" rel="noopener noreferrer">
                                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="#16233F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2c2.8 2.8 4 6.2 4 10s-1.2 7.2-4 10c-2.8-2.8-4-6.2-4-10s1.2-7.2 4-10z" /></svg>
                                oendrila.com
                            </a>
                            <a href="mailto:oendrilaroy96@gmail.com">
                                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="#16233F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M3 6l9 7 9-7" /></svg>
                                oendrilaroy96@gmail.com
                            </a>
                            <a href="https://www.linkedin.com/in/oendrilaroy/" target="_blank" rel="noopener noreferrer">
                                <svg className="icon" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#16233F" /><rect x="5.5" y="9.5" width="2.6" height="9" fill="#FAF6EF" /><circle cx="6.8" cy="6" r="1.6" fill="#FAF6EF" /><path d="M10.5 9.5h2.5v1.3c.5-.9 1.6-1.5 3-1.5 2.3 0 3.5 1.4 3.5 4.1v5.1h-2.6v-4.6c0-1.4-.5-2.2-1.7-2.2-1.1 0-1.8.8-1.8 2.2v4.6h-2.9v-9z" fill="#FAF6EF" /></svg>
                                linkedin.com/in/oendrilaroy
                            </a>
                        </div>
                    </header>

                    <div className="body-grid">
                        {/* ============ LEFT: EXPERIENCE ============ */}
                        <div>
                            <h2 className="section">EXPERIENCE —</h2>

                            <div className="entry">
                                <div>
                                    <p className="company">Mindlabs,</p>
                                    <p className="dates">Aug 2025 - Oct 2026</p>
                                </div>
                                <div>
                                    <p className="role">UI/UX Designer</p>
                                    <p className="location">Hyderabad, TG, IN</p>
                                    <ul>
                                        <li>Designed 20+ digital and physical assets, including packaging, datasheets, pitch decks and exhibition collateral, across 3 brand identities.</li>
                                        <li>Built a reusable design system so the team could reapply templates across packaging, marketing collateral, banners and standees.</li>
                                        <li>Designed two internal dashboards for the sales and business development teams.</li>
                                        <li>Designed and developed the company website.</li>
                                    </ul>
                                </div>
                            </div>

                            <div className="entry">
                                <div>
                                    <p className="company">Freelance</p>
                                    <p className="dates">Mar 2025 - Current</p>
                                </div>
                                <div>
                                    <div className="sub-role">
                                        <p className="role">Superatom AI, Brand &amp; Web Designer</p>
                                        <p className="location">Hyderabad, TG, IN &nbsp;·&nbsp; Sep 2026 – Current</p>
                                        <ul>
                                            <li>Designed a new logo and brand guidelines (colour, typography) as part of a full rebrand.</li>
                                            <li>Designing and building the company website in React, TypeScript and Tailwind CSS.</li>
                                        </ul>
                                    </div>

                                    <div className="sub-role">
                                        <p className="role">Dubai Scent, Shopify Store Builder</p>
                                        <p className="location">Hyderabad, TG, IN &nbsp;·&nbsp; Mar 2026 – Apr 2026</p>
                                        <ul>
                                            <li>Designed and launched a Shopify store with 80+ products.</li>
                                            <li>Improved product discovery through clear navigation and information architecture.</li>
                                            <li>Streamlined bulk product uploads using AI-assisted workflows.</li>
                                        </ul>
                                    </div>

                                    <div className="sub-role">
                                        <p className="role">pH Compass, UX/UI Designer</p>
                                        <p className="location">Hyderabad, TG, IN &nbsp;·&nbsp; Feb 2025 – Apr 2025</p>
                                        <ul>
                                            <li>Designed a healthcare mobile app for onboarding, health tracking, and IoT device pairing.</li>
                                            <li>Created user journeys, interaction flows, wireframes, and prototypes.</li>
                                            <li>Collaborated with stakeholders to translate requirements into intuitive user experiences.</li>
                                        </ul>
                                    </div>

                                    <div className="sub-role">
                                        <p className="role">Spashta, Website Designer &amp; Developer</p>
                                        <p className="location">Hyderabad, TG, IN &nbsp;·&nbsp; Dec 2024 – Feb 2025</p>
                                        <ul>
                                            <li>Redesigned the company website with improved navigation and information architecture.</li>
                                            <li>Applied responsive, user-centred design principles across the website.</li>
                                            <li>Built and launched the redesigned, responsive website.</li>
                                        </ul>
                                    </div>

                                    <div className="sub-role">
                                        <p className="role">TAFTAMPA, Website Designer &amp; Developer</p>
                                        <p className="location">Hyderabad, TG, IN &nbsp;·&nbsp; Mar 2024 – Jun 2024</p>
                                        <ul>
                                            <li>Redesigned and built an outdated website with a clearer structure and a mobile-friendly layout.</li>
                                            <li>Designed a CMS so the team could update events, members, sponsors and media without a developer.</li>
                                            <li>Built the site on a no-code platform, working with a backend developer.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="entry">
                                <div>
                                    <p className="company">Brokenatom,</p>
                                    <p className="dates">Mar 2022 - Feb 2025</p>
                                </div>
                                <div>
                                    <p className="role">UX/UI Designer &amp; Front-end Developer</p>
                                    <p className="location">Hyderabad, TG, IN</p>
                                    <ul>
                                        <li>Designed enterprise web applications, analytics dashboards, and interactive data visualizations.</li>
                                        <li>Collaborated with clients and engineering teams throughout design, implementation, and delivery.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* ============ RIGHT: SIDEBAR ============ */}
                        <div>
                            <div className="sidebar-section">
                                <h2 className="section">DESIGN SKILLS —</h2>
                                <p className="side-item">Design Systems</p>
                                <p className="side-item">Information Architecture</p>
                                <p className="side-item">Journey Mapping</p>
                                <p className="side-item">Dashboard Design</p>
                                <p className="side-item">Design Handoff</p>
                                <p className="side-item">Responsive Design</p>
                                <p className="side-item">Accessibility Design</p>
                                <p className="side-item">E-commerce UX</p>
                                <p className="side-item">Brand Translation</p>
                                <p className="side-item">Wire-framing</p>
                                <p className="side-item">Prototyping</p>
                                <p className="side-item">Usability Research</p>
                                <p className="side-item">User Testing</p>
                            </div>

                            <div className="sidebar-section">
                                <h2 className="section">EDUCATION —</h2>
                                <div className="edu-block">
                                    <p className="edu-program">Emerging Leaders Program</p>
                                    <p className="edu-school">Indian School of Business, Hyderabad, India</p>
                                </div>
                                <div className="edu-block">
                                    <p className="edu-program">B.Sc. in Hospitality and Hotel Administration</p>
                                    <p className="edu-school">IHM, Hyderabad, India</p>
                                </div>
                            </div>

                            <div className="sidebar-section">
                                <h2 className="section">PREVIOUS EXPERIENCE —</h2>
                                <div className="edu-block">
                                    <p className="edu-program">Guest Relations Executive</p>
                                    <p className="edu-school">Compass Group</p>
                                    <p className="edu-date">May 2021 - Mar 2022</p>
                                </div>
                                <div className="edu-block">
                                    <p className="edu-program">Guest Service Associate</p>
                                    <p className="edu-school">ITC Kohenur</p>
                                    <p className="edu-date">Jul 2018 - Dec 2020</p>
                                </div>
                            </div>

                            <div className="sidebar-section">
                                <h2 className="section">SOFT SKILLS —</h2>
                                <p className="side-item">Client Communication</p>
                                <p className="side-item">Stakeholder Management</p>
                                <p className="side-item">Cross-functional Collaboration</p>
                                <p className="side-item">Requirements Gathering</p>
                                <p className="side-item">Project Management</p>
                                <p className="side-item">Client Relations</p>
                                <p className="side-item">Presentation Skills</p>
                                <p className="side-item">Problem Solving</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;
