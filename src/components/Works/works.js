import React, { useState, useEffect } from 'react';
import './works.css';
import Portfolio1 from '../../assets/portfolio-1.png';
import Portfolio2 from '../../assets/portfolio-2.PNG';
import Portfolio3 from '../../assets/portfolio-3.PNG';
import Portfolio4 from '../../assets/portfolio-4.png';
import FubboxImg from '../../assets/fubbox.png';
import Portfolio6 from '../../assets/portfolio-6.png';
import HackathonThumbnail from '../../assets/hackathon-thumbn-ai.png';
import HackathonUniConnect1 from '../../assets/hackathon-uniconnect-1.png';
import HackathonUniConnect2 from '../../assets/hackathon-uniconnect-2.png';
import HackathonKlova from '../../assets/hackathon-klova.jpg';
import HackathonBudTrack from '../../assets/hackathon-budtrack.png';
import HedgeComputersImg from '../../assets/hedge-computers.png';
import AmaosoImg from '../../assets/amaoso.png';
import EzeouguPortfolioImg from '../../assets/ezeougu-portfolio.png';
import FatRoosterImg from '../../assets/fatrooster.png';
import AvailableTechImg from '../../assets/available-tech.png';
import SabiTradeImg from '../../assets/sabitrade.png';
import StudyDeskImg from '../../assets/studydesk.png';
import OrdaImg from '../../assets/orda.png';
import RetweetImg from '../../assets/retweet.png';
import ResumeMatcherImg from '../../assets/resume-matcher.png';
import EyeAnimationImg from '../../assets/eye-animation.png';
import { 
    SparklesIcon, 
    ArrowUpRightIcon, 
    WhatsAppIcon, 
    EyeIcon, 
    CloseIcon, 
    CheckIcon, 
    BriefcaseIcon, 
    TrophyIcon, 
    RocketIcon,
    ExternalLinkIcon,
    GitHubIcon
} from '../common/Icons';

/* Commercial & Client Works */
const commercialItems = [
    {
        id: "comm-availabletech",
        title: "Available Tech — Premium Device Catalog & Market Inquiry Platform",
        subtitle: "Founder & CEO • Next.js 16, React 19, Dynamic Inventory & WhatsApp Price Routing",
        category: "web",
        categoryLabel: "Founder Venture • Tech Catalog & Sourcing",
        accentColor: "#3b82f6",
        image: AvailableTechImg,
        imageType: "web",
        liveUrl: "https://available-tech.vercel.app/",
        isLiveFounder: true,
        statusBadge: "Live Production",
        summary: "Founded and engineered by Poet Sony as CEO, Available Tech is Computer Village's premier digital technology catalog, daily market pricing engine, and WhatsApp inquiry platform.",
        description: "Founded and executive-led by Oluwaniyi Amao (Poet Sony) as CEO, Available Tech (available-tech.vercel.app) is Computer Village Ikeja's premier modern technology sourcing and device catalog company. Architected the platform from the ground up with Next.js 16.2, React 19, TypeScript, and Tailwind CSS v4, delivering an Apple-inspired dark/light interface showcasing brand-new and pristine UK-used MacBooks, laptops, iPhones, and Android flagships with daily real-time market rate alignment, instant brand filtering, zero-config cloud storage persistence, and automated WhatsApp procurement routing with pre-filled device configurations.",
        deliverables: [
            "Apple-inspired dark/light responsive interface with frosted glass accents and fluid micro-interactions",
            "High-performance catalog engine for UK-used & brand-new MacBooks, high-end laptops, and smartphones",
            "Real-time daily market pricing updates and custom device availability verification",
            "Automated WhatsApp inquiry router generating structured pre-filled device specification messages",
            "Direct bespoke product request engine allowing customers to source rare configurations and models",
            "Comprehensive Computer Village Ikeja retail showroom alignment and nationwide insured delivery support"
        ],
        tags: ["Founder & CEO", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Supabase", "E-Commerce", "Hardware Catalog", "WhatsApp Automation"],
        inquiryText: "Hi Poet Sony, I saw Available Tech in your portfolio and would like to build a technology catalog / e-commerce platform!"
    },
    {
        id: "comm-sabitrade",
        title: "SabiTrade — Mobile-First Vocational Learning & Local Gig Marketplace",
        subtitle: "Founder & CEO • Next.js 16, React 19, Offline PWA & Verified Badge System",
        category: "web",
        categoryLabel: "Founder Venture • Vocational EdTech",
        accentColor: "#ea580c",
        image: SabiTradeImg,
        imageType: "web",
        liveUrl: "https://sabi-trade.vercel.app/",
        isLiveFounder: true,
        statusBadge: "Live Production",
        summary: "Founded and executive-led by Poet Sony as CEO, SabiTrade is Nigeria's premier mobile-first vocational education and localized trade gig engine empowering youth with practical mastery and verified credentials.",
        description: "Founded and executive-led by Oluwaniyi Amao (Poet Sony) as CEO, SabiTrade (sabi-trade.vercel.app) is an offline-first vocational training and localized trade apprenticeship ecosystem built on Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4. Engineered to bridge youth employment and vocational skills across Nigeria with lightweight interactive lessons in English and Pidgin NG that run 100% offline, verifiable digital trade skill badges, and direct WhatsApp job-matching telemetry connecting verified local artisans to paying neighborhood gigs.",
        deliverables: [
            "Offline-first vocational trade curriculums across phone repair, electrical installation, fashion design, and solar tech",
            "Interactive skill assessments with instant verifiable digital certificate/badge verification",
            "Direct WhatsApp gig application router matching certified artisans with localized job requests",
            "Dual English & Pidgin audio/visual instruction framework optimized for low-bandwidth mobile browsers",
            "Artisanal branding, verified credentials registry, and high-conversion interactive onboarding funnels"
        ],
        tags: ["Founder & CEO", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Offline PWA", "Vocational EdTech", "WhatsApp Automation"],
        inquiryText: "Hi Poet Sony, I saw SabiTrade in your portfolio and would like to build a vocational edtech / marketplace platform!"
    },
    {
        id: "comm-fatrooster",
        title: "Fat Rooster — Digital Storefront & Online Ordering Engine",
        subtitle: "Next.js 16, React 19, Dynamic Cart & WhatsApp Order Routing",
        category: "web",
        categoryLabel: "E-Commerce & Food Tech",
        accentColor: "#f97316",
        image: FatRoosterImg,
        imageType: "web",
        liveUrl: "https://fatrooster.vercel.app/",
        summary: "High-performance digital storefront, interactive culinary menu, and automated multi-location order dispatch platform for Fat Rooster Lagos.",
        description: "Architected and engineered the modern digital ordering platform for Fat Rooster (fatrooster.vercel.app), Lagos' premier culinary spot for crispy chicken & chips, spicy peppered wings, and wood-fired pizzas across Richmond Estate (Ikate Lekki) and Sol Beach (Elegushi Gate 2). Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4, the platform features instant menu filtering, real-time search, customizable spice-level selectors, an interactive slide-out cart drawer, and automated checkout routing directly to WhatsApp dispatch and third-party delivery partners (Mano & Glovo).",
        deliverables: [
            "Interactive digital menu with instant category filtering across signature chicken, wood-fired pizzas, platters, sides, and drinks",
            "Real-time food item search query matching with instant results",
            "Customizable spice level configuration (Mild, Medium Rooster Heat, Lagos Pepper Hot 🔥)",
            "Dynamic slide-out Cart Drawer with real-time quantity modifiers, item price calculations (₦), and order notes",
            "Automated WhatsApp checkout router generating structured order payloads with customer location and itemized totals",
            "Multi-location fulfillment routing for Ikate Lekki Flagship Kitchen and Sol Beach Elegushi beachfront cabana delivery",
            "Direct integration links with Mano and Glovo for instant delivery dispatch across Lekki, Ikate, Chevron, and Victoria Island"
        ],
        tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "E-Commerce", "Cart Architecture", "WhatsApp Automation", "Food Tech"],
        inquiryText: "Hi Poet Sony, I saw the Fat Rooster digital storefront in your portfolio and would like to build an e-commerce / ordering platform!"
    },
    {
        id: "comm-amaoso",
        title: "Amaoso — Solar Technology & Industrial Luminaire Portal",
        subtitle: "React 19, TypeScript, Solar Sizing Engine & B2B Procurement",
        category: "web",
        categoryLabel: "Industrial Platform",
        accentColor: "#c9313b",
        image: AmaosoImg,
        imageType: "web",
        liveUrl: "https://amaoso.vercel.app/",
        summary: "Modern high-performance web platform, interactive solar lighting sizing estimator, and B2B procurement engine for Lagos Amaoso Solar Technology Co., Ltd.",
        description: "Architected and engineered a cutting-edge web application for Lagos Amaoso Solar Technology Co., Ltd. (amaoso.vercel.app) to replace their legacy WordPress infrastructure. Built on React 19, TypeScript, Vite 8, and Tailwind CSS v4, the platform serves municipal contractors, estate developers, and international distributors with real-time luminaire filtering, a solar lighting sizing & diesel fuel savings calculator, automated multi-step RFQ generation, and direct WhatsApp engineering channels.",
        deliverables: [
            "Interactive Solar Lighting Sizing & Diesel Savings Estimator",
            "Multi-category product catalog with technical datasheet inspector",
            "Multi-step Proforma Request For Quote (RFQ) wizard with automated spec injection",
            "Direct WhatsApp engineering routing with pre-populated project parameters",
            "Factory showcase detailing 70+ lamp housing molds, 100+ patents, and production workshops",
            "Maryland Lagos HQ and Warri regional distribution depot locator"
        ],
        tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Solar Sizing Engine", "B2B E-Commerce", "Web Performance"],
        inquiryText: "Hi Poet Sony, I saw the Amaoso Solar Technology platform in your portfolio and would like to build an industrial web platform!"
    },
    {
        id: "comm-orda",
        title: "Orda — Social Commerce Storefront & Paystack Checkout Platform",
        subtitle: "Next.js 14, React, Prisma, Paystack Gateway & 1-Tap WhatsApp Dispatch",
        category: "web",
        categoryLabel: "Social Commerce • WhatsApp Storefront",
        accentColor: "#10b981",
        image: OrdaImg,
        imageType: "web",
        summary: "Full-stack digital storefront and ordering engine for Instagram and WhatsApp merchants with Paystack online payments and automated 1-tap WhatsApp dispatch.",
        description: "Architected and engineered Orda, a modern social commerce platform enabling Instagram and WhatsApp vendors to replace messy DM order taking with a single high-converting store link (/s/<store-name>). Built on Next.js 14, React, TypeScript, Prisma, and Tailwind CSS, the platform features instant public storefronts with slide-out cart drawers, verified Paystack gateway payments with server-side webhook reconciliation, automated 1-tap WhatsApp order forwarding with pre-formatted order manifests, and a real-time merchant operations dashboard tracking sales volume, fulfillment statuses, and inventory counts.",
        deliverables: [
            "High-converting public storefronts (/s/<store-name>) with dynamic catalog filtering, inventory stock tracking, and slide-out cart drawer",
            "Secure Paystack payment gateway integration with server-side webhook verification and transaction status guarantees",
            "Automated 1-tap WhatsApp order dispatcher generating structured order items, customer location, and delivery payment proofs",
            "Comprehensive vendor dashboard managing product variations, instant stock hides/deletions, and revenue metrics",
            "Session-secured vendor authentication with JOSE/JWT and Prisma database persistence"
        ],
        tags: ["Next.js 14", "React", "TypeScript", "Prisma", "Tailwind CSS", "Paystack API", "WhatsApp Automation", "E-Commerce", "Social Commerce"],
        inquiryText: "Hi Poet Sony, I saw Orda in your portfolio and would like to build an e-commerce / social commerce platform!"
    },
    {
        id: "comm-retweet",
        title: "ReTweet — Modern Microblogging Social Platform & Feed Architecture",
        subtitle: "Next.js 14, React, TypeScript, Tailwind CSS, Threading & Optimistic Interactions",
        category: "web",
        categoryLabel: "Social Media • Microblogging Architecture",
        accentColor: "#0ea5e9",
        image: RetweetImg,
        imageType: "web",
        liveUrl: "https://retweet-frontend.vercel.app/",
        githubUrl: "https://github.com/poet-sony101/ReTweet.git",
        summary: "Feature-complete microblogging web application and social feed architecture featuring real-time post composition, optimistic reactions, discussion threads, and search.",
        description: "Architected and developed ReTweet (retweet-frontend.vercel.app), a responsive microblogging web application and distributed social feed system built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Features dual 'For you' and 'Following' algorithmic feeds, dynamic post composer with character counter and image attachments, optimistic heart likes and retweet state updates, nested reply discussion threads (/tweet/[id]), comprehensive user profile views with follow/unfollow dynamics, saved bookmarks collections, dynamic user/hashtag search, and responsive mobile-first navigation.",
        deliverables: [
            "Dual-stream home feed ('For you' / 'Following') with optimistic interaction updates and relative timestamp telemetry",
            "Rich post composer with dynamic character threshold indicators, emoji selector, and image upload previews",
            "Nested discussion thread hierarchy with single-tweet detail views (/tweet/[id]) and authenticated reply cascades",
            "Real-time search engine matching usernames, user handles, and tweet keyword occurrences",
            "User profile architecture featuring customized header banners, following/follower counters, and tabbed post histories",
            "Dedicated user saves and bookmarks feed with instant sidebar recall"
        ],
        tags: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Lucide React", "Social Architecture", "Microblogging", "REST APIs"],
        inquiryText: "Hi Poet Sony, I saw ReTweet in your portfolio and would like to build a social media / feed-based platform!"
    },
    {
        id: "comm-resumematcher",
        title: "Resume Matcher Pro — Privacy-First ATS Reverse-Engineering & Optimization Suite",
        subtitle: "Node.js, Express, React, Vite, Tailwind CSS, Multi-Format PDF/DOCX Parsing & ATS Scoring",
        category: "web",
        categoryLabel: "Developer SaaS • AI/NLP Career Tool",
        accentColor: "#6366f1",
        image: ResumeMatcherImg,
        imageType: "web",
        liveUrl: "https://resumematcherpro.vercel.app/",
        githubUrl: "https://github.com/poet-sony101/Resume-Matcher-Pro.git",
        summary: "Privacy-first desktop & web ATS reverse-engineering platform that analyzes candidate resumes against job descriptions, computes multi-dimensional match scores, and audits keyword gaps.",
        description: "Architected and built Resume Matcher Pro (resumematcherpro.vercel.app), an enhanced, privacy-first alternative to resumematcher.fyi that runs with zero external cloud dependencies. Built with Node.js, Express, React, Vite, and Tailwind CSS, the platform reverse-engineers modern Applicant Tracking Systems (ATS) by ingesting multi-format resumes (PDF, DOCX) and Job Descriptions. Computes real-time multi-dimensional match scores across hard skills, soft skills, seniority alignment, and formatting health; features a smart semantic canonical mapper that resolves synonyms (e.g. k8s ↔ Kubernetes, Postgres ↔ PostgreSQL); audits formatting vulnerabilities; and generates high-converting bullet points following Google's XYZ formula (Accomplished [X] as measured by [Y] by doing [Z]).",
        deliverables: [
            "Multi-format resume ingest engine parsing complex PDF layouts and Word documents (.docx) with 100% local data privacy",
            "Real-time multi-dimensional ATS scoring breakdown evaluating hard skills, soft skills, seniority, and formatting health",
            "Synonym-aware semantic keyword mapping bridging acronyms and tool variants across technical domains",
            "Interactive live editor allowing candidates to modify text and observe real-time score improvements",
            "Google XYZ formula bullet point enhancer transforming passive experience entries into high-impact metric achievements",
            "Automated ATS health auditor detecting multi-column tables, unparseable headers, and font irregularities"
        ],
        tags: ["Node.js", "Express", "React", "Vite", "Tailwind CSS", "PDF Parsing", "NLP", "ATS Optimization", "Career Tech"],
        inquiryText: "Hi Poet Sony, I saw Resume Matcher Pro in your portfolio and would like to build an NLP / document parsing application!"
    },
    {
        id: "comm-studydesk",
        title: "StudyDesk — Browser-Native Student Academic & CGPA Command Center",
        subtitle: "Vanilla Modern ES Modules, Zero-Dependency Offline Architecture & Degree Class Estimator",
        category: "web",
        categoryLabel: "Academic SaaS • EdTech Tool",
        accentColor: "#3b82f6",
        image: StudyDeskImg,
        imageType: "web",
        liveUrl: "https://studyingdesk.vercel.app/",
        githubUrl: "https://github.com/poet-sony101/StudyDesk.git",
        summary: "Browser-native student planner, target CGPA predictor, and assignment tracker engineered with 100% client-side privacy and offline storage.",
        description: "Architected and developed StudyDesk (studyingdesk.vercel.app), a zero-dependency, browser-native academic command center for university students. Engineered in vanilla modern JavaScript (ES Modules), HTML5, and modern CSS3, the platform runs completely in the browser with zero server latency, instant local storage persistence, weighted 5.0 and 4.0 grading algorithms, live degree class projection, forward-looking target CGPA calculators, and encrypted JSON data backup/restore capabilities.",
        deliverables: [
            "Weighted GPA & CGPA calculation engine supporting both 5.0 and 4.0 national grading standards",
            "Live degree class projection (First Class, Second Class Upper) updating dynamically as grades are entered",
            "Predictive target CGPA calculator determining required average units and grade mixes across remaining semesters",
            "Deadline and assignment tracker with due-soon alerts and course-specific linking",
            "100% serverless, zero-tracking, client-side localStorage encryption and JSON file export/import backup"
        ],
        tags: ["JavaScript (ES6+)", "HTML5", "CSS3", "EdTech", "Offline-First", "Academic Tooling", "Client-Side SaaS"],
        inquiryText: "Hi Poet Sony, I saw StudyDesk in your portfolio and would like to build an educational web application!"
    },
    {
        id: "comm-eyeanimation",
        title: "Eye Animation Studio Pro — Interactive Biomechanical Eye Physics Engine",
        subtitle: "Pure HTML5, CSS3 3D Parallax, Spring-Damped Lerp Physics & Web Audio Synthesizer",
        category: "web",
        categoryLabel: "Creative Engineering • Interactive Physics",
        accentColor: "#a855f7",
        image: EyeAnimationImg,
        imageType: "web",
        liveUrl: "https://css-eye-animation-development.vercel.app/",
        githubUrl: "https://github.com/poet-sony101/CSS-Eye-Animation-Development.git",
        summary: "Zero-dependency interactive eye animation studio featuring spring-damped lerp physics, 3D corneal counter-parallax, micro-saccades, 4 character modes, and a Web Audio synthesizer.",
        description: "Engineered Eye Animation Studio Pro (css-eye-animation-development.vercel.app), a zero-dependency interactive CSS3 & Vanilla JavaScript biomechanical eye studio built with Applied Physics realism. Replaces robotic snapping with spring-damped inertia tracking, counter-parallax specular corneal glints, physiological micro-saccades, proximity-triggered pupil dilation, anatomical eyelid droop, and full 3D perspective head rigs. Features four distinct character modes (Duo Pro: Kai & Maya, Cyber Mecha Oculus with HUD lock-on reticles, Mystic Feline with slit pupils, and Minimalist Modern), an interactive studio dock with expressive triggers (Blink, Wink, Look Together, Surprise!), custom iris tinting, Warm/Midnight theme switching, and a procedural Web Audio API sound synthesizer.",
        deliverables: [
            "Spring-damped lerp ocular tracking engine with physiological micro-saccades and proximity-based pupil dilation",
            "Multi-layer 3D corneal optics with counter-parallax specular glints and anatomical upper-eyelid tracking",
            "3D perspective character head rigs (Kai & Maya) rotating smoothly on X/Y axes in response to pointer vectors",
            "Four switchable interactive modes: Duo Pro, Cyber Mecha Oculus (HUD reticle + coordinates), Mystic Feline, and Minimalist",
            "Interactive Studio Dock with expressive animation triggers (Blink, Wink, Look Together, Surprise!) and real-time physics sliders",
            "Zero-dependency procedural Web Audio API sound synthesizer and Warm Daylight / Midnight Dark theme engine"
        ],
        tags: ["JavaScript (ES6+)", "CSS3 3D Transforms", "HTML5", "Web Audio API", "Biomechanical Physics", "Creative Coding", "Zero-Dependency"],
        inquiryText: "Hi Poet Sony, I saw Eye Animation Studio Pro in your portfolio and loved the interactive physics and animation engineering!"
    },
    {
        id: "comm-ezeougu",
        title: "Ezeougu's J Portfolio — Creative Motion & Video Editing Platform",
        subtitle: "Digital CV, Video Editing Showcase & Client Booking Funnel",
        category: "web",
        categoryLabel: "Client Portfolio",
        accentColor: "#d4a373",
        image: EzeouguPortfolioImg,
        imageType: "web",
        liveUrl: "https://ezeougu-j-portfolio.vercel.app/",
        summary: "Bespoke digital portfolio and interactive CV platform engineered for video editor and motion graphics designer Ezeougu Joshua Uchechukwu.",
        description: "Designed and engineered a distinctive personal brand platform for Lagos-based video editor and motion graphics designer Ezeougu Joshua Uchechukwu. Delivered in October 2026, the website features a tailored warm espresso and bronze palette, an interactive showcase of high-converting advertisements and 4K course series, downloadable authentic CV document integration, and a multi-channel booking funnel across WhatsApp, direct mail, and phone call.",
        deliverables: [
            "Warm espresso (#141211) & bronze aesthetic with bespoke UI typography",
            "Motion graphics and commercial video editing showcase gallery",
            "Authentic downloadable PDF CV document integration (Ezeougu_Joshua_CV.pdf)",
            "Direct multi-channel client inquiry routing (WhatsApp, Direct Email, Call)",
            "Mobile-first responsive architecture with smooth micro-interactions"
        ],
        tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Design", "Portfolio Architecture", "Client Delivery", "Responsive Web"],
        inquiryText: "Hi Poet Sony, I saw Ezeougu's J Portfolio in your works and would like to build a custom portfolio website!"
    },
    {
        id: "comm-hedge",
        title: "Hedge Computers — E-Commerce Dealership & Workstation Portal",
        subtitle: "Next.js E-Commerce, Supabase & Laptop Discovery Engine",
        category: "web",
        categoryLabel: "Web Platform",
        accentColor: "#ef4444",
        image: HedgeComputersImg,
        imageType: "web",
        liveUrl: "https://hedge-computers.vercel.app/",
        githubUrl: "https://github.com/poet-sony101/Hedge-Computers.git",
        summary: "Digital dealership platform and dynamic inventory engine for Computer Village's premier laptop and MacBook specialist.",
        description: "Architected and deployed a modern e-commerce web platform for Hedge Computers in Computer Village, Ikeja, Lagos. Built with Next.js 16, React 19, and Supabase, the platform empowers professionals, creators, and students to discover verified USA-used and brand-new laptops with an interactive multi-spec laptop finder, real-time inventory management, warranty verifications, and direct WhatsApp sales workflows.",
        deliverables: [
            "Interactive Laptop Finder with dynamic CPU, RAM, and GPU filtering",
            "Real-time inventory database synchronized with Supabase & CloudStore",
            "Product spotlight showcase for executive workstations and MacBooks",
            "One-click WhatsApp direct sales routing with pre-populated specs",
            "Mobile-first responsive architecture optimized for low-latency browsing"
        ],
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion", "E-Commerce"],
        inquiryText: "Hi Poet Sony, I saw the Hedge Computers platform in your portfolio and would like to build an e-commerce platform!"
    },
    {
        id: "comm-fubbox",
        title: "Fubbox — Grocery & Essential Box Subscription Platform",
        subtitle: "Founder & CEO • Full-Stack E-Commerce & Subscription SaaS",
        category: "web",
        categoryLabel: "Founder Venture • Subscription Commerce",
        accentColor: "#e50914",
        image: FubboxImg,
        imageType: "web",
        liveUrl: "https://fubbox.com/",
        isLiveFounder: true,
        statusBadge: "Active Founder Venture",
        summary: "Founded and engineered by Poet Sony as CEO, Fubbox is Nigeria's premier grocery & kitchen essentials subscription platform delivering customized staple bundles to homes across Lagos.",
        description: "Founded and led by Oluwaniyi Amao (Poet Sony) as CEO, Fubbox (formerly StoqBox) is Nigeria's pioneering staple grocery and kitchen essential subscription platform. Engineered with a responsive modular architecture, Fubbox enables households and businesses to build personalized staple grocery boxes or choose pre-curated monthly bundles with automated recurring deliveries. Features dynamic cart state management, Save & Pay installment plans, offline-first PWA architecture, and live dispatch telemetry dashboards.",
        deliverables: [
            "Custom Box Builder with real-time calorie & budget calculator",
            "Automated monthly recurring subscription engine & Save & Pay installments",
            "Customer orders, live dispatch & delivery status dashboard",
            "Mobile-first responsive PWA design with offline cart support"
        ],
        tags: ["Founder & CEO", "React 19", "TypeScript", "Tailwind CSS v4", "Node.js", "Supabase", "REST API", "PWA"],
        inquiryText: "Hi Poet Sony, I saw Fubbox in your portfolio and would like to discuss a project!"
    },
    {
        id: "comm-2",
        title: "GMG Hair Salon & Spa — Booking & Digital Portal",
        subtitle: "Commercial Salon & Spa Client Platform",
        category: "web",
        categoryLabel: "Client Platform",
        accentColor: "#d97706",
        image: Portfolio2,
        imageType: "web",
        summary: "Full-service digital portal for premium hair salon and luxury spa services in Nigeria.",
        description: "Designed and engineered an elegant client experience featuring an online appointment booking engine, treatment catalog with transparent pricing tiers, stylist showcase gallery, and seamless brand identity integration.",
        deliverables: [
            "Online appointment booking with date & stylist selection",
            "Interactive service menu and transparent pricing tables",
            "Responsive client gallery and treatment showcase",
            "Direct WhatsApp and call integration for client inquiries"
        ],
        tags: ["React", "JavaScript", "Responsive UI", "Appointment Engine", "Brand Identity"],
        inquiryText: "Hi Poet Sony, I saw the GMG Hair Salon & Spa website in your portfolio and would like to build something similar!"
    },
    {
        id: "comm-3",
        title: "El Akubé Collection — Fashion Brand & Merchandise Identity",
        subtitle: "Luxury Apparel Identity & Emblem Design",
        category: "design",
        categoryLabel: "Graphic Design",
        accentColor: "#ef4444",
        image: Portfolio1,
        imageType: "graphic",
        summary: "Complete visual identity and merchandise branding for luxury apparel brand El Akubé Collection.",
        description: "Crafted a distinctive, bold brand mark featuring custom curved typography with drop-shadow relief alongside circular geometric apparel emblems and metal pin designs. Perfected for high-end fashion tags, embroidered jackets, and digital lookbooks.",
        deliverables: [
            "Custom bespoke typography lettering with 3D contouring",
            "Geometric circular pin badges and embroidered emblem vectors",
            "Apparel hang-tag system and garment branding guidelines",
            "High-resolution vector assets for screen printing & embroidery"
        ],
        tags: ["Brand Identity", "Merchandise Design", "Typography", "Vector Illustration", "Emblem Design"],
        inquiryText: "Hi Poet Sony, I loved your El Akubé Collection branding design in your portfolio and want to discuss custom branding!"
    },
    {
        id: "comm-4",
        title: "Logo Knox — Digital Creative Agency Platform",
        subtitle: "One-Stop Solution Branding & Designing Agency",
        category: "web",
        categoryLabel: "Agency Platform",
        accentColor: "#8b5cf6",
        image: Portfolio3,
        imageType: "web",
        liveUrl: "https://www.logoknox.com/",
        summary: "Digital experiences engineered to perform — high-converting agency portal for brand-focused creative solutions.",
        description: "A comprehensive digital agency web platform engineered for maximum client conversion. Features dynamic service catalogs, bundled combo pricing packages, interactive portfolio sampler carousels, and live client chat widgets.",
        deliverables: [
            "Multi-tier service & combo pricing packaging architecture",
            "Interactive client onboarding flow with real-time support widget",
            "Portfolio showcase carousels with smooth micro-interactions",
            "SEO-optimized landing pages engineered for high conversion"
        ],
        tags: ["React.js", "Modern CSS", "UI/UX Architecture", "Conversion Funnels", "Web Performance"],
        inquiryText: "Hi Poet Sony, I saw the Logo Knox creative agency platform in your portfolio and have a project to discuss!"
    },
    {
        id: "comm-5",
        title: "Boucherie — Authentic French Gastronomy Portal",
        subtitle: "Traditional Culinary Experience & Digital Menu",
        category: "web",
        categoryLabel: "Culinary Experience",
        accentColor: "#f59e0b",
        image: Portfolio4,
        imageType: "web",
        summary: "Traditional French culinary web application celebrating good food and joie de vivre.",
        description: "An evocative culinary web experience showcasing artisanal French dishes, wine pairings, and dining ambiance. Features responsive sliding hero carousels, seasonal menu breakdowns, and table reservation flows.",
        deliverables: [
            "Interactive sliding hero carousel with pause and play controls",
            "Mobile-first digital menu highlighting ingredients and culinary origins",
            "Online table reservation interface with party size selection",
            "Warm, appetizing typography and dark bistro visual styling"
        ],
        tags: ["React", "Mobile-First", "Interactive Menu", "Visual Storytelling", "Hospitality UI"],
        inquiryText: "Hi Poet Sony, I saw the Boucherie restaurant website in your portfolio and would like to discuss building a restaurant platform!"
    },
    {
        id: "comm-6",
        title: "Story | Board | Films — Cinematic Studio Monogram",
        subtitle: "Film Production & Studio Vector Identity",
        category: "design",
        categoryLabel: "Vector Graphics",
        accentColor: "#06b6d4",
        image: Portfolio6,
        imageType: "graphic",
        summary: "Minimalist monochrome monogram logo and vector identity for film production house Story Board Films.",
        description: "Designed a clean, dynamic monogram combining the letters 'S' and 'B' into a stylized film aperture and roll motif with custom drop-shadow depth. Tailored for cinematic title slates, movie credits, production gear, and digital watermarks.",
        deliverables: [
            "Monochrome geometric monogram logo design",
            "Scale-invariant vector curves suitable for 4K video title slates",
            "Branded watermark lockups for digital film reels and pitch decks",
            "Typography guidelines for studio correspondence and credits"
        ],
        tags: ["Logo Design", "Vector Graphics", "Cinematography", "Monogram", "Iconography"],
        inquiryText: "Hi Poet Sony, I saw your Story Board Films logo and vector design in your portfolio and need a custom brand mark!"
    }
];

/* Hackathon & Innovation Competitions */
const hackathonItems = [
    {
        id: "hack-1",
        name: "Monad Blitz Lagos",
        organizer: "Monad Foundation",
        projectTitle: "Thumbn(AI)l — AI Thumbnail Generator",
        category: "finalist",
        standingBadge: "Top 6 Finalist",
        badgeStyle: "standingGold",
        standingRank: "Top 6",
        hasImage: true,
        image: HackathonThumbnail,
        imageType: "web",
        accentColor: "#f59e0b",
        githubUrl: "https://github.com/poet-sony101",
        tagline: "High-CTR AI thumbnail generation platform engineered on Monad's high-throughput ecosystem.",
        summary: "AI thumbnail generation platform designed for creators, digital marketers, and video editors to create high-converting thumbnails in seconds.",
        description: "Built during the high-intensity Monad Blitz Lagos hackathon. Thumbn(AI)l solves the creator bottleneck by utilizing structured prompt styling, multi-aspect ratio rendering (16:9, 1:1, 9:16), dynamic aesthetic themes, and tailored color schemes to generate viral video thumbnails instantly.",
        highlights: [
            "Top 6 placement among hundreds of competitive builders across Lagos",
            "Multi-aspect ratio rendering (YouTube 16:9, Square 1:1, Shorts/TikTok 9:16)",
            "Dynamic style selectors (Bold & Graphic, Minimalist, Cyberpunk, 3D Render)",
            "Fluid UI built with React, Vite, Motion, and Lenis smooth scrolling"
        ],
        tags: ["React", "TypeScript", "Tailwind CSS", "Motion", "Lenis", "AI Prompt Engineering", "Monad"],
        folderRef: "Desktop: AI Thumbnail Generator",
        inquiryText: "Hi Poet Sony, I saw your Thumbn(AI)l project from Monad Blitz Lagos in your portfolio!"
    },
    {
        id: "hack-2",
        name: "PESSA Innovation Challenge (PIC)",
        organizer: "Physical & Earth Science Students' Association (PESSA)",
        projectTitle: "UNICONNECT 1.0",
        category: "finalist",
        standingBadge: "Top 5 (4th Place)",
        badgeStyle: "standingGold",
        standingRank: "4th Place",
        hasImage: true,
        image: HackathonUniConnect1,
        imageType: "web",
        themeGradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
        iconLetter: "U",
        accentColor: "#3b82f6",
        githubUrl: "https://github.com/poet-sony101/UniConnect",
        tagline: "Real-time academic peer network & campus collaboration ecosystem for university students.",
        summary: "Campus academic connectivity engine uniting student communities, study pods, and departmental resource sharing.",
        description: "Campus communication and academic resources often remain trapped in disjointed messaging threads. Built UNICONNECT to bridge student peers with real-time websocket messaging, departmental hubs, collaborative study rooms, and campus opportunities. Competed and secured 4th place overall in the Physical & Earth Science Students' Association (PESSA) Innovation Challenge.",
        highlights: [
            "4th place finalist standing in university-wide innovation competition",
            "Real-time websocket communication powered by Socket.io and Axios",
            "Departmental resource hubs and collaborative student study rooms",
            "Intuitive modern UI built with React, Vite, and Framer Motion"
        ],
        tags: ["React", "Vite", "Socket.io", "Axios", "Tailwind CSS", "Framer Motion"],
        folderRef: "Desktop: UniConnect",
        inquiryText: "Hi Poet Sony, I saw your UniConnect project from PESSA Innovation Challenge!"
    },
    {
        id: "hack-3",
        name: "SEES Hackathon 2026",
        organizer: "Society of Electrical, Electronics & Computer Engineering Students (SEES)",
        projectTitle: "UNICONNECT 2.0",
        category: "finalist",
        standingBadge: "11th Place",
        badgeStyle: "standingCyan",
        standingRank: "11th Place",
        hasImage: true,
        image: HackathonUniConnect2,
        imageType: "web",
        themeGradient: "linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)",
        iconLetter: "U2",
        accentColor: "#06b6d4",
        githubUrl: "https://github.com/poet-sony101/UniConnect",
        tagline: "High-concurrency distributed campus collaboration architecture with real-time sockets.",
        summary: "High-concurrency distributed campus collaboration platform built to withstand university exam period traffic.",
        description: "The second-generation evolution of UNICONNECT developed during the SEES 2026 Engineering Hackathon. Rebuilt with React 19, Tailwind CSS v4, and distributed backend state handling for instant room synchronization and minimal latency under peak concurrent student load.",
        highlights: [
            "11th place finish in the highly competitive SEES 2026 Engineering Hackathon",
            "Distributed real-time state synchronization with socket.io-client",
            "Low-latency room messaging and study group channels",
            "Upgraded frontend to React 19 and Tailwind CSS v4"
        ],
        tags: ["React 19", "Tailwind CSS v4", "Socket.io-client", "Node.js", "Express", "REST API"],
        folderRef: "Desktop: UniConnect",
        inquiryText: "Hi Poet Sony, I saw your UniConnect 2.0 submission at SEES Hackathon 2026!"
    },
    {
        id: "hack-4",
        name: "PIDEC 1.0 (Project Innovation & Design)",
        organizer: "Engineering & Applied Sciences Council",
        projectTitle: "KLOVA — Drainage Bio-Filter System",
        category: "finalist",
        standingBadge: "Top 7 Finalist",
        badgeStyle: "standingGreen",
        standingRank: "Top 7",
        hasImage: true,
        image: HackathonKlova,
        imageType: "web",
        themeGradient: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
        iconLetter: "K",
        accentColor: "#10b981",
        tagline: "Passive, modular, multi-stage bio-filter treatment system for contaminated urban drainage water.",
        summary: "Zero-energy passive bio-filtration matrix applying fluid mechanics to purify open metropolitan drainage water.",
        description: "Contaminated runoff and untreated municipal drain water degrade ecosystems across African cities. Leveraged my Applied Physics and environmental science background to pitch KLOVA: a gravity-fed, modular multi-stage bio-filtration system that purifies heavy metal runoff in open metropolitan gutters without requiring electrical power.",
        highlights: [
            "Top 7 Finalist pitched innovation among cross-disciplinary engineering teams",
            "Multi-stage passive filtration matrix removing sediment and chemical contaminants",
            "Zero external power required — 100% gravity and hydrostatic pressure driven",
            "Modular interlocking design for rapid deployment in existing metropolitan gutters"
        ],
        tags: ["Applied Physics", "Fluid Dynamics", "Bio-Filtration Matrix", "Environmental Engineering", "Hardware Modeling"],
        folderRef: "Pitched Engineering Solution",
        inquiryText: "Hi Poet Sony, I read about KLOVA, your bio-filter drainage system from PIDEC 1.0!"
    },
    {
        id: "hack-5",
        name: "OPay Hackathon Challenge",
        organizer: "OPay Nigeria",
        projectTitle: "BudTrack — AI Financial Intelligence Layer",
        category: "finalist",
        standingBadge: "Quarter-Finalist",
        badgeStyle: "standingPurple",
        standingRank: "Quarter-Finalist",
        hasImage: true,
        image: HackathonBudTrack,
        imageType: "web",
        themeGradient: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
        iconLetter: "B",
        accentColor: "#8b5cf6",
        githubUrl: "https://github.com/poet-sony101",
        tagline: "AI-powered personal finance, cash-flow pulse gauge, and wealth-education mini-program for Gen Z & Gen Alpha.",
        summary: "AI-powered personal finance and wealth-education mini-program designed for OPay's next-generation digital banking app.",
        description: "Engineered BudTrack as an interactive OPay mini-program targeting Nigeria's Gen Z and Gen Alpha. Features a signature 'Cash-Flow Pulse' velocity gauge, real-time spending insights via Recharts, a micro-investment marketplace (T-Bills, index funds), and gamified financial literacy quests.",
        highlights: [
            "Quarter-Finalist standing in the nationwide OPay FinTech Hackathon",
            "Signature 'PulseRing' cash-flow velocity and spending health gauge",
            "Spend insights breakdowns and weekly comparison charts via Recharts",
            "Micro-investment marketplace (T-Bills, index funds) and gamified literacy quests"
        ],
        stack: ["React 18", "Tailwind CSS", "Recharts", "Lucide React", "OPay Mini-Program", "Financial Modeling"],
        folderRef: "Desktop: budtrack",
        inquiryText: "Hi Poet Sony, I saw your BudTrack mini-program from the OPay Hackathon!"
    }
];

const Works = () => {
    const [sectionTab, setSectionTab] = useState('commercial'); // 'commercial' | 'hackathons'
    const [activeCommFilter, setActiveCommFilter] = useState('all');
    const [activeHackFilter, setActiveHackFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    // Close modal on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedProject(null);
            }
        };

        if (selectedProject) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedProject]);

    // Commercial filtering
    const filteredCommercial = activeCommFilter === 'all'
        ? commercialItems
        : commercialItems.filter(p => p.category === activeCommFilter);

    // Hackathon filtering
    const filteredHackathons = activeHackFilter === 'all'
        ? hackathonItems
        : hackathonItems.filter(h => h.category === activeHackFilter);

    return (
        <section id="works" className="worksSection">
            <div className="worksContainer">
                <div className="sectionHeader">
                    <span className="sectionEyebrow">
                        <SparklesIcon size={16} />
                        PORTFOLIO SHOWCASE
                    </span>
                    <h2 className="sectionTitle">
                        Selected works & <span className="gradient-text">digital projects</span>.
                    </h2>
                    <p className="sectionSubtitle">
                        Explore real-world client platforms, commercial software products, and competitive finalist hackathon solutions crafted by Poet Sony.
                    </p>
                </div>

                {/* Primary Section Switcher: Commercial vs. Hackathons */}
                <div className="worksCategorySwitch">
                    <button 
                        type="button"
                        className={`switchTabBtn ${sectionTab === 'commercial' ? 'active' : ''}`}
                        onClick={() => {
                            setSectionTab('commercial');
                            setActiveCommFilter('all');
                        }}
                    >
                        <BriefcaseIcon size={18} />
                        <span>Client & Company Works</span>
                        <span className="switchCountPill">{commercialItems.length}</span>
                    </button>
                    <button 
                        type="button"
                        className={`switchTabBtn ${sectionTab === 'hackathons' ? 'active' : ''}`}
                        onClick={() => {
                            setSectionTab('hackathons');
                            setActiveHackFilter('all');
                        }}
                    >
                        <TrophyIcon size={18} />
                        <span>Hackathons & Competitions</span>
                        <span className="switchCountPill goldPill">{hackathonItems.length}</span>
                    </button>
                </div>

                {/* ========================================================
                    VIEW 1: COMMERCIAL & CLIENT WORKS
                   ======================================================== */}
                {sectionTab === 'commercial' && (
                    <>
                        {/* Commercial Filter Tabs */}
                        <div className="filterTabs">
                            <button 
                                className={`filterBtn ${activeCommFilter === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveCommFilter('all')}
                            >
                                Some Of My Works ({commercialItems.length})
                            </button>
                            <button 
                                className={`filterBtn ${activeCommFilter === 'web' ? 'active' : ''}`}
                                onClick={() => setActiveCommFilter('web')}
                            >
                                Web Applications ({commercialItems.filter(p => p.category === 'web').length})
                            </button>
                            <button 
                                className={`filterBtn ${activeCommFilter === 'design' ? 'active' : ''}`}
                                onClick={() => setActiveCommFilter('design')}
                            >
                                Graphic Design ({commercialItems.filter(p => p.category === 'design').length})
                            </button>
                        </div>

                        {/* Projects Grid */}
                        <div className="projectsGrid">
                            {filteredCommercial.map((project) => (
                                <div 
                                    key={project.id} 
                                    className={`projectCard glass-card ${project.imageType === 'graphic' ? 'cardGraphic' : 'cardWeb'}`}
                                >
                                    {/* Browser Mockup Header */}
                                    <div className="cardHeaderBar">
                                        <div className="cardHeaderLeft">
                                            <div className="windowDots">
                                                <span className="dot dotRed"></span>
                                                <span className="dot dotYellow"></span>
                                                <span className="dot dotGreen"></span>
                                            </div>
                                            {project.isLiveFounder && (
                                                <span className="liveProductionPill">
                                                    <span className="livePulseDot"></span>
                                                    <span>{project.statusBadge || "Live Production"}</span>
                                                </span>
                                            )}
                                        </div>
                                        <span 
                                            className="projectCategoryPill"
                                            style={{ 
                                                color: project.accentColor,
                                                borderColor: `${project.accentColor}40`,
                                                background: `${project.accentColor}15`
                                            }}
                                        >
                                            {project.categoryLabel}
                                        </span>
                                    </div>

                                    {/* Preview Window */}
                                    <div 
                                        className={`previewContainer ${project.imageType === 'graphic' ? 'previewGraphic' : 'previewWeb'}`}
                                        onClick={() => setSelectedProject(project)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <img 
                                            src={project.image} 
                                            alt={project.title} 
                                            className={`projectImage ${project.imageType === 'graphic' ? 'imageGraphic' : 'imageWeb'}`}
                                            loading="lazy"
                                        />
                                        <div className="previewOverlay">
                                            <button 
                                                type="button"
                                                className="previewBtn"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedProject(project);
                                                }}
                                            >
                                                <EyeIcon size={16} />
                                                <span>View Case Study</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Card Details */}
                                    <div className="cardBody">
                                        <div className="projectHeaderMeta">
                                            <span className="projectSubtitleTag">{project.subtitle}</span>
                                        </div>
                                        <h3 
                                            className="projectTitle"
                                            onClick={() => setSelectedProject(project)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            {project.title}
                                        </h3>
                                        <p className="projectDesc">{project.summary}</p>
                                        
                                        <div className="projectTags">
                                            {project.tags.map((tag, idx) => (
                                                <span key={idx} className="projectTag">{tag}</span>
                                            ))}
                                        </div>

                                        <div className="cardFooter">
                                            <div className="cardFooterActions">
                                                <button 
                                                    type="button"
                                                    className="projectActionLink modalTrigger"
                                                    onClick={() => setSelectedProject(project)}
                                                >
                                                    <span>Case Details</span>
                                                    <ArrowUpRightIcon size={14} />
                                                </button>

                                                {project.liveUrl && (
                                                    <a 
                                                        href={project.liveUrl}
                                                        target="_blank" 
                                                        rel="noreferrer" 
                                                        className="projectLiveLink"
                                                        title="Launch live platform"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <ExternalLinkIcon size={13} />
                                                        <span>Live Demo</span>
                                                    </a>
                                                )}

                                                {project.githubUrl && (
                                                    <a 
                                                        href={project.githubUrl}
                                                        target="_blank" 
                                                        rel="noreferrer" 
                                                        className="projectGithubLink"
                                                        title="View GitHub repository"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <GitHubIcon size={13} />
                                                        <span>Code</span>
                                                    </a>
                                                )}
                                            </div>

                                            <a 
                                                href={`https://wa.me/+2349159767637?text=${encodeURIComponent(project.inquiryText)}`}
                                                target="_blank" 
                                                rel="noreferrer" 
                                                className="projectChatLink"
                                                title="Inquire about this project"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <WhatsAppIcon size={15} />
                                                <span>Inquire</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {/* ========================================================
                    VIEW 2: HACKATHONS & INNOVATION CHALLENGES
                   ======================================================== */}
                {sectionTab === 'hackathons' && (
                    <div className="hackathonsSectionWrapper">
                        {/* Hackathon Achievement Stats Banner */}
                        <div className="hackathonStatsBanner">
                            <div className="hackStatBox">
                                <div className="hackStatIcon goldGlow">
                                    <TrophyIcon size={22} />
                                </div>
                                <div className="hackStatContent">
                                    <span className="hackStatNum">4x Top Finalist</span>
                                    <span className="hackStatLabel">Top 4 (PESSA), Top 6 (Monad), Top 7 (PIDEC), QF (OPay)</span>
                                </div>
                            </div>
                            <div className="hackStatDivider"></div>
                            <div className="hackStatBox">
                                <div className="hackStatIcon cyanGlow">
                                    <RocketIcon size={22} />
                                </div>
                                <div className="hackStatContent">
                                    <span className="hackStatNum">Rapid Sprints</span>
                                    <span className="hackStatLabel">24h – 48h zero-to-one prototyping under intense pressure</span>
                                </div>
                            </div>
                            <div className="hackStatDivider"></div>
                            <div className="hackStatBox">
                                <div className="hackStatIcon emeraldGlow">
                                    <SparklesIcon size={22} />
                                </div>
                                <div className="hackStatContent">
                                    <span className="hackStatNum">Cross-Disciplinary</span>
                                    <span className="hackStatLabel">Generative AI, Web3, FinTech & Applied Physics Bio-Filters</span>
                                </div>
                            </div>
                        </div>

                        {/* Hackathon Filter Tabs */}
                        <div className="filterTabs">
                            <button 
                                className={`filterBtn ${activeHackFilter === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveHackFilter('all')}
                            >
                                All Challenges ({hackathonItems.length})
                            </button>
                            <button 
                                className={`filterBtn ${activeHackFilter === 'finalist' ? 'active' : ''}`}
                                onClick={() => setActiveHackFilter('finalist')}
                            >
                                Finalists & Standings ({hackathonItems.filter(h => h.category === 'finalist').length})
                            </button>
                            {hackathonItems.filter(h => h.category === 'upcoming').length > 0 && (
                                <button 
                                    className={`filterBtn ${activeHackFilter === 'upcoming' ? 'active' : ''}`}
                                    onClick={() => setActiveHackFilter('upcoming')}
                                >
                                    Upcoming & Pipeline ({hackathonItems.filter(h => h.category === 'upcoming').length})
                                </button>
                            )}
                        </div>

                        {/* Hackathon Cards Grid */}
                        <div className="projectsGrid">
                            {filteredHackathons.map((hack) => (
                                <div 
                                    key={hack.id} 
                                    className="projectCard hackathonCard glass-card"
                                >
                                    {/* Card Header Bar */}
                                    <div className="cardHeaderBar">
                                        <div className="hackathonOrgTag">
                                            <span className="hackathonName">{hack.name}</span>
                                        </div>
                                        <span className={`hackStandingBadge ${hack.badgeStyle}`}>
                                            <TrophyIcon size={13} />
                                            <span>{hack.standingBadge}</span>
                                        </span>
                                    </div>

                                    {/* Preview Container: Screenshot or Tech Visualizer */}
                                    <div 
                                        className="previewContainer previewHackathon"
                                        onClick={() => setSelectedProject(hack)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {hack.hasImage ? (
                                            <img 
                                                src={hack.image} 
                                                alt={hack.projectTitle} 
                                                className={`projectImage ${hack.imageType === 'graphic' ? 'imageGraphic' : hack.imageType === 'mobile' ? 'imageMobile' : 'imageWeb'}`}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div 
                                                className="hackathonVisualizer"
                                                style={{ background: hack.themeGradient }}
                                            >
                                                <div className="visualizerPattern"></div>
                                                <div className="visualizerEmblem">
                                                    <span className="visualizerInitial">{hack.iconLetter}</span>
                                                </div>
                                                <span className="visualizerOrgBadge">{hack.organizer}</span>
                                            </div>
                                        )}
                                        <div className="previewOverlay">
                                            <button 
                                                type="button"
                                                className="previewBtn"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedProject(hack);
                                                }}
                                            >
                                                <EyeIcon size={16} />
                                                <span>Inspect Solution</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Card Body */}
                                    <div className="cardBody">
                                        <div className="projectHeaderMeta">
                                            <span className="hackathonProjectTag">{hack.tagline}</span>
                                        </div>
                                        <h3 
                                            className="projectTitle"
                                            onClick={() => setSelectedProject(hack)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            {hack.projectTitle}
                                        </h3>
                                        <p className="projectDesc">{hack.summary}</p>
                                        
                                        <div className="projectTags">
                                            {(hack.stack || hack.tags).map((tag, idx) => (
                                                <span key={idx} className="projectTag">{tag}</span>
                                            ))}
                                        </div>

                                        <div className="cardFooter">
                                            <div className="cardFooterActions">
                                                <button 
                                                    type="button"
                                                    className="projectActionLink modalTrigger"
                                                    onClick={() => setSelectedProject(hack)}
                                                >
                                                    <span>Solution Breakdown</span>
                                                    <ArrowUpRightIcon size={14} />
                                                </button>

                                                {hack.githubUrl && (
                                                    <a 
                                                        href={hack.githubUrl}
                                                        target="_blank" 
                                                        rel="noreferrer" 
                                                        className="projectGithubLink"
                                                        title="View repository on GitHub"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <GitHubIcon size={13} />
                                                        <span>Code</span>
                                                    </a>
                                                )}
                                            </div>

                                            <a 
                                                href={`https://wa.me/+2349159767637?text=${encodeURIComponent(hack.inquiryText)}`}
                                                target="_blank" 
                                                rel="noreferrer" 
                                                className="projectChatLink"
                                                title="Discuss this hackathon project"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <WhatsAppIcon size={15} />
                                                <span>Discuss</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Bottom Callout */}
                <div className="worksCallout">
                    <div>
                        <p className="calloutText">Have an innovation sprint, hackathon team, or custom product in mind?</p>
                        <p className="calloutSub">Whether zero-to-one prototyping or enterprise-grade scaling, let's build something extraordinary.</p>
                    </div>
                    <a 
                        href="https://wa.me/+2349159767637?text=Hi%20Poet%20Sony,%20I'd%20love%20to%20connect%20with%20you%20about%20a%20project/hackathon!" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="btn-primary"
                    >
                        <WhatsAppIcon size={18} />
                        <span>Connect on WhatsApp</span>
                    </a>
                </div>
            </div>

            {/* Case Study / Solution Lightbox Modal (Works for both Commercial and Hackathons) */}
            {selectedProject && (
                <div 
                    className="projectModalOverlay"
                    onClick={() => setSelectedProject(null)}
                >
                    <div 
                        className="projectModalCard"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="modalHeader">
                            <div className="modalHeaderLeft">
                                {selectedProject.standingBadge ? (
                                    <span className={`hackStandingBadge ${selectedProject.badgeStyle}`}>
                                        <TrophyIcon size={13} />
                                        <span>{selectedProject.standingBadge}</span>
                                    </span>
                                ) : (
                                    <span 
                                        className="projectCategoryPill"
                                        style={{ 
                                            color: selectedProject.accentColor,
                                            borderColor: `${selectedProject.accentColor}40`,
                                            background: `${selectedProject.accentColor}15`
                                        }}
                                    >
                                        {selectedProject.categoryLabel}
                                    </span>
                                )}
                                {selectedProject.isLiveFounder && (
                                    <span className="liveProductionPill modalLivePill">
                                        <span className="livePulseDot"></span>
                                        <span>{selectedProject.statusBadge || "Live Production"}</span>
                                    </span>
                                )}
                                <span className="modalSubtitle">{selectedProject.name || selectedProject.subtitle}</span>
                            </div>
                            <button 
                                className="modalCloseBtn"
                                onClick={() => setSelectedProject(null)}
                                aria-label="Close modal"
                            >
                                <CloseIcon size={20} />
                            </button>
                        </div>

                        {/* Modal Hero Frame */}
                        <div className="modalImageContainer">
                            {selectedProject.hasImage || selectedProject.image ? (
                                <img 
                                    src={selectedProject.image} 
                                    alt={selectedProject.title || selectedProject.projectTitle} 
                                    className={`modalImage ${selectedProject.imageType === 'graphic' ? 'modalImgGraphic' : selectedProject.imageType === 'mobile' ? 'modalImgMobile' : 'modalImgWeb'}`}
                                />
                            ) : (
                                <div 
                                    className="modalVisualizer"
                                    style={{ background: selectedProject.themeGradient }}
                                >
                                    <div className="visualizerPattern"></div>
                                    <div className="modalVisualizerEmblem">
                                        <span>{selectedProject.iconLetter}</span>
                                    </div>
                                    <span className="modalVisualizerOrg">{selectedProject.organizer}</span>
                                </div>
                            )}
                        </div>

                        {/* Modal Content */}
                        <div className="modalBody">
                            <h2 className="modalTitle">{selectedProject.title || selectedProject.projectTitle}</h2>
                            <p className="modalDescription">{selectedProject.description}</p>

                            {/* Problem & Solution for Hackathons */}
                            {selectedProject.problem && (
                                <div className="modalProblemSolution">
                                    <div className="problemBox">
                                        <span className="boxLabel redText">The Problem</span>
                                        <p className="boxText">{selectedProject.problem}</p>
                                    </div>
                                    <div className="solutionBox">
                                        <span className="boxLabel greenText">The Solution</span>
                                        <p className="boxText">{selectedProject.solution}</p>
                                    </div>
                                </div>
                            )}

                            {/* Key Highlights / Deliverables */}
                            {(selectedProject.deliverables || selectedProject.highlights) && (
                                <div className="modalHighlightsSection">
                                    <h4 className="modalSectionHeading">
                                        {selectedProject.deliverables ? "Key Deliverables & Features" : "Hackathon Highlights & Technical Achievements"}
                                    </h4>
                                    <ul className="modalHighlightsList">
                                        {(selectedProject.deliverables || selectedProject.highlights).map((item, idx) => (
                                            <li key={idx} className="modalHighlightItem">
                                                <div className="highlightCheck">
                                                    <CheckIcon size={14} />
                                                </div>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Tags */}
                            <div className="modalTagsSection">
                                <h4 className="modalSectionHeading">Technologies & Disciplines</h4>
                                <div className="projectTags">
                                    {(selectedProject.tags || selectedProject.stack).map((tag, idx) => (
                                        <span key={idx} className="projectTag">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Modal Actions */}
                            <div className="modalActionRow">
                                {selectedProject.liveUrl && (
                                    <a 
                                        href={selectedProject.liveUrl}
                                        target="_blank" 
                                        rel="noreferrer" 
                                        className="modalLiveBtn"
                                    >
                                        <ExternalLinkIcon size={18} />
                                        <span>Launch Live Platform ↗</span>
                                    </a>
                                )}
                                {selectedProject.githubUrl && (
                                    <a 
                                        href={selectedProject.githubUrl}
                                        target="_blank" 
                                        rel="noreferrer" 
                                        className="modalGithubBtn"
                                    >
                                        <GitHubIcon size={18} />
                                        <span>View GitHub Repository</span>
                                    </a>
                                )}
                                <a 
                                    href={`https://wa.me/+2349159767637?text=${encodeURIComponent(selectedProject.inquiryText)}`}
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="modalPrimaryBtn"
                                >
                                    <WhatsAppIcon size={18} />
                                    <span>Discuss on WhatsApp</span>
                                </a>
                                <button 
                                    type="button" 
                                    className="modalSecondaryBtn"
                                    onClick={() => setSelectedProject(null)}
                                >
                                    <span>Back to Works</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Works;