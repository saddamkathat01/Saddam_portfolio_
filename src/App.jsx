import React, { useState, useEffect } from 'react';
import {
    Compass,
    Snowflake,
    Mountain,
    ArrowUpRight,
    ArrowLeft,
    Sparkles,
    CheckCircle2,
    ExternalLink,
    Code2,
    X,
    Menu,
    User,
    Briefcase,
    Layers,
    Award,
    Send,
    Mail,
    Phone,
    MapPin,
    BarChart3,
    Search,
    BookOpen,
    Building2,
    Users,
    Sliders,
    ThermometerSnowflake,
    Clock,
    ChevronRight,
    Terminal,
    ShieldCheck,
    Rocket,
    Cpu
} from 'lucide-react';

// --- BRAND LOGO & HEADSHOT CONFIGURATION ---
// Apne logo ka URL ya public folder path yahan dalein (e.g. './logo.png' ya 'https://...')
const BRAND_LOGO_URL = '/ico.png';
// Apni professional headshot photo ka path ya URL yahan dalein (e.g. './saddam.jpg' ya 'https://...')
const HEADSHOT_IMAGE_URL = '/saddam-kathat.webp';
// Suptatech ka live URL yahan update karein
const SUPTATECH_LIVE_URL = 'https://suptatech.com';

// --- Inline Brand SVG Icons ---
const GithubIcon = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
);

const TwitterIcon = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

// --- Executive Multi-Disciplinary Data ---

const EXECUTIVE_ROLES = [
    {
        id: 'fullstack',
        title: 'Full Stack Developer',
        swissCode: 'CH-01 // ARCHITECTURE',
        organization: 'SK Digital Services & Enterprise Systems',
        icon: Code2,
        summary:
            'Architecting end-to-end scalable web platforms using React, Node.js, PHP, Python, and relational/cloud databases with Swiss-watch code reliability and production security.',
        proofProjects: [
            {
                name: 'Suptatech Enterprise Platform',
                detail: 'Full-stack architecture, modular UI, role-based APIs, and production deployment.'
            },
            {
                name: 'University Portals (BTU & MGSU)',
                detail: 'Academic workflow modules, student record interfaces, and automated reporting systems.'
            },
            {
                name: 'SK Digital Services & Service Dispatch Suites',
                detail: 'High-speed client web applications built with React, PHP/MySQL, and modern JS.'
            }
        ],
        metrics: ['99.9% Production Uptime', 'React • Node • PHP • Python'],
        actionLabel: 'Inspect Suptatech Live',
        actionUrl: SUPTATECH_LIVE_URL
    },
    {
        id: 'analyst',
        title: 'Data Analyst',
        swissCode: 'CH-02 // INTELLIGENCE',
        organization: 'BTU Academic Systems & Growth Telemetry',
        icon: BarChart3,
        summary:
            'Transforming complex institutional datasets and user telemetry into structured, clean, and actionable intelligence for high-stakes decision-making.',
        proofProjects: [
            {
                name: 'BTU University Data Migration & Sorting',
                detail: 'Executed large-scale academic record cleansing, schema normalization, deduplication, and structured sorting for Bikaner Technical University (BTU) datasets.'
            },
            {
                name: 'Search & Funnel Conversion Telemetry',
                detail: 'Built KPI tracking pipelines analyzing user retention, organic traffic cohorts, and campaign ROI.'
            }
        ],
        metrics: ['Zero-Loss Data Migration', 'SQL • Python • Excel Pipelines']
    },
    {
        id: 'pm',
        title: 'Project Manager',
        swissCode: 'CH-03 // EXECUTION',
        organization: 'BTU & MGSU University Operations • SK Digital Services',
        icon: Sliders,
        summary:
            'Leading cross-functional engineering and academic operations teams from requirement discovery to zero-defect delivery—maintaining strict milestone governance.',
        proofProjects: [
            {
                name: 'BTU & MGSU University Work Management',
                detail: 'Coordinated multi-department digital workflows, examination/academic data timelines, and technical execution across Bikaner Technical University (BTU) & Maharaja Ganga Singh University (MGSU).'
            },
            {
                name: 'Suptatech Lifecycle Delivery',
                detail: 'Directed 4-sprint agile execution, stakeholder alignment, and quality assurance.'
            }
        ],
        metrics: ['BTU & MGSU Operations', 'Agile Milestone Governance']
    },
    {
        id: 'seo',
        title: 'SEO Manager',
        swissCode: 'CH-04 // VISIBILITY',
        organization: 'TechBharta & SubkaHub Digital Media',
        icon: Search,
        summary:
            'Engineering technical SEO architectures, structured schema markup, and high-velocity content ecosystems that dominate competitive organic search rankings.',
        proofProjects: [
            {
                name: 'TechBharta Organic Growth Engine',
                detail: 'Led technical SEO audits, Core Web Vitals optimization, and topical authority clusters for TechBharta.'
            },
            {
                name: 'SubkaHub Search & Content Architecture',
                detail: 'Engineered keyword-driven publishing structures, internal linking matrices, and SERP visibility growth for SubkaHub.'
            }
        ],
        metrics: ['TechBharta & SubkaHub', 'Technical Schema & Core Web Vitals'],
        actionLabel: 'Visit TechBharta',
        actionUrl: 'https://techbharta.com/'
    },
    {
        id: 'founder',
        title: 'Founder & Tech Lead',
        swissCode: 'CH-05 // LEADERSHIP',
        organization: 'SK Digital Services',
        icon: Building2,
        summary:
            'Founded SK Digital Services with a clear vision: to bridge enterprise-grade software engineering with transparent, high-ROI digital growth for ambitious businesses worldwide.',
        proofProjects: [
            {
                name: 'Agency Vision & Client Transformation',
                detail: 'Empowering startups, educational institutions, and SMEs with reliable custom software, data analytics, and brand authority under one accountable leadership team.'
            },
            {
                name: 'End-to-End Digital Delivery',
                detail: 'Overseeing architecture standards, client strategy, and multi-disciplinary execution across web, SEO, and social media management.'
            }
        ],
        metrics: ['Founder & Tech Lead', 'Global Client Delivery'],
        actionLabel: 'Visit SK Digital Services',
        actionUrl: 'https://skdigitalservices.online/'
    },
    {
        id: 'author',
        title: 'Technical Author',
        swissCode: 'CH-06 // AMAZON KDP PUBLICATIONS',
        organization: 'Amazon Kindle Direct Publishing (KDP)',
        icon: BookOpen,
        summary:
            'Published technical author creating structured, step-by-step career guides on Salesforce development and AI-powered enterprise agents for global learners.',
        proofProjects: [
            {
                name: 'Salesforce Developer Guide: Apex, Lightning & Real-World Projects for Beginners (2026)',
                detail: 'Part of the Salesforce Career Path Series—covering Apex programming, Lightning Web Components, and hands-on enterprise projects.'
            },
            {
                name: 'Agentforce for Beginners (2026): Build AI-Powered Salesforce Agents Step-by-Step',
                detail: 'A practical blueprint for designing, configuring, and deploying autonomous AI-powered Salesforce agents.'
            }
        ],
        metrics: ['Published KDP Author', 'Salesforce & AI Agent Series'],
        actionLabel: 'View Amazon Author Profile',
        actionUrl:
            'https://www.amazon.com/stores/author/B0F3C3B7TS?ingress=0&visitId=605366f3-8dcc-425c-be13-3ba881a92079&ref_=aufs_ap_ahdr_dsk_aa&ccs_id=cce69b81-19db-442b-a982-d8561fd12a6a'
    },
    {
        id: 'freelancer',
        title: 'TechFriend Freelancer',
        swissCode: 'CH-07 // ADVISORY',
        organization: 'Independent Executive Consulting',
        icon: Users,
        summary:
            'Acting as a trusted, approachable technology partner for founders and organizations—solving complex technical bottlenecks with clarity and zero jargon.',
        proofProjects: [
            {
                name: '1-on-1 Founder & Institutional Advisory',
                detail: 'Guiding non-technical founders and institutional teams on tech-stack selection, vendor audits, and scalable MVP launches.'
            },
            {
                name: 'Rapid Turnaround Custom Solutions',
                detail: 'Delivering bespoke automation tools, landing architectures, and performance rescues.'
            }
        ],
        metrics: ['Direct Partner Support', 'Zero-Jargon Strategy']
    }
];

const CAREER_TIMELINE = [
    {
        period: '2024 — PRESENT',
        elevation: '4,478m // MATTERHORN SUMMIT',
        role: 'Founder & Technical Lead',
        organization: 'SK Digital Services',
        highlights: [
            'Founded SK Digital Services with a mission to deliver Swiss-precision full-stack software, data analytics, and high-ROI SEO/digital growth systems.',
            'Spearheaded end-to-end architecture and agile project management for flagship builds including the Suptatech Enterprise Ecosystem.',
            'Established long-term technology partnerships with businesses and institutions, aligning engineering roadmaps with measurable revenue growth.'
        ],
        tags: ['Founder & Tech Lead', 'Suptatech Flagship', 'Full-Stack & Growth']
    },
    {
        period: '2024 — PRESENT',
        elevation: '4,158m // JUNGFRAU PUBLISHING PEAK',
        role: 'Published Technical Author (Amazon KDP)',
        organization: 'Salesforce Career Path & AI Series',
        highlights: [
            'Authored and published "Salesforce Developer Guide: Apex, Lightning & Real-World Projects for Beginners (2026)" to mentor aspiring cloud developers.',
            'Published "Agentforce for Beginners (2026): Build AI-Powered Salesforce Agents Step-by-Step", breaking down autonomous enterprise AI workflows.',
            'Built an international reader community on Amazon KDP focused on practical, project-driven software engineering.'
        ],
        tags: ['Amazon KDP Author', 'Salesforce Apex & LWC', 'Agentforce AI']
    },
    {
        period: '2023 — PRESENT',
        elevation: '3,883m // GLACIER PARADISE',
        role: 'Project Manager, Data Analyst & University Systems Lead',
        organization: 'BTU (Bikaner Technical University) & MGSU Work Management',
        highlights: [
            'Led institutional work management, digital workflow coordination, and operational execution for BTU and MGSU university projects.',
            'Executed high-accuracy BTU data migration, record cleansing, schema normalization, and structured sorting across large student/academic datasets.',
            'Provided TechFriend freelance consulting to translate complex operational bottlenecks into reliable software solutions.'
        ],
        tags: ['BTU & MGSU Management', 'BTU Data Migration', 'Data Sorting & SQL']
    },
    {
        period: '2023 — 2024',
        elevation: '3,454m // SPHINX OBSERVATORY',
        role: 'SEO Manager & Digital Growth Strategist',
        organization: 'TechBharta & SubkaHub',
        highlights: [
            'Directed technical SEO, structured schema implementation, and organic search scaling for TechBharta and SubkaHub.',
            'Engineered content velocity workflows and Core Web Vitals optimizations that elevated search visibility and reader retention.',
            'Earned verified certifications in SEO Optimization, C, HTML5, and CSS3 alongside Top-3 technical examination honors.'
        ],
        tags: ['TechBharta SEO', 'SubkaHub Growth', 'Search Analytics']
    },
    {
        period: '2022 — 2023',
        elevation: '2,502m // SÄNTIS BASECAMP',
        role: 'Software Engineering Foundation',
        organization: 'Star Infotech College, Ajmer',
        highlights: [
            'Mastered core computer science pillars across Java, Python, C, SQL databases, PHP, and modern ECMAScript.',
            'Certified by Star Infotech College for consistent excellence across monthly programming evaluations and full-stack builds.'
        ],
        tags: ['Python & Java', 'PHP & MySQL', 'Certified Engineer']
    }
];

const FEATURED_PROJECTS = [
    {
        id: 'suptatech',
        code: 'FLAGSHIP // 01',
        title: 'Suptatech Enterprise Ecosystem',
        category: 'Flagship Full-Stack & Architecture',
        summary:
            'A comprehensive, multi-phase digital platform engineered from the ground up—combining scalable backend workflows, executive analytics, and refined user experience.',
        metrics: '99.9% Uptime • Full Lifecycle Delivery',
        stack: ['React', 'Node.js', 'System Architecture', 'SEO'],
        isSuptatech: true,
        liveUrl: SUPTATECH_LIVE_URL,
        githubUrl: 'https://github.com/saddamkathat01'
    },
    {
        id: 'sk-digital',
        code: 'AGENCY // 02',
        title: 'SK Digital Services Platform',
        category: 'Agency & Growth Engineering',
        summary:
            'Official digital flagship for SK Digital Services—showcasing full-stack web engineering, SEO management, and social media growth solutions.',
        metrics: '+284% Client Lead Velocity',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
        liveUrl: 'https://skdigitalservices.online/',
        githubUrl: 'https://github.com/saddamkathat01'
    },
    {
        id: 'techbharta',
        code: 'MEDIA & SEO // 03',
        title: 'TechBharta & SubkaHub Portals',
        category: 'SEO & High-Traffic Publishing',
        summary:
            'High-readability digital publications engineered with structured technical SEO, fast asset delivery, and search-driven editorial workflows.',
        metrics: 'Top-Page Organic Rankings',
        stack: ['Technical SEO', 'Schema', 'Analytics', 'CMS'],
        liveUrl: 'https://techbharta.com/',
        githubUrl: 'https://github.com/saddamkathat01'
    },
    {
        id: 'btu-mgsu',
        code: 'INSTITUTIONAL // 04',
        title: 'BTU & MGSU Data & Work Systems',
        category: 'Data Migration, Sorting & Management',
        summary:
            'Structured institutional work management, high-volume BTU data migration, record deduplication, and automated sorting pipelines.',
        metrics: '100% Data Integrity • BTU & MGSU',
        stack: ['Data Migration', 'SQL Sorting', 'Project Management'],
        liveUrl: '#journey',
        githubUrl: 'https://github.com/saddamkathat01'
    }
];

const SUPTATECH_PHASES = [
    {
        phase: 'PHASE 01 // ALPINE DISCOVERY & ARCHITECTURE',
        title: 'Stakeholder Blueprinting & Data Modeling',
        duration: 'Weeks 1–2',
        description:
            'Conducted deep operational audits with stakeholders to define user personas, compliance needs, and scalable database schemas. Authored a transparent technical roadmap eliminating ambiguity.',
        deliverables: ['System Architecture Spec', 'Relational & Cloud Schema', 'Agile Milestone Matrix']
    },
    {
        phase: 'PHASE 02 // PRECISION FULL-STACK ENGINEERING',
        title: 'Modular Frontend & High-Throughput APIs',
        duration: 'Weeks 3–6',
        description:
            'Engineered an ultra-responsive, accessible interface paired with secure RESTful APIs, role-based access control, and automated validation workflows.',
        deliverables: ['Responsive Component System', 'Authentication & RBAC', 'Automated API Testing']
    },
    {
        phase: 'PHASE 03 // ANALYTICS & SEO INFRASTRUCTURE',
        title: 'Telemetry Dashboards & Search Readiness',
        duration: 'Weeks 7–8',
        description:
            'Embedded real-time executive analytics to monitor user engagement and conversion funnels, alongside semantic markup and sub-second page load optimization.',
        deliverables: ['Executive KPI Dashboard', 'Core Web Vitals 98+', 'Technical SEO Schema']
    },
    {
        phase: 'PHASE 04 // SUMMIT LAUNCH & CONTINUOUS ADVISORY',
        title: 'Zero-Downtime Deployment & Growth Scaling',
        duration: 'Ongoing',
        description:
            'Executed production rollout with continuous monitoring, iterative feature releases, and dedicated TechFriend leadership support.',
        deliverables: ['CI/CD Pipeline', '99.9% Uptime Monitoring', 'Ongoing Executive Advisory']
    }
];

export default function App() {
    // Multi-Page Navigation State ('home' | 'suptatech')
    const [currentPage, setCurrentPage] = useState('home');

    // Alpine Entry Gate Animation State
    const [entryComplete, setEntryComplete] = useState(false);

    // Automatic Latest Project Spotlight Popup on Visit
    const [showLatestPopup, setShowLatestPopup] = useState(false);

    // Mobile Menu Drawer
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    // Active Section Tracker for Side Rail
    const [activeSection, setActiveSection] = useState('hero');

    // Interactive Feature 1: Swiss Alpine Atmosphere Dial (Default Dark Glacial Twilight = true)
    const [glacialTwilight, setGlacialTwilight] = useState(true);

    // Interactive Feature 2: Executive Role Explorer
    const [selectedRole, setSelectedRole] = useState(EXECUTIVE_ROLES[0]);

    // Interactive Feature 3: Interactive Project Scope & Timeline Estimator
    const [estimatorScope, setEstimatorScope] = useState('fullstack');
    const [estimatorScale, setEstimatorScale] = useState('growth');

    // Interactive Feature 4: TechFriend Live Concierge Q&A
    const [conciergeMessages, setConciergeMessages] = useState([
        {
            sender: 'guide',
            text: 'Grüezi & Welcome! I am Saddam’s Alpine Concierge. Ask about his 7 roles, BTU/MGSU work, Amazon KDP books, SK Digital Services, or Suptatech.'
        }
    ]);
    const [conciergeInput, setConciergeInput] = useState('');

    // Contact Form State
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        roleNeed: 'Full-Stack Development',
        message: ''
    });
    const [contactSubmitted, setContactSubmitted] = useState(false);

    // Clocks: Zurich (CET) & Ajmer (IST)
    const [clocks, setClocks] = useState({ zurich: '', ajmer: '' });

    // Entry Animation & Latest Project Popup Trigger
    useEffect(() => {
        const entryTimer = setTimeout(() => {
            setEntryComplete(true);
        }, 1150);

        const popupTimer = setTimeout(() => {
            setShowLatestPopup(true);
        }, 1850);

        return () => {
            clearTimeout(entryTimer);
            clearTimeout(popupTimer);
        };
    }, []);

    // Dual Timezone Swiss-Precision Clock
    useEffect(() => {
        const tick = () => {
            const now = new Date();
            try {
                const zurich = now.toLocaleTimeString('en-GB', {
                    timeZone: 'Europe/Zurich',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                });
                const ajmer = now.toLocaleTimeString('en-GB', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                });
                setClocks({ zurich, ajmer });
            } catch {
                setClocks({ zurich: '07:45:00', ajmer: '12:15:00' });
            }
        };
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, []);

    // Scroll Spy for Side Navigation
    useEffect(() => {
        if (currentPage !== 'home') return;
        const sections = ['hero', 'about', 'agency', 'journey', 'projects', 'interactive', 'contact'];
        const onScroll = () => {
            const scrollPos = window.scrollY + 220;
            for (const sec of sections) {
                const el = document.getElementById(sec);
                if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
                    setActiveSection(sec);
                    break;
                }
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [currentPage]);

    const navigateToSection = (sectionId) => {
        setMobileNavOpen(false);
        if (currentPage !== 'home') {
            setCurrentPage('home');
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const openSuptatechPage = () => {
        setShowLatestPopup(false);
        setMobileNavOpen(false);
        setCurrentPage('suptatech');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleConciergeSubmit = (e) => {
        e.preventDefault();
        if (!conciergeInput.trim()) return;
        const q = conciergeInput.trim();
        const lower = q.toLowerCase();

        let answer =
            'Saddam combines 7 disciplines: Full-Stack Engineering, Data Analytics (BTU Migration), Project Management (BTU & MGSU), SEO (TechBharta & SubkaHub), Founding SK Digital Services, Amazon KDP Authoring, and TechFriend Advisory.';
        if (lower.includes('suptatech')) {
            answer =
                'Suptatech is Saddam’s flagship enterprise project! You can explore its 4-phase case study on the Suptatech Journey page or visit the live deployment directly.';
        } else if (lower.includes('book') || lower.includes('author') || lower.includes('salesforce') || lower.includes('agentforce')) {
            answer =
                'Saddam is a published Amazon KDP Author! His top books include "Salesforce Developer Guide (2026)" and "Agentforce for Beginners (2026)". Check the Technical Author tab for direct Amazon links.';
        } else if (lower.includes('btu') || lower.includes('mgsu') || lower.includes('data')) {
            answer =
                'Saddam led BTU data migration and structured sorting pipelines, alongside project & work management across both BTU and MGSU universities.';
        } else if (lower.includes('agency') || lower.includes('sk digital')) {
            answer =
                'SK Digital Services is founded and led by Saddam Kathat as Founder & Tech Lead, delivering full-stack web builds, SEO (TechBharta & SubkaHub), and growth analytics.';
        } else if (lower.includes('hire') || lower.includes('contact') || lower.includes('cost')) {
            answer =
                'You can use the Interactive Scope Estimator right beside this chat or message Saddam directly at saddamkathat219@gmail.com / +91 7877273718.';
        }

        setConciergeMessages((prev) => [...prev, { sender: 'user', text: q }, { sender: 'guide', text: answer }]);
        setConciergeInput('');
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: '2a752cf0-9221-483c-b294-d8c1cbaa2fa9',
                    subject: `New Portfolio Inquiry: ${contactForm.roleNeed}`,
                    name: contactForm.name,
                    email: contactForm.email,
                    roleNeed: contactForm.roleNeed,
                    message: contactForm.message
                })
            });

            const result = await response.json();
            if (result.success) {
                setContactSubmitted(true);
                setTimeout(() => {
                    setContactSubmitted(false);
                    setContactForm({ name: '', email: '', roleNeed: 'Full-Stack Development', message: '' });
                }, 4500);
            }
        } catch (error) {
            console.error('Form submission error:', error);
        }
    };

    // Estimator Calculations
    const getEstimateDetails = () => {
        const baseWeeks =
            estimatorScope === 'fullstack' ? 4 : estimatorScope === 'analytics' ? 2 : estimatorScope === 'seo' ? 3 : 2;
        const multiplier = estimatorScale === 'starter' ? 1 : estimatorScale === 'growth' ? 1.5 : 2.2;
        const weeks = Math.round(baseWeeks * multiplier);
        const deliverablesMap = {
            fullstack: ['Custom React/Node Architecture', 'Database & API Security', 'Responsive UI & Deployment'],
            analytics: ['Executive KPI Dashboard', 'Data Cleaning & Pipeline', 'Actionable Growth Forecast'],
            seo: ['Technical SEO Audit & Schema', 'Core Web Vitals Optimization', 'Organic Authority Roadmap'],
            advisory: ['1-on-1 Architecture Review', 'Agile Sprint Planning', 'Vendor & Tech Stack Audit']
        };
        return {
            timeline: `${weeks} – ${weeks + 2} Weeks`,
            deliverables: deliverablesMap[estimatorScope]
        };
    };

    // Swiss Cold Glacial Palette Tokens (Crisp Sub-Zero Frost vs Midnight Glacier)
    const palette = glacialTwilight
        ? {
            bg: 'bg-[#07131E]',
            card: 'bg-[#0C1D2E]/85',
            cardSolid: 'bg-[#0E2236]',
            border: 'border-sky-200/15',
            textMain: 'text-slate-50',
            textMuted: 'text-slate-300',
            accentText: 'text-[#38BDF8]',
            badgeBg: 'bg-[#38BDF8]/15 border-[#38BDF8]/30 text-[#7DD3FC]',
            navBg: 'bg-[#07131E]/85',
            inputBg: 'bg-[#081624]'
        }
        : {
            bg: 'bg-[#F2F7FB]',
            card: 'bg-white/85',
            cardSolid: 'bg-white',
            border: 'border-slate-900/10',
            textMain: 'text-slate-900',
            textMuted: 'text-slate-600',
            accentText: 'text-[#0284C7]',
            badgeBg: 'bg-sky-500/10 border-sky-600/20 text-[#0369A1]',
            navBg: 'bg-[#F2F7FB]/85',
            inputBg: 'bg-[#F8FBFE]'
        };

    const estimate = getEstimateDetails();

    return (
        <div
            className={`min-h-screen ${palette.bg} ${palette.textMain} transition-colors duration-500 font-sans selection:bg-[#0284C7] selection:text-white relative overflow-x-hidden`}
        >
            {/* Swiss Alpine Snowfall & Entry Curtain Styles */}
            <style>{`
        @keyframes snowfall {
          0% { transform: translateY(-10vh) translateX(0px); opacity: 0; }
          15% { opacity: 0.85; }
          85% { opacity: 0.7; }
          100% { transform: translateY(105vh) translateX(24px); opacity: 0; }
        }
        @keyframes alpineReveal {
          0% { opacity: 0; transform: translateY(22px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes frostFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .snowflake {
          animation: snowfall var(--fall-dur, 12s) linear infinite;
          animation-delay: var(--fall-delay, 0s);
        }
        .animate-alpine-reveal {
          animation: alpineReveal 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-frost-float {
          animation: frostFloat 6s ease-in-out infinite;
        }
      `}</style>

            {/* --- SWISS ALPINE ENTRY ANIMATION CURTAIN --- */}
            <div
                aria-hidden="true"
                className={`fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-gradient-to-b from-[#071524] via-[#0B2239] to-[#113252] text-white transition-all duration-700 ${entryComplete ? 'opacity-0 scale-105 invisible' : 'opacity-100 scale-100 visible'
                    }`}
            >
                <div className="flex items-center gap-3 mb-3">
                    {BRAND_LOGO_URL ? (
                        <img
                            src={BRAND_LOGO_URL}
                            alt="Saddam Kathat Logo"
                            className="w-10 h-10 rounded-lg object-contain bg-white/10 p-1 shadow-lg"
                        />
                    ) : (
                        <div className="w-8 h-8 rounded-lg bg-[#D52B1E] flex items-center justify-center font-black text-white text-lg shadow-lg">
                            +
                        </div>
                    )}
                    <span className="font-mono text-xs tracking-[0.35em] uppercase text-sky-200">
                        SWISS PRECISION // −4°C ALPINE EDITION
                    </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-light tracking-widest uppercase">
                    SADDAM <span className="font-bold text-sky-300">KATHAT</span>
                </h2>
                <div className="w-48 h-0.5 bg-sky-900 mt-5 overflow-hidden rounded-full">
                    <div className="h-full bg-sky-300 w-full animate-pulse" />
                </div>
            </div>

            {/* --- SUB-ZERO GLACIAL ATMOSPHERE & FALLING SNOW PARTICLES --- */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Crisp Glacial Mist Gradient */}
                <div
                    className={`absolute -top-32 left-1/4 w-[620px] h-[620px] rounded-full blur-[140px] ${glacialTwilight ? 'bg-sky-500/15' : 'bg-sky-300/35'
                        }`}
                />
                <div
                    className={`absolute top-1/2 -right-32 w-[520px] h-[520px] rounded-full blur-[140px] ${glacialTwilight ? 'bg-cyan-400/10' : 'bg-blue-200/45'
                        }`}
                />

                {/* Delicate Drifting Snowflakes */}
                {[
                    { left: '6%', dur: '13s', delay: '0s', size: 'w-1.5 h-1.5' },
                    { left: '16%', dur: '16s', delay: '2s', size: 'w-2 h-2' },
                    { left: '28%', dur: '11s', delay: '4s', size: 'w-1 h-1' },
                    { left: '41%', dur: '15s', delay: '1s', size: 'w-2 h-2' },
                    { left: '54%', dur: '12s', delay: '3.5s', size: 'w-1.5 h-1.5' },
                    { left: '67%', dur: '17s', delay: '0.5s', size: 'w-2 h-2' },
                    { left: '79%', dur: '14s', delay: '2.8s', size: 'w-1 h-1' },
                    { left: '92%', dur: '12.5s', delay: '1.7s', size: 'w-1.5 h-1.5' }
                ].map((flake, idx) => (
                    <span
                        key={idx}
                        style={{
                            left: flake.left,
                            '--fall-dur': flake.dur,
                            '--fall-delay': flake.delay
                        }}
                        className={`snowflake absolute top-0 ${flake.size} rounded-full ${glacialTwilight ? 'bg-sky-200/60' : 'bg-white shadow-[0_0_8px_rgba(2,132,199,0.45)]'
                            }`}
                    />
                ))}

                {/* Swiss Alps Geometric Horizon Silhouette */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 1440 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute bottom-0 left-0 w-full h-auto opacity-30 select-none"
                >
                    <path
                        d="M0 320L190 140L340 245L560 75L780 235L980 110L1210 240L1440 130V320H0Z"
                        fill={glacialTwilight ? '#0F2942' : '#CBDCEB'}
                    />
                    <path
                        d="M560 75L512 135L545 125L565 148L595 122L615 138L560 75Z"
                        fill="#FFFFFF"
                        fillOpacity="0.85"
                    />
                    <path
                        d="M980 110L940 160L970 152L988 172L1012 150L1028 164L980 110Z"
                        fill="#FFFFFF"
                        fillOpacity="0.85"
                    />
                </svg>
            </div>

            {/* --- TOP SWISS PRECISION STICKY HEADER --- */}
            <header
                className={`sticky top-0 z-40 w-full ${palette.navBg} backdrop-blur-xl border-b ${palette.border} transition-colors duration-300`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 sm:h-[72px]">
                        {/* Swiss Precision Brand Crest */}
                        <button
                            onClick={() => navigateToSection('hero')}
                            className="flex items-center gap-3 text-left group focus:outline-none"
                        >
                            {BRAND_LOGO_URL ? (
                                <img
                                    src={BRAND_LOGO_URL}
                                    alt="Saddam Kathat Logo"
                                    className="w-10 h-10 rounded-xl object-contain bg-white/90 p-1 border border-slate-200/40 shadow-md group-hover:scale-105 transition-transform"
                                />
                            ) : (
                                <div className="relative w-10 h-10 rounded-xl bg-[#D52B1E] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                                    {/* Swiss Cross Emblem */}
                                    <div className="w-4 h-1.5 bg-white rounded-xs absolute" />
                                    <div className="w-1.5 h-4 bg-white rounded-xs absolute" />
                                </div>
                            )}
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold tracking-tight text-base sm:text-lg">
                                        Saddam <span className={palette.accentText}>Kathat</span>
                                    </span>
                                    <span
                                        className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-semibold rounded-md border ${palette.badgeBg}`}
                                    >
                                        <ThermometerSnowflake className="w-3 h-3" /> −4°C ALPINE
                                    </span>
                                </div>
                                <div className={`text-[10px] sm:text-[11px] font-mono ${palette.textMuted} flex items-center gap-2`}>
                                    <span>ZÜRICH {clocks.zurich || '07:45'}</span>
                                    <span>•</span>
                                    <span>AJMER {clocks.ajmer || '12:15'}</span>
                                </div>
                            </div>
                        </button>

                        {/* Desktop Multi-Page & Section Links */}
                        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-2 py-1 rounded-2xl border border-slate-500/15 bg-slate-500/5">
                            <button
                                onClick={() => navigateToSection('hero')}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${currentPage === 'home' ? palette.accentText : palette.textMuted
                                    } hover:text-[#38BDF8]`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => navigateToSection('agency')}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap ${palette.textMuted} hover:text-[#38BDF8] transition-colors`}
                            >
                                SK Digital Services
                            </button>
                            <button
                                onClick={() => navigateToSection('journey')}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap ${palette.textMuted} hover:text-[#38BDF8] transition-colors`}
                            >
                                Career Journey
                            </button>
                            <button
                                onClick={openSuptatechPage}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap border transition-all flex items-center gap-1.5 ${currentPage === 'suptatech'
                                        ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-md'
                                        : `${palette.badgeBg} hover:border-[#38BDF8]`
                                    }`}
                            >
                                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                                <span>Suptatech Journey</span>
                            </button>
                            <button
                                onClick={() => navigateToSection('contact')}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap ${palette.textMuted} hover:text-[#38BDF8] transition-colors`}
                            >
                                Connect
                            </button>
                        </nav>

                        {/* Right Controls: Glacial Mode Toggle + Latest Project Popup Trigger */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setGlacialTwilight(!glacialTwilight)}
                                title="Switch Glacial Atmosphere"
                                className={`px-3 py-2 rounded-xl border ${palette.border} ${palette.card} hover:border-[#38BDF8] transition-all flex items-center gap-1.5 text-xs font-mono font-semibold`}
                            >
                                <Snowflake className={`w-4 h-4 ${palette.accentText}`} />
                                <span className="hidden sm:inline">
                                    {glacialTwilight ? 'GLACIER DAY' : 'ALPINE NIGHT'}
                                </span>
                            </button>

                            <button
                                onClick={() => setShowLatestPopup(true)}
                                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                            >
                                <span>Latest Work</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>

                            <button
                                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                                aria-label="Open Navigation"
                                className={`lg:hidden p-2 rounded-xl border ${palette.border} ${palette.card}`}
                            >
                                {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Dropdown Drawer */}
                {mobileNavOpen && (
                    <div className={`lg:hidden border-t ${palette.border} ${palette.cardSolid} px-4 py-4 space-y-2 shadow-xl`}>
                        {[
                            { label: '01. Executive Profile', action: () => navigateToSection('hero') },
                            { label: '02. Multi-Role Expertise', action: () => navigateToSection('about') },
                            { label: '03. SK Digital Services (Agency)', action: () => navigateToSection('agency') },
                            { label: '04. Career & Experience Journey', action: () => navigateToSection('journey') },
                            { label: '05. Featured Projects', action: () => navigateToSection('projects') },
                            { label: '★ Suptatech Project Journey (Dedicated Page)', action: openSuptatechPage },
                            { label: '06. Interactive Lab & Connect', action: () => navigateToSection('interactive') }
                        ].map((item, idx) => (
                            <button
                                key={idx}
                                onClick={item.action}
                                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold border ${palette.border} hover:border-[#0284C7] transition-colors`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                )}
            </header>

            {/* --- FLOATING SWISS ALTIMETER SIDE NAVIGATION (Auto-Expand Icon Rail + Mobile Dock) --- */}
            {currentPage === 'home' && (
                <>
                    {/* Desktop Auto-Expand Side Rail */}
                    <aside
                        aria-label="Section Altitude Navigation"
                        className="hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 flex-col"
                    >
                        <div
                            className={`group/rail p-1.5 rounded-2xl border ${palette.border} ${palette.card} backdrop-blur-xl shadow-lg space-y-1.5 transition-all duration-300`}
                        >
                            <div className="text-[8px] font-mono font-bold text-center tracking-widest opacity-60 py-0.5">
                                ALT
                            </div>
                            {[
                                { id: 'hero', label: 'Summit', icon: Mountain },
                                { id: 'about', label: '7 Roles', icon: User },
                                { id: 'agency', label: 'SK Agency', icon: Building2 },
                                { id: 'journey', label: 'Journey', icon: Briefcase },
                                { id: 'projects', label: 'Projects', icon: Layers },
                                { id: 'interactive', label: 'Swiss Lab', icon: Sliders },
                                { id: 'contact', label: 'Connect', icon: Mail }
                            ].map((nav) => {
                                const Icon = nav.icon;
                                const isActive = activeSection === nav.id;
                                return (
                                    <button
                                        key={nav.id}
                                        onClick={() => navigateToSection(nav.id)}
                                        title={nav.label}
                                        className={`flex items-center w-full p-2 rounded-xl transition-all text-left overflow-hidden ${isActive
                                                ? 'bg-[#0284C7] text-white shadow-sm'
                                                : `${palette.textMuted} hover:text-[#38BDF8]`
                                            }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span className="max-w-0 opacity-0 group-hover/rail:max-w-[96px] group-hover/rail:opacity-100 group-hover/rail:ml-2.5 text-[11px] font-semibold tracking-wide whitespace-nowrap transition-all duration-300">
                                            {nav.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </aside>

                    {/* Mobile & Tablet Floating Bottom Quick-Dock */}
                    <nav
                        aria-label="Mobile Section Dock"
                        className="xl:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-30 w-[94%] max-w-md"
                    >
                        <div
                            className={`flex items-center justify-between gap-1 px-2 py-1.5 rounded-2xl border ${palette.border} ${palette.card} backdrop-blur-xl shadow-2xl`}
                        >
                            {[
                                { id: 'hero', label: 'Top', icon: Mountain },
                                { id: 'about', label: 'Roles', icon: User },
                                { id: 'agency', label: 'Agency', icon: Building2 },
                                { id: 'journey', label: 'Career', icon: Briefcase },
                                { id: 'projects', label: 'Work', icon: Layers },
                                { id: 'contact', label: 'Hire', icon: Mail }
                            ].map((nav) => {
                                const Icon = nav.icon;
                                const isActive = activeSection === nav.id;
                                return (
                                    <button
                                        key={nav.id}
                                        onClick={() => navigateToSection(nav.id)}
                                        className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${isActive
                                                ? 'bg-[#0284C7] text-white shadow-sm'
                                                : `${palette.textMuted} hover:text-[#38BDF8]`
                                            }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span className="text-[9px] font-semibold mt-0.5 tracking-tight">
                                            {nav.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </nav>
                </>
            )}
            {/* ===================================================================== */}
            {/* PAGE SWITCH: DEDICATED SUPTATECH PROJECT JOURNEY PAGE                  */}
            {/* ===================================================================== */}
            {currentPage === 'suptatech' ? (
                <main className="relative z-10 py-14 sm:py-20 animate-alpine-reveal">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                        {/* Back Breadcrumb */}
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <button
                                onClick={() => {
                                    setCurrentPage('home');
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border ${palette.border} ${palette.card} hover:border-[#0284C7] text-xs font-bold uppercase tracking-wider transition-all`}
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>Back to Executive Portfolio</span>
                            </button>

                            <span className={`px-3.5 py-1.5 rounded-full border text-xs font-mono font-bold ${palette.badgeBg}`}>
                                CASE DOSSIER // SUPTATECH ENTERPRISE JOURNEY
                            </span>
                        </div>

                        {/* Suptatech Hero Banner */}
                        <div
                            className={`rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-8 sm:p-12 shadow-xl space-y-6`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="px-3 py-1 rounded-md bg-[#D52B1E] text-white font-bold">
                                        FLAGSHIP CASE STUDY
                                    </span>
                                    <span className={palette.textMuted}>
                                        LEAD ROLE: FOUNDER, ARCHITECT &amp; PROJECT MANAGER
                                    </span>
                                </div>

                                <a
                                    href={SUPTATECH_LIVE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold uppercase tracking-wider shadow-md transition-all"
                                >
                                    <span>Visit Suptatech Live</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                                The <span className={palette.accentText}>Suptatech</span> Engineering &amp; Digital
                                Transformation Journey
                            </h1>

                            <p className={`text-base sm:text-lg ${palette.textMuted} max-w-3xl leading-relaxed`}>
                                A behind-the-scenes chronicle of how we architected, managed, and scaled the
                                Suptatech platform—combining full-stack web engineering, executive data analytics,
                                and technical SEO governance into a cohesive digital ecosystem.
                            </p>

                            {/* Key Outcomes Bar */}
                            <div className="grid sm:grid-cols-4 gap-4 pt-4">
                                {[
                                    { label: 'System Reliability', value: '99.9%', sub: 'Zero-Downtime Architecture' },
                                    { label: 'Core Web Vitals', value: '98 / 100', sub: 'Sub-Second Load Speed' },
                                    { label: 'Delivery Cadence', value: '4 Sprints', sub: 'On-Schedule Milestones' },
                                    { label: 'Lead Role', value: 'End-to-End', sub: 'Dev + PM + Data + SEO' }
                                ].map((stat, idx) => (
                                    <div
                                        key={idx}
                                        className={`p-4 rounded-2xl border ${palette.border} ${palette.inputBg}`}
                                    >
                                        <div className={`text-2xl font-extrabold ${palette.accentText}`}>{stat.value}</div>
                                        <div className="text-xs font-bold mt-1">{stat.label}</div>
                                        <div className={`text-[11px] ${palette.textMuted} mt-0.5`}>{stat.sub}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 4-Phase Engineering & Project Management Journey */}
                        <div className="space-y-6">
                            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                Chronological Execution Roadmap
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                {SUPTATECH_PHASES.map((step, idx) => (
                                    <div
                                        key={idx}
                                        className={`rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-7 space-y-4 hover:border-[#0284C7] transition-all`}
                                    >
                                        <div className="flex items-center justify-between text-xs font-mono">
                                            <span className={`font-bold ${palette.accentText}`}>{step.phase}</span>
                                            <span className={`px-2.5 py-0.5 rounded border ${palette.badgeBg}`}>
                                                {step.duration}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold">{step.title}</h3>
                                        <p className={`text-sm ${palette.textMuted} leading-relaxed`}>
                                            {step.description}
                                        </p>

                                        <div className="pt-2 space-y-1.5">
                                            <div className="text-[11px] font-mono uppercase tracking-wider opacity-70">
                                                Key Deliverables
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {step.deliverables.map((del) => (
                                                    <span
                                                        key={del}
                                                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-lg border ${palette.border} ${palette.inputBg}`}
                                                    >
                                                        <CheckCircle2 className={`w-3.5 h-3.5 ${palette.accentText}`} />
                                                        {del}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom Call to Action */}
                        <div
                            className={`rounded-3xl border ${palette.border} ${palette.card} p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6`}
                        >
                            <div className="space-y-2 text-center md:text-left">
                                <h3 className="text-2xl font-bold">
                                    Want Similar Precision Engineered for Your Organization?
                                </h3>
                                <p className={`text-sm ${palette.textMuted}`}>
                                    Connect directly with Saddam Kathat &amp; SK Digital Services for your next product
                                    build or technical leadership engagement.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <a
                                    href={SUPTATECH_LIVE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`px-6 py-4 rounded-2xl border ${palette.border} ${palette.card} hover:border-[#38BDF8] font-bold text-sm uppercase tracking-wider flex items-center gap-2 transition-all`}
                                >
                                    <span>Live Platform</span>
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                                <button
                                    onClick={() => navigateToSection('contact')}
                                    className="px-7 py-4 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm uppercase tracking-wider shadow-lg flex items-center gap-2"
                                >
                                    <span>Schedule Consultation</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            ) : (
                /* ===================================================================== */
                /* MAIN PAGE: EXECUTIVE SWISS ALPINE PORTFOLIO                            */
                /* ===================================================================== */
                <main className="relative z-10">
                    {/* --- 1. HERO SECTION WITH HEADSHOT PLACEHOLDER --- */}
                    <section id="hero" className="pt-8 pb-16 lg:pt-12 lg:pb-24">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                                {/* Left Executive Introduction */}
                                <div className="lg:col-span-7 space-y-5 animate-alpine-reveal">
                                    <div
                                        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-semibold ${palette.badgeBg}`}
                                    >
                                        <ShieldCheck className="w-4 h-4" />
                                        <span>SWISS-GRADE ENGINEERING • EXECUTIVE TECH LEADERSHIP</span>
                                    </div>

                                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                                        Precision Built.{' '}
                                        <span className={palette.accentText}>Experience Driven.</span>
                                    </h1>

                                    <p className={`text-lg sm:text-xl font-medium ${palette.textMain}`}>
                                        I&apos;m <strong>Saddam Kathat</strong> — Founder &amp; Tech Lead at{' '}
                                        <a
                                            href="https://skdigitalservices.online/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`${palette.accentText} hover:underline`}
                                        >
                                            SK Digital Services
                                        </a>
                                        .
                                    </p>

                                    <p className={`text-base ${palette.textMuted} max-w-2xl leading-relaxed`}>
                                        When your business demands more than surface-level templates, I bring
                                        proven multi-disciplinary mastery across{' '}
                                        <strong>
                                            Full-Stack Development, Data Analytics (BTU Systems), Project Management (BTU
                                            &amp; MGSU), SEO Strategy (TechBharta &amp; SubkaHub), Amazon KDP Technical
                                            Authoring, and TechFriend Advisory
                                        </strong>
                                        .
                                    </p>

                                    {/* 7-Role Pill Strip */}
                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {[
                                            'Full Stack Developer',
                                            'Data Analyst',
                                            'Project Manager',
                                            'SEO Manager',
                                            'Founder',
                                            'Author',
                                            'TechFriend Freelancer'
                                        ].map((badge) => (
                                            <span
                                                key={badge}
                                                className={`px-3 py-1 rounded-lg text-xs font-semibold border ${palette.border} ${palette.card}`}
                                            >
                                                {badge}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Primary & Secondary CTAs */}
                                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                                        <button
                                            onClick={() => navigateToSection('contact')}
                                            className="px-7 py-4 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
                                        >
                                            <span>Partner With Me</span>
                                            <ArrowUpRight className="w-4 h-4" />
                                        </button>

                                        <button
                                            onClick={openSuptatechPage}
                                            className={`px-7 py-4 rounded-2xl border ${palette.border} ${palette.card} hover:border-[#38BDF8] font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2`}
                                        >
                                            <Compass className={`w-4 h-4 ${palette.accentText}`} />
                                            <span>Suptatech Case Journey</span>
                                        </button>
                                    </div>

                                    {/* Social & GitHub Links */}
                                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                                        {[
                                            {
                                                label: 'GitHub',
                                                href: 'https://github.com/saddamkathat01',
                                                icon: GithubIcon
                                            },
                                            {
                                                label: 'LinkedIn',
                                                href: 'https://www.linkedin.com/in/skathat',
                                                icon: LinkedinIcon
                                            },
                                            {
                                                label: 'X / Twitter',
                                                href: 'https://x.com/SaddamK92373683',
                                                icon: TwitterIcon
                                            },
                                            {
                                                label: 'Instagram',
                                                href: 'https://www.instagram.com/saddam_ajmer_01?lqvp=MW9mbnRhaGVud3U4',
                                                icon: InstagramIcon
                                            },
                                            {
                                                label: 'Amazon Author',
                                                href: 'https://www.amazon.com/stores/author/B0F3C3B7TS?ingress=0&visitId=605366f3-8dcc-425c-be13-3ba881a92079&ref_=aufs_ap_ahdr_dsk_aa&ccs_id=cce69b81-19db-442b-a982-d8561fd12a6a',
                                                icon: BookOpen
                                            }
                                        ].map((soc) => {
                                            const SocIcon = soc.icon;
                                            return (
                                                <a
                                                    key={soc.label}
                                                    href={soc.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border ${palette.border} ${palette.card} hover:border-[#38BDF8] text-xs font-semibold transition-all`}
                                                >
                                                    <SocIcon className={`w-4 h-4 ${palette.accentText}`} />
                                                    <span>{soc.label}</span>
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Right Executive Headshot Portrait Frame (Clean Static Placeholder) */}
                                <div className="lg:col-span-5">
                                    <div className="relative mx-auto max-w-[390px] animate-frost-float">
                                        <div
                                            className={`rounded-[2rem] border ${palette.border} ${palette.card} backdrop-blur-2xl p-6 shadow-2xl space-y-5`}
                                        >
                                            {/* Swiss Dossier Top Header */}
                                            <div className="flex items-center justify-between text-[11px] font-mono">
                                                <span className={`font-bold ${palette.accentText}`}>
                                                    EXECUTIVE DOSSIER // CH-IN
                                                </span>
                                                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
                                                    ● AVAILABLE FOR LEADERSHIP
                                                </span>
                                            </div>

                                            {/* Headshot Portrait Frame */}
                                            <div
                                                className={`relative aspect-[4/4.3] rounded-2xl overflow-hidden border ${palette.border} bg-gradient-to-b from-slate-800 to-slate-900 flex flex-col items-center justify-center text-center`}
                                            >
                                                {HEADSHOT_IMAGE_URL ? (
                                                    <img
                                                        src={HEADSHOT_IMAGE_URL}
                                                        alt="Saddam Kathat Executive Portrait"
                                                        className="w-full h-full object-cover object-top"
                                                    />
                                                ) : (
                                                    <div className="p-6 space-y-3 flex flex-col items-center">
                                                        <div className="w-24 h-24 rounded-full bg-sky-500/15 border-2 border-sky-400/40 flex items-center justify-center text-sky-400">
                                                            <User className="w-12 h-12" />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <p className="text-sm font-bold text-slate-100">
                                                                Saddam Kathat
                                                            </p>
                                                            <p className="text-xs text-slate-400 max-w-[220px]">
                                                                Set <code className="text-sky-300">HEADSHOT_IMAGE_URL</code> in code
                                                                to display your portrait here.
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Executive Identity Plate */}
                                            <div className="flex items-center justify-between pt-1">
                                                <div>
                                                    <h2 className="text-lg font-extrabold">Saddam Kathat</h2>
                                                    <p className={`text-xs font-medium ${palette.textMuted}`}>
                                                        Founder &amp; Tech Lead • SK Digital Services
                                                    </p>
                                                </div>
                                                <div className="text-right font-mono text-xs">
                                                    <div className={`font-bold ${palette.accentText}`}>7 ROLES</div>
                                                    <div className={`text-[10px] ${palette.textMuted}`}>UNIFIED</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- 2. EXECUTIVE MULTI-DISCIPLINARY MATRIX (#about) WITH VERIFIABLE PROOF --- */}
                    <section id="about" className={`py-20 border-t ${palette.border}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                            <div className="max-w-3xl space-y-3">
                                <span className={`font-mono text-xs font-bold uppercase tracking-widest ${palette.accentText}`}>
                                    01 // EXECUTIVE CAPABILITIES &amp; VERIFIED PROOF
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                    One Trusted Partner Across Engineering, Data &amp; Growth
                                </h2>
                                <p className={`text-base ${palette.textMuted} leading-relaxed`}>
                                    Experienced decision-makers look beyond titles—they look for shipped systems,
                                    institutional reliability, and documented authority. Select any role below to
                                    inspect real projects, organizations, and publications:
                                </p>
                            </div>

                            {/* Interactive Role Selector + Proof-Backed Spotlight Card */}
                            <div className="grid lg:grid-cols-12 gap-8 items-start">
                                <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                                    {EXECUTIVE_ROLES.map((role) => {
                                        const RoleIcon = role.icon;
                                        const active = selectedRole.id === role.id;
                                        return (
                                            <button
                                                key={role.id}
                                                onClick={() => setSelectedRole(role)}
                                                className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${active
                                                        ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-lg'
                                                        : `${palette.card} ${palette.border} hover:border-[#38BDF8]`
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <RoleIcon
                                                        className={`w-5 h-5 shrink-0 ${active ? 'text-white' : palette.accentText}`}
                                                    />
                                                    <div>
                                                        <div className="font-bold text-sm">{role.title}</div>
                                                        <div
                                                            className={`text-[10px] font-mono ${active ? 'text-sky-100' : palette.textMuted
                                                                }`}
                                                        >
                                                            {role.organization}
                                                        </div>
                                                    </div>
                                                </div>
                                                <ChevronRight className="w-4 h-4 opacity-75 shrink-0" />
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Role Detail & Proof Panel */}
                                <div className="lg:col-span-7">
                                    <div
                                        className={`rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-7 sm:p-9 shadow-xl space-y-6`}
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span
                                                className={`px-3 py-1 rounded-lg border text-xs font-mono font-bold ${palette.badgeBg}`}
                                            >
                                                {selectedRole.swissCode}
                                            </span>
                                            <span className={`text-xs font-mono font-semibold ${palette.accentText}`}>
                                                {selectedRole.organization}
                                            </span>
                                        </div>

                                        <div className="flex items-start justify-between gap-4">
                                            <h3 className="text-2xl sm:text-3xl font-extrabold">{selectedRole.title}</h3>
                                            <selectedRole.icon className={`w-8 h-8 shrink-0 ${palette.accentText}`} />
                                        </div>

                                        <p className={`text-sm sm:text-base ${palette.textMuted} leading-relaxed`}>
                                            {selectedRole.summary}
                                        </p>

                                        {/* Verifiable Proof / Projects / Books List */}
                                        <div className="space-y-3 pt-1">
                                            <div className="text-xs font-mono font-bold uppercase tracking-wider opacity-75">
                                                Verified Track Record &amp; Deliverables
                                            </div>
                                            <div className="space-y-2.5">
                                                {selectedRole.proofProjects.map((proof, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={`p-4 rounded-2xl border ${palette.border} ${palette.inputBg} space-y-1`}
                                                    >
                                                        <div className="flex items-start gap-2 font-bold text-sm">
                                                            <CheckCircle2
                                                                className={`w-4 h-4 shrink-0 mt-0.5 ${palette.accentText}`}
                                                            />
                                                            <span>{proof.name}</span>
                                                        </div>
                                                        <p className={`text-xs ${palette.textMuted} pl-6 leading-relaxed`}>
                                                            {proof.detail}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Metrics & Optional External Verification Link */}
                                        <div
                                            className={`pt-4 border-t ${palette.border} flex flex-wrap items-center justify-between gap-4`}
                                        >
                                            <div className="flex flex-wrap gap-2">
                                                {selectedRole.metrics.map((m) => (
                                                    <span
                                                        key={m}
                                                        className={`px-3 py-1 rounded-lg border text-xs font-mono font-semibold ${palette.badgeBg}`}
                                                    >
                                                        {m}
                                                    </span>
                                                ))}
                                            </div>

                                            {selectedRole.actionUrl && (
                                                <a
                                                    href={selectedRole.actionUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                                                >
                                                    <span>{selectedRole.actionLabel}</span>
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- 3. SK DIGITAL SERVICES AGENCY SPOTLIGHT (#agency) --- */}
                    <section id="agency" className={`py-20 border-t ${palette.border}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div
                                className={`rounded-[2.25rem] border ${palette.border} ${palette.card} backdrop-blur-xl p-8 sm:p-12 shadow-xl space-y-10`}
                            >
                                {/* Top Header & Visit Button */}
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-500/15">
                                    <div className="space-y-3 max-w-3xl">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D52B1E]/15 border border-[#D52B1E]/35 text-[#F87171] text-xs font-mono font-bold">
                                            <Building2 className="w-3.5 h-3.5" />
                                            <span>AGENCY LEADERSHIP // FOUNDER &amp; TECH LEAD</span>
                                        </div>

                                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                            SK Digital Services
                                        </h2>

                                        <p className={`text-base sm:text-lg ${palette.textMuted} leading-relaxed`}>
                                            As the <strong>Founder and Technical Lead of SK Digital Services</strong>, I
                                            built a multi-disciplinary software engineering and digital growth agency
                                            dedicated to organizations that value long-term technical reliability over
                                            short-term shortcuts.
                                        </p>
                                    </div>

                                    <div className="shrink-0">
                                        <a
                                            href="https://skdigitalservices.online/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-sky-600/20 transition-all"
                                        >
                                            <span>Visit SK Digital Services</span>
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>

                                {/* Internal Agency Divisions & Vision */}
                                <div className="grid lg:grid-cols-12 gap-8 items-start">
                                    {/* Internal Vision & Governance */}
                                    <div className={`lg:col-span-5 p-6 rounded-2xl border ${palette.border} ${palette.inputBg} space-y-4`}>
                                        <div className={`text-xs font-mono font-bold uppercase ${palette.accentText}`}>
                                            Our Agency Vision &amp; Standard
                                        </div>
                                        <h3 className="text-xl font-bold">
                                            Engineering Growth With Measurable Accountability
                                        </h3>
                                        <p className={`text-sm ${palette.textMuted} leading-relaxed`}>
                                            Many agencies separate web developers from marketers and data analysts—leading
                                            to broken funnels. At SK Digital Services, every platform we build is
                                            architected from day one for speed, search visibility, and conversion
                                            telemetry.
                                        </p>
                                        <div className="pt-2 space-y-2 text-xs font-medium">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className={`w-4 h-4 ${palette.accentText}`} />
                                                <span>Direct Tech-Lead Supervision on Every Sprint</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className={`w-4 h-4 ${palette.accentText}`} />
                                                <span>Transparent KPI &amp; Analytics Reporting</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className={`w-4 h-4 ${palette.accentText}`} />
                                                <span>Serving Enterprises, Universities &amp; Growing Brands</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 4 Internal Agency Practice Pillars */}
                                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                                        {[
                                            {
                                                code: 'UNIT 01',
                                                title: 'Full-Stack Web & App Engineering',
                                                desc: 'Custom React, Node.js, and PHP/MySQL platforms engineered for enterprise uptime and speed.',
                                                icon: Code2
                                            },
                                            {
                                                code: 'UNIT 02',
                                                title: 'SEO & Search Authority Management',
                                                desc: 'Proven technical SEO frameworks powering portals like TechBharta and SubkaHub.',
                                                icon: Search
                                            },
                                            {
                                                code: 'UNIT 03',
                                                title: 'Data Migration & KPI Analytics',
                                                desc: 'Institutional data sorting, cleansing, and executive BI dashboards for smarter decisions.',
                                                icon: BarChart3
                                            },
                                            {
                                                code: 'UNIT 04',
                                                title: 'Brand Growth & Social Strategy',
                                                desc: 'High-impact social media campaigns, paid acquisition, and audience engagement systems.',
                                                icon: Rocket
                                            }
                                        ].map((pillar) => {
                                            const PIcon = pillar.icon;
                                            return (
                                                <div
                                                    key={pillar.title}
                                                    className={`p-5 rounded-2xl border ${palette.border} ${palette.inputBg} space-y-2.5 hover:border-[#38BDF8] transition-all`}
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <PIcon className={`w-6 h-6 ${palette.accentText}`} />
                                                        <span className="text-[10px] font-mono opacity-60">{pillar.code}</span>
                                                    </div>
                                                    <div className="font-bold text-sm">{pillar.title}</div>
                                                    <div className={`text-xs ${palette.textMuted} leading-relaxed`}>
                                                        {pillar.desc}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- 4. PROFESSIONAL CAREER & ALPINE ASCENT TIMELINE (#journey) --- */}
                    <section id="journey" className={`py-20 border-t ${palette.border}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                            <div className="max-w-3xl space-y-3">
                                <span className={`font-mono text-xs font-bold uppercase tracking-widest ${palette.accentText}`}>
                                    03 // PROFESSIONAL ASCENT
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                    Career &amp; Experience Journey
                                </h2>
                                <p className={`text-base ${palette.textMuted}`}>
                                    A progressive track record of building software systems, leading digital teams,
                                    and empowering clients with measurable technical results.
                                </p>
                            </div>

                            {/* Animated Vertical Alpine Timeline */}
                            <div className="relative pl-6 sm:pl-10 border-l-2 border-[#0284C7]/40 space-y-8">
                                {CAREER_TIMELINE.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className={`relative rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-6 sm:p-8 shadow-md hover:border-[#0284C7] transition-all group`}
                                    >
                                        {/* Timeline Glacier Node */}
                                        <span className="absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full bg-[#0284C7] ring-4 ring-sky-200 dark:ring-sky-950 group-hover:scale-125 transition-transform" />

                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                            <span className={`font-mono text-xs font-bold ${palette.accentText}`}>
                                                {item.period}
                                            </span>
                                            <span
                                                className={`px-2.5 py-1 rounded-md border text-[10px] font-mono font-bold ${palette.badgeBg}`}
                                            >
                                                {item.elevation}
                                            </span>
                                        </div>

                                        <h3 className="text-xl sm:text-2xl font-extrabold">{item.role}</h3>
                                        <div className={`text-sm font-semibold ${palette.textMuted} mb-4`}>
                                            {item.organization}
                                        </div>

                                        <ul className="space-y-2 mb-5">
                                            {item.highlights.map((bullet, bIdx) => (
                                                <li
                                                    key={bIdx}
                                                    className={`flex items-start gap-2.5 text-sm ${palette.textMuted} leading-relaxed`}
                                                >
                                                    <CheckCircle2
                                                        className={`w-4 h-4 shrink-0 mt-0.5 ${palette.accentText}`}
                                                    />
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex flex-wrap gap-2">
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className={`text-xs font-mono px-2.5 py-1 rounded-lg border ${palette.border} ${palette.inputBg}`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* --- 5. FEATURED PROJECTS & SUPTATECH ENTRY (#projects) --- */}
                    <section id="projects" className={`py-20 border-t ${palette.border}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                                <div className="space-y-2">
                                    <span
                                        className={`font-mono text-xs font-bold uppercase tracking-widest ${palette.accentText}`}
                                    >
                                        04 // SELECTED WORKS
                                    </span>
                                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                        Proven Platforms &amp; Client Solutions
                                    </h2>
                                </div>

                                <a
                                    href="https://github.com/saddamkathat01"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 text-xs font-mono font-bold ${palette.accentText} hover:underline`}
                                >
                                    <GithubIcon className="w-4 h-4" />
                                    <span>EXPLORE ALL REPOSITORIES (@saddamkathat01)</span>
                                </a>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                {FEATURED_PROJECTS.map((proj) => (
                                    <div
                                        key={proj.id}
                                        className={`rounded-3xl border ${proj.isSuptatech ? 'border-[#0284C7] ring-1 ring-[#0284C7]/30' : palette.border
                                            } ${palette.card} backdrop-blur-xl p-7 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-all shadow-lg`}
                                    >
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between text-xs font-mono">
                                                <span className={`font-bold ${palette.accentText}`}>{proj.code}</span>
                                                <span className={`px-2.5 py-1 rounded-md border ${palette.badgeBg}`}>
                                                    {proj.metrics}
                                                </span>
                                            </div>

                                            <div>
                                                <div className={`text-xs font-semibold ${palette.textMuted}`}>
                                                    {proj.category}
                                                </div>
                                                <h3 className="text-2xl font-extrabold mt-1">{proj.title}</h3>
                                            </div>

                                            <p className={`text-sm ${palette.textMuted} leading-relaxed`}>
                                                {proj.summary}
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {proj.stack.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className={`text-xs font-mono px-2.5 py-1 rounded-lg border ${palette.border} ${palette.inputBg}`}
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className={`pt-4 border-t ${palette.border} flex items-center gap-3`}>
                                            {proj.isSuptatech ? (
                                                <>
                                                    <button
                                                        onClick={openSuptatechPage}
                                                        className="flex-1 py-3 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
                                                    >
                                                        <Rocket className="w-4 h-4" />
                                                        <span>Case Journey</span>
                                                    </button>
                                                    <a
                                                        href={SUPTATECH_LIVE_URL}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className={`py-3 px-4 rounded-xl border ${palette.border} hover:border-[#38BDF8] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all`}
                                                    >
                                                        <span>Live URL</span>
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                </>
                                            ) : (
                                                <a
                                                    href={proj.liveUrl}
                                                    target={proj.liveUrl.startsWith('http') ? '_blank' : undefined}
                                                    rel="noopener noreferrer"
                                                    className="flex-1 py-3 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                                                >
                                                    <span>Inspect Build</span>
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                </a>
                                            )}

                                            <a
                                                href={proj.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="GitHub Repository"
                                                className={`p-3 rounded-xl border ${palette.border} hover:border-[#38BDF8] transition-colors`}
                                            >
                                                <GithubIcon className="w-4 h-4" />
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* --- 6. INTERACTIVE SWISS EXPERIENCE LAB (#interactive) --- */}
                    <section id="interactive" className={`py-20 border-t ${palette.border}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                            <div className="max-w-3xl space-y-3">
                                <span className={`font-mono text-xs font-bold uppercase tracking-widest ${palette.accentText}`}>
                                    05 // INTERACTIVE VISITOR LAB
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                    Plan Your Project or Chat With My Alpine Concierge
                                </h2>
                                <p className={`text-base ${palette.textMuted}`}>
                                    Test an instant project timeline blueprint or ask questions directly—designed for
                                    founders, executives, and curious visitors of every background.
                                </p>
                            </div>

                            <div className="grid lg:grid-cols-12 gap-8">
                                {/* Interactive Tool A: Swiss Project Blueprint Estimator */}
                                <div
                                    className={`lg:col-span-6 rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-7 sm:p-8 shadow-xl space-y-6`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <Sliders className={`w-5 h-5 ${palette.accentText}`} />
                                            <h3 className="text-lg font-extrabold">Interactive Project Blueprint</h3>
                                        </div>
                                        <span className="text-[11px] font-mono opacity-65">LIVE ESTIMATOR</span>
                                    </div>

                                    {/* Step 1: Select Domain */}
                                    <div className="space-y-2">
                                        <label className="block text-xs font-mono font-bold uppercase">
                                            1. Primary Objective
                                        </label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {[
                                                { id: 'fullstack', label: 'Full-Stack Web App' },
                                                { id: 'analytics', label: 'Data & KPI Dashboard' },
                                                { id: 'seo', label: 'SEO & Organic Growth' },
                                                { id: 'advisory', label: 'TechFriend Advisory' }
                                            ].map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    onClick={() => setEstimatorScope(opt.id)}
                                                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border text-left transition-all ${estimatorScope === opt.id
                                                            ? 'bg-[#0284C7] text-white border-[#0284C7]'
                                                            : `${palette.inputBg} ${palette.border} hover:border-[#0284C7]`
                                                        }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Step 2: Select Scale */}
                                    <div className="space-y-2">
                                        <label className="block text-xs font-mono font-bold uppercase">
                                            2. Organization Stage
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {[
                                                { id: 'starter', label: 'MVP / Launch' },
                                                { id: 'growth', label: 'Scaling Brand' },
                                                { id: 'enterprise', label: 'Enterprise' }
                                            ].map((st) => (
                                                <button
                                                    key={st.id}
                                                    onClick={() => setEstimatorScale(st.id)}
                                                    className={`px-3 py-2.5 rounded-xl text-xs font-bold border text-center transition-all ${estimatorScale === st.id
                                                            ? 'bg-[#0284C7] text-white border-[#0284C7]'
                                                            : `${palette.inputBg} ${palette.border} hover:border-[#0284C7]`
                                                        }`}
                                                >
                                                    {st.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Calculated Result Box */}
                                    <div className={`p-5 rounded-2xl border ${palette.border} ${palette.inputBg} space-y-3`}>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-mono opacity-75">ESTIMATED DELIVERY</span>
                                            <span className={`text-lg font-extrabold ${palette.accentText}`}>
                                                {estimate.timeline}
                                            </span>
                                        </div>
                                        <div className="space-y-1.5">
                                            {estimate.deliverables.map((d, i) => (
                                                <div key={i} className="flex items-center gap-2 text-xs font-medium">
                                                    <CheckCircle2 className={`w-3.5 h-3.5 ${palette.accentText}`} />
                                                    <span>{d}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <button
                                            onClick={() => {
                                                setContactForm((prev) => ({
                                                    ...prev,
                                                    message: `Hi Saddam, I generated a ${estimate.timeline} blueprint for ${estimatorScope.toUpperCase()} (${estimatorScale} stage) and would love to discuss.`
                                                }));
                                                navigateToSection('contact');
                                            }}
                                            className="w-full mt-2 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold uppercase tracking-wider transition-all"
                                        >
                                            Send This Blueprint to Saddam →
                                        </button>
                                    </div>
                                </div>

                                {/* Interactive Tool B: TechFriend Live Concierge */}
                                <div
                                    className={`lg:col-span-6 rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-7 sm:p-8 shadow-xl flex flex-col justify-between space-y-4`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <Terminal className={`w-5 h-5 ${palette.accentText}`} />
                                            <h3 className="text-lg font-extrabold">TechFriend Interactive Guide</h3>
                                        </div>
                                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 text-[10px] font-mono font-bold">
                                            ONLINE
                                        </span>
                                    </div>

                                    <div
                                        className={`h-60 overflow-y-auto p-4 rounded-2xl border ${palette.border} ${palette.inputBg} space-y-3 text-sm`}
                                    >
                                        {conciergeMessages.map((msg, i) => (
                                            <div
                                                key={i}
                                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                            >
                                                <div
                                                    className={`max-w-[82%] px-4 py-2.5 rounded-2xl leading-relaxed ${msg.sender === 'user'
                                                            ? 'bg-[#0284C7] text-white font-medium'
                                                            : `${palette.cardSolid} border ${palette.border}`
                                                        }`}
                                                >
                                                    {msg.text}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <form onSubmit={handleConciergeSubmit} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={conciergeInput}
                                            onChange={(e) => setConciergeInput(e.target.value)}
                                            placeholder="Ask about Suptatech, SK Digital, or hiring..."
                                            className={`flex-1 px-4 py-3 rounded-xl border ${palette.border} ${palette.inputBg} text-sm focus:outline-none focus:border-[#0284C7]`}
                                        />
                                        <button
                                            type="submit"
                                            className="px-5 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold uppercase tracking-wider"
                                        >
                                            Ask
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* --- 7. EXECUTIVE CONTACT SECTION (#contact) --- */}
                    <section id="contact" className={`py-20 border-t ${palette.border}`}>
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid lg:grid-cols-12 gap-12">
                                <div className="lg:col-span-5 space-y-6">
                                    <span
                                        className={`font-mono text-xs font-bold uppercase tracking-widest ${palette.accentText}`}
                                    >
                                        06 // DIRECT EXECUTIVE LINE
                                    </span>
                                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                                        Let&apos;s Build Something Remarkable
                                    </h2>
                                    <p className={`text-base ${palette.textMuted} leading-relaxed`}>
                                        Whether you need a seasoned Full-Stack Developer, Data Analyst, Project Manager,
                                        SEO Strategist, or a trusted TechFriend partner—reach out directly.
                                    </p>

                                    <div className="space-y-3.5 text-sm">
                                        <a
                                            href="mailto:saddamkathat219@gmail.com"
                                            className={`flex items-center gap-3.5 p-4 rounded-2xl border ${palette.border} ${palette.card} hover:border-[#0284C7] transition-all`}
                                        >
                                            <Mail className={`w-5 h-5 ${palette.accentText}`} />
                                            <div>
                                                <div className="text-[11px] font-mono opacity-70">EMAIL</div>
                                                <div className="font-bold">saddamkathat219@gmail.com</div>
                                            </div>
                                        </a>

                                        <a
                                            href="tel:+917877273718"
                                            className={`flex items-center gap-3.5 p-4 rounded-2xl border ${palette.border} ${palette.card} hover:border-[#0284C7] transition-all`}
                                        >
                                            <Phone className={`w-5 h-5 ${palette.accentText}`} />
                                            <div>
                                                <div className="text-[11px] font-mono opacity-70">DIRECT PHONE / WHATSAPP</div>
                                                <div className="font-bold">+91 7877273718</div>
                                            </div>
                                        </a>

                                        <div
                                            className={`flex items-center gap-3.5 p-4 rounded-2xl border ${palette.border} ${palette.card}`}
                                        >
                                            <MapPin className={`w-5 h-5 ${palette.accentText}`} />
                                            <div>
                                                <div className="text-[11px] font-mono opacity-70">HEADQUARTERS</div>
                                                <div className="font-bold">SK Digital Services • Ajmer, India (Global)</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Form */}
                                <div className="lg:col-span-7">
                                    <div
                                        className={`rounded-3xl border ${palette.border} ${palette.card} backdrop-blur-xl p-7 sm:p-10 shadow-xl`}
                                    >
                                        {contactSubmitted ? (
                                            <div className="py-12 text-center space-y-3">
                                                <CheckCircle2 className={`w-14 h-14 mx-auto ${palette.accentText}`} />
                                                <h3 className="text-2xl font-extrabold">Inquiry Received</h3>
                                                <p className={`text-sm ${palette.textMuted} max-w-md mx-auto`}>
                                                    Thank you, {contactForm.name}. Saddam Kathat will review your message and
                                                    respond promptly.
                                                </p>
                                            </div>
                                        ) : (
                                            <form onSubmit={handleContactSubmit} className="space-y-5">
                                                <div className="grid sm:grid-cols-2 gap-5">
                                                    <div>
                                                        <label className="block text-xs font-mono font-bold uppercase mb-2">
                                                            Your Name *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            required
                                                            value={contactForm.name}
                                                            onChange={(e) =>
                                                                setContactForm({ ...contactForm, name: e.target.value })
                                                            }
                                                            placeholder="Full Name"
                                                            className={`w-full px-4 py-3.5 rounded-xl border ${palette.border} ${palette.inputBg} text-sm focus:outline-none focus:border-[#0284C7]`}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-mono font-bold uppercase mb-2">
                                                            Work Email *
                                                        </label>
                                                        <input
                                                            type="email"
                                                            required
                                                            value={contactForm.email}
                                                            onChange={(e) =>
                                                                setContactForm({ ...contactForm, email: e.target.value })
                                                            }
                                                            placeholder="name@organization.com"
                                                            className={`w-full px-4 py-3.5 rounded-xl border ${palette.border} ${palette.inputBg} text-sm focus:outline-none focus:border-[#0284C7]`}
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-mono font-bold uppercase mb-2">
                                                        How Can I Help You?
                                                    </label>
                                                    <select
                                                        value={contactForm.roleNeed}
                                                        onChange={(e) =>
                                                            setContactForm({ ...contactForm, roleNeed: e.target.value })
                                                        }
                                                        className={`w-full px-4 py-3.5 rounded-xl border ${palette.border} ${palette.inputBg} text-sm focus:outline-none focus:border-[#0284C7]`}
                                                    >
                                                        <option>Full-Stack Web Application Development</option>
                                                        <option>SK Digital Services — Agency Partnership</option>
                                                        <option>Data Analytics &amp; Executive Dashboards</option>
                                                        <option>Project Management &amp; Technical Leadership</option>
                                                        <option>SEO Management &amp; Organic Growth</option>
                                                        <option>TechFriend Freelance Advisory</option>
                                                    </select>
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-mono font-bold uppercase mb-2">
                                                        Project Details *
                                                    </label>
                                                    <textarea
                                                        rows={4}
                                                        required
                                                        value={contactForm.message}
                                                        onChange={(e) =>
                                                            setContactForm({ ...contactForm, message: e.target.value })
                                                        }
                                                        placeholder="Share your goals, timeline, or technical challenges..."
                                                        className={`w-full px-4 py-3.5 rounded-xl border ${palette.border} ${palette.inputBg} text-sm focus:outline-none focus:border-[#0284C7] resize-none`}
                                                    />
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="w-full py-4 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2"
                                                >
                                                    <span>Transmit Message</span>
                                                    <Send className="w-4 h-4" />
                                                </button>
                                            </form>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            )}

            {/* --- FOOTER --- */}
            <footer className={`relative z-10 border-t ${palette.border} py-10`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-xs font-mono">
                        <span className="w-2.5 h-2.5 rounded-xs bg-[#D52B1E]" />
                        <span>
                            &copy; {new Date().getFullYear()} <strong>Saddam Kathat</strong> • Founder &amp; Tech
                            Lead, SK Digital Services.
                        </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold">
                        <button onClick={openSuptatechPage} className="hover:text-[#0284C7] transition-colors">
                            Suptatech Journey
                        </button>
                        <a
                            href="https://github.com/saddamkathat01"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#0284C7] transition-colors"
                        >
                            GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/skathat"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#0284C7] transition-colors"
                        >
                            LinkedIn
                        </a>
                    </div>
                </div>
            </footer>

            {/* --- LATEST PROJECT SPOTLIGHT POPUP MODAL (Auto-Triggers on Visit) --- */}
            {showLatestPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-md animate-alpine-reveal">
                    <div
                        className={`relative w-full max-w-lg rounded-3xl border ${palette.border} ${palette.cardSolid} p-7 sm:p-8 shadow-2xl space-y-5`}
                    >
                        <button
                            onClick={() => setShowLatestPopup(false)}
                            aria-label="Close Latest Project Popup"
                            className={`absolute top-5 right-5 p-2 rounded-xl border ${palette.border} hover:border-[#0284C7] transition-colors`}
                        >
                            <X className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-md bg-[#D52B1E] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                                LATEST RELEASE
                            </span>
                            <span className={`text-xs font-mono font-semibold ${palette.accentText}`}>
                                SK DIGITAL SERVICES FLAGSHIP
                            </span>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-extrabold tracking-tight">
                                See Our Latest Project: <span className={palette.accentText}>Suptatech</span>
                            </h3>
                            <p className={`text-sm ${palette.textMuted} leading-relaxed`}>
                                Discover how Saddam Kathat &amp; SK Digital Services engineered the Suptatech
                                platform from initial architecture to high-availability deployment—complete with
                                executive analytics and SEO infrastructure.
                            </p>
                        </div>

                        <div className={`p-4 rounded-2xl border ${palette.border} ${palette.inputBg} flex items-center justify-between text-xs font-mono`}>
                            <span>STATUS: LIVE PRODUCTION</span>
                            <span className={`font-bold ${palette.accentText}`}>4-PHASE CASE STUDY →</span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-1">
                            <button
                                onClick={openSuptatechPage}
                                className="flex-1 py-3.5 px-5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
                            >
                                <Rocket className="w-4 h-4" />
                                <span>Explore Suptatech Journey</span>
                            </button>
                            <a
                                href={SUPTATECH_LIVE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`py-3.5 px-5 rounded-xl border ${palette.border} font-bold text-xs uppercase tracking-wider hover:border-[#38BDF8] flex items-center justify-center gap-1.5 transition-colors`}
                            >
                                <span>Live Site</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}