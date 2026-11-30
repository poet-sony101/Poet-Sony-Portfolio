import React, { useState, useEffect } from 'react';
import './blog.css';
import { 
    ArrowLeftIcon, 
    BookOpenIcon, 
    ClockIcon, 
    CloseIcon, 
    ArrowUpRightIcon, 
    WhatsAppIcon 
} from '../common/Icons';

const blogPosts = [
    {
        id: 'reverse-engineering-the-ats-resume-matcher',
        category: 'software',
        categoryLabel: 'Developer Tools & SaaS',
        title: 'Reverse-Engineering the ATS: Why Privacy-First Resume Matching Beats Cloud Scrapers',
        date: 'November 22, 2026',
        readTime: '6 min read',
        thumb: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Most commercial resume scanners require sending your most sensitive career data to unknown cloud vector databases. How we engineered Resume Matcher Pro to run 100% locally with multi-format PDF/DOCX layout parsing, synonym-aware semantic scoring, and Google’s XYZ formula rewriter.',
        content: `Every time a software engineer or student uploads their curriculum vitae to a modern AI resume scanner, they hand over their most intimate professional footprint: phone numbers, residential addresses, employment dates, internal team titles, and patent filings.

Most of these tools are thin wrappers around cloud vector databases that store your data indefinitely on third-party servers. When building Resume Matcher Pro, our foundational mandate was zero-compromise client-side execution.

### The Hidden Mechanics of Modern ATS Parsing
Applicant Tracking Systems (Workday, Greenhouse, Lever, Taleo) do not view resumes the way human recruiters do. They execute deterministic document normalization pipelines:
1. **Layout Flattening**: Multi-column CSS tables and decorative sidebars scramble reading sequences. A two-column layout often merges job titles from column A into company descriptions from column B.
2. **Tokenization & Stop-word Stripping**: Text is tokenized into n-grams, discarding conversational filler while extracting hard technical skills and metric qualifiers.
3. **Weight Density Scoring**: Rather than naive keyword counting, modern ATS algorithms score semantic density against the target Job Description (JD).

### Engineering 100% Local Multi-Format Parsing
To eliminate cloud dependencies, we coupled Node.js stream parsers with a reactive desktop interface:
- **PDF Layout Extraction**: We utilize structured stream chunking through \`pdf-parse\` to reconstruct text coordinate lines and detect multi-column table failures before the candidate submits.
- **Semantic DOCX Ingestion**: We parse Word documents using \`mammoth\` to preserve paragraph boundaries, headers, and bulleted hierarchies without stylistic distortion.

### Synonym-Aware Canonical Mapping
Traditional regex scanners fail when a resume lists \`Postgres\` while the job post requires \`PostgreSQL\`, or \`k8s\` instead of \`Kubernetes\`. Instead of spinning up heavy multi-gigabyte vector models, we engineered an in-memory canonical synonym registry:

\`\`\`typescript
const canonicalSkillMap: Record<string, string> = {
    'k8s': 'Kubernetes',
    'kube': 'Kubernetes',
    'postgres': 'PostgreSQL',
    'psql': 'PostgreSQL',
    'ts': 'TypeScript',
    'reactjs': 'React',
    'nextjs': 'Next.js',
    'aws': 'Amazon Web Services',
    'gcp': 'Google Cloud Platform'
};

export function resolveCanonicalSkill(rawToken: string): string {
    const normalized = rawToken.toLowerCase().trim();
    return canonicalSkillMap[normalized] || rawToken;
}
\`\`\`

### The Google XYZ Bullet Enhancer
The greatest vulnerability on most candidate resumes is passive description (*"Responsible for maintaining backend APIs"*). 

Resume Matcher Pro audits each bullet point against Google's legendary **XYZ Formula**:
> *"Accomplished [X] as measured by [Y] by doing [Z]."*

Our parser flags missing quantitative anchors (percentages, latency reductions, revenue impacts) and provides real-time restructuring prompts. When privacy, deep parsing, and mathematical rigor unite, candidates stop guessing and start getting interview callbacks.`
    },
    {
        id: 'computer-village-sourcing-engine',
        category: 'software',
        categoryLabel: 'Systems & Architecture',
        title: 'The Computer Village Sourcing Engine: Real-Time Pricing in an Informal Market',
        date: 'November 2, 2026',
        readTime: '5 min read',
        thumb: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Ikeja’s Computer Village is Africa’s largest technology hub, but its pricing engine is hyper-volatile and completely informal. How Available Tech bridges informal street currency fluctuations into an Apple-inspired Next.js catalog with automated WhatsApp procurement routing.',
        content: `If you step onto Otigba Street in Computer Village, Ikeja, you are standing at the beating heart of West Africa's technology retail market. Over $2 billion in computer hardware, smartphones, and micro-electronics cycles through this dense square kilometer every year.

Yet, despite this sheer commercial volume, the entire market runs on an informal, hyper-dynamic pricing matrix driven by parallel exchange rate swings, customs clearance delays, and daily supply shifts.

### Why Off-The-Shelf E-Commerce Fails in Computer Village
Standard platforms like Shopify or WooCommerce assume static inventory counts, fixed wholesale costs, and automated gateway checkout. In Computer Village, this model collapses within four hours:
1. **Hyper-Volatile Replacement Cost**: A MacBook Pro M3 Max priced at ₦3,800,000 in the morning can spike to ₦4,100,000 by 2:00 PM if parallel foreign exchange rates surge.
2. **Grade Distinction Nuance**: In pre-owned devices, a pristine UK-used machine (100% battery health, zero cycle count, spotless chassis) commands a completely different value than standard Grade B units. Static dropdowns cannot capture this nuance.
3. **Trust & Inspection Culture**: Nigerian tech buyers do not blindly enter debit card credentials into a cart for a high-value laptop; they demand physical inspection, serial number verification, and escrow confidence.

### The Architecture Behind Available Tech
When founding and engineering Available Tech (\`available-tech.vercel.app\`), I designed the platform to mirror physical retail realities while delivering an Apple-inspired, low-latency web experience.

\`\`\`typescript
// Structured WhatsApp Procurement Manifest
export function generateDeviceInquiryPayload(device: DeviceSpec, marketRate: number) {
    const timestamp = new Date().toLocaleDateString('en-NG');
    return [
        '*AVAILABLE TECH — HARDWARE PROCUREMENT MANIFEST*',
        '📅 Date: ' + timestamp,
        '💻 Model: ' + device.brand + ' ' + device.name,
        '⚙️ Specs: ' + device.processor + ' | ' + device.ram + ' | ' + device.storage,
        '✨ Condition: ' + device.condition + ' (' + device.batteryHealth + '% Battery Health)',
        '🏷️ Indicative Floor Price: ₦' + marketRate.toLocaleString(),
        '🔍 Serial Verification Requested: Yes',
        '📍 Showroom: Computer Village Ikeja / Nationwide Insured Dispatch'
    ].join('\n');
}
\`\`\`

### Decoupling Price Discovery from Final Procurement
Instead of forcing payment upfront, Available Tech operates as a real-time discovery and procurement engine:
- **Reactive Catalog Alignment**: The Next.js 16 storefront updates product catalogs and verified availability states with sub-second response times.
- **Zero-Config Persistence**: State is preserved across client sessions using lightweight cloud storage persistence, ensuring zero latency on mobile browsers.
- **Automated WhatsApp Routing**: Selecting a device generates a structured, cryptographic specification payload sent directly to our retail dispatch floor on WhatsApp.

By bridging digital elegance with street-level market realities, we turn the chaos of informal procurement into predictable commercial velocity.`
    },
    {
        id: 'building-for-the-street-offline-first',
        category: 'software',
        categoryLabel: 'Software & Architecture',
        title: 'Building for the Street: Why African Web Apps Must Be Offline-First',
        date: 'October 14, 2026',
        readTime: '6 min read',
        thumb: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Silicon Valley designs for continuous 5G gigabit fiber. In Lagos, building for real users means designing for intermittent 3G, battery exhaustion, and abrupt data drops. How we architected SabiTrade with aggressive Service Worker caching and WhatsApp telemetry.',
        content: `Most web software today is designed inside air-conditioned Silicon Valley offices on continuous, high-speed gigabit Wi-Fi. Engineers build monolithic single-page applications that download 15 megabytes of JavaScript before rendering a single button.

Then that application meets the real world in Lagos, Nairobi, or Accra: intermittent 3G cell towers, sudden data subscription expirations, crowded cellular bandwidth, and aggressive battery saver throttles.

### The Reality of the African Mobile Web
When building SabiTrade (\`sabi-trade.vercel.app\`), our mission was educating young vocational apprentices—phone repair technicians, electricians, solar installers, and fashion designers. 

These users do not sit in corporate offices with fiber broadband; they work in bustling roadside workshops, under corrugated aluminum roofs where cell reception drops in an instant. If an educational lesson or diagnostic reference requires an active 5-second network request to turn the page, the platform is dead on arrival.

### The 3 Pillars of Street-Resilient Architecture

#### 1. Cache-First Service Worker Routing
A user should only download the application shell and core trade curriculum once. Subsequent visits must render in zero milliseconds—even in Airplane Mode.

\`\`\`javascript
// Service Worker Cache-First Protocol
self.addEventListener('fetch', (event) => {
    const { request } = event;
    
    // Static assets & curriculum modules: Cache First, Network Fallback
    if (request.url.includes('/curriculum/') || request.destination === 'script') {
        event.respondWith(
            caches.match(request).then((cachedResponse) => {
                if (cachedResponse) return cachedResponse;
                return fetch(request).then((networkResponse) => {
                    const clonedResponse = networkResponse.clone();
                    caches.open('sabitrade-v1').then((cache) => cache.put(request, clonedResponse));
                    return networkResponse;
                });
            })
        );
    }
});
\`\`\`

#### 2. Dual-Lingual English & Pidgin Audio-Visual Delivery
Text alone is insufficient. Many of the most brilliant craftsmen in West Africa think and execute fluidly in Nigerian Pidgin English. SabiTrade encodes bite-sized audio and visual cues that run directly from indexed browser storage without pinging external media CDN servers.

#### 3. WhatsApp as an Asynchronous Telemetry Layer
Building complex real-time WebSocket chat and custom client notification portals consumes excessive background data and phone RAM. 

Instead, SabiTrade leverages what every African phone already has: WhatsApp. When an apprentice completes an electrical troubleshooting exam, their verified credential certificate and portfolio gig profile are encoded into a lightweight payload that opens WhatsApp in one tap.

### Build for Constraints, Win Everywhere
When you design software that performs flawlessly in an Ikeja workshop under a failing 3G network, your application will feel blazing fast anywhere on Earth. Constraints are not limitations—they are the greatest architectural teachers.`
    },
    {
        id: 'multi-tenant-architecture',
        category: 'software',
        categoryLabel: 'Software & Architecture',
        title: 'Choosing a Data Isolation Strategy for Modern Multi-Tenant SaaS',
        date: 'August 9, 2026',
        readTime: '6 min read',
        thumb: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Why I architected our SaaS platforms with a shared schema and tenant_id column instead of a database per business, and what it takes to make that bulletproof with PostgreSQL Row-Level Security.',
        content: `When architecting a business SaaS product, the very first foundational crossroad you encounter is tenant isolation.

Do you spin up a distinct PostgreSQL database for each customer? Do you allocate separate schemas inside one database cluster? Or do you adopt a shared schema with tenant discriminator keys?

### The Reality of Database-per-Tenant
On paper, a separate database for every client sounds enticing for security compliance. But in reality, operational overhead snowballs rapidly:
1. **Connection Pool Exhaustion**: 100 clients each holding 5 open connections quickly saturates server memory and database limits.
2. **Migration Nightmares**: Applying schema migrations across hundreds of independent databases requires orchestration scripts, failure rollbacks, and distributed maintenance windows.
3. **Infrastructure Cost**: Scaling resources for idle clients leads to wasted compute.

### The Solution: Shared Schema + Row-Level Security (RLS)
By leveraging PostgreSQL Row-Level Security, we can enforce isolation at the kernel level rather than relying solely on application-layer \`WHERE tenant_id = ?\` queries.

\`\`\`sql
-- Enable RLS on the table
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

-- Create policy checking current authenticated tenant context
CREATE POLICY tenant_isolation_policy ON workspaces
    USING (tenant_id = current_setting('app.current_tenant_id')::uuid);
\`\`\`

### Enforcing Context in Next.js & Node.js Middleware
Before any query executes, our connection wrapper extracts the authenticated session from the JWT and issues a localized transaction setting:
\`\`\`typescript
await db.query("SET LOCAL app.current_tenant_id = $1", [session.tenantId]);
\`\`\`

Even if an engineer accidentally forgets a tenant filter in an ORM query, PostgreSQL will strictly refuse to return records belonging to another workspace. This yields the operational speed of single-schema hosting with the security guarantees of enterprise isolation.`
    },
    {
        id: 'applied-physics-bug-hunting',
        category: 'physics',
        categoryLabel: 'Applied Physics',
        title: 'Deconstructing Complex Chaos: What Applied Physics Taught Me About Bug Hunting',
        date: 'July 18, 2026',
        readTime: '5 min read',
        thumb: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80',
        excerpt: 'From Maxwell’s electromagnetic equations to asynchronous race conditions. How treating software applications as thermodynamic systems reveals bottlenecks that traditional debugging misses.',
        content: `In the Physics lecture halls at the University of Lagos (UNILAG), you learn quickly that nature does not care about your assumptions.

If an experimental harmonic oscillator diverges from its mathematical model, you do not blame the universe; you re-examine the boundary conditions, energy dissipation, and latent friction.

### Software is a Living Thermodynamic System
When an asynchronous system deadlocks or latency spikes under high concurrency, many developers resort to arbitrary trial-and-error adjustments. 

Viewing the application through first principles changes everything:
- **State Flow as Fluid Dynamics**: Request backpressure in Node.js event loops follows Navier-Stokes fluid mechanics. When input rate exceeds discharge capacity, turbulent stagnation is inevitable.
- **State Immutability as Conservation Laws**: In thermodynamics, energy cannot appear from void. In React applications, unexplained UI bugs occur when state is mutated outside the deterministic cycle, creating "ghost entropy."

### The 3-Step First-Principles Debugging Protocol
1. **Define the Exact Boundary State**: Strip away logs until you isolate the smallest input delta that triggers the discrepancy.
2. **Trace the Energy Transfer**: Follow the data payload through every hop—browser event, network socket, reverse proxy, server worker, database disk write.
3. **Eliminate Non-Deterministic Variables**: Fix time, seed random generators, and test under deterministic constraints.

When you master the discipline of physical science, no codebase is ever intimidating—because every bug obeys deterministic laws.`
    },
    {
        id: 'echoes-in-silicon',
        category: 'poetry',
        categoryLabel: 'Poetry & Spoken Word',
        title: 'Echoes in Silicon: Verses on Creation, Lagos Nights & The Human Pulse',
        date: 'June 24, 2026',
        readTime: '3 min read',
        thumb: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=900&q=80',
        excerpt: 'A spoken word piece performed under the vibrant night sky of Lagos, capturing the raw tension between deterministic computer algorithms, late-night inspiration, and the African soul.',
        isPoem: true,
        content: `They asked me how a poet writes code,
and how a physicist bleeds ink onto a page.
I told them the terminal is just another stage,
where logic dances on the wire
and dreams refuse to be caged.

*The midnight hum of Lagos hums low,*
*neon reflections on a matte black screen.*
*Between the brackets and semicolons,*
*lies the fragile rhythm of what might have been.*

We build kingdoms out of zero and one,
we calculate orbits before the rising of the sun.
Yet when the logic resolves and the servers sigh,
it is the pulse of the human heart
that answers the question: *Why?*

Do not tell me poetry has no syntax,
or that engineering has no soul.
For in the silence of the compile,
both strive to make the broken whole.`
    },
    {
        id: 'motherboard-diagnostics-2am',
        category: 'software',
        categoryLabel: 'Systems & Hardware',
        title: 'Motherboard Diagnostics at 2 AM: What Soldering Iron Burns Teach You About Code',
        date: 'May 12, 2026',
        readTime: '4 min read',
        thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Before container clusters and high-level frameworks, there was circuit board continuity testing with a multimeter. Why physical hardware fundamentals make you a fearless software engineer.',
        content: `Modern software development is insulated by layers of comfortable abstraction: Docker containers, cloud lambdas, garbage-collected virtual machines, and reactive component frameworks.

Abstractions are fantastic until they leak. And when they leak, the developer who only knows high-level syntax panics.

### The Multimeter Mentality
During my apprenticeship at Suf-Del Communications, diagnosing dead motherboards was an exercise in pure patience. A tiny surface-mount capacitor with a short circuit can bring an entire enterprise server to a standstill.

You don't guess. You take a digital multimeter, check voltage rails, follow the schematic trace from the power IC through the inductor chokes, and measure micro-ohms of resistance.

### How Hardware Grounding Transforms Software Engineering
1. **You Understand What Memory Actually Is**: You stop imagining variables as ethereal concepts and recognize them as electrical states in silicon gates. You write cache-friendly loops because you respect L1/L2 hardware memory architecture.
2. **You Never Fear the Operating System**: System calls, file descriptors, network buffers, and interrupt requests are no longer black boxes.
3. **Resilience Under Pressure**: After you have successfully replaced an SMD chip with a micro-soldering iron under a microscope, resolving a production deployment failure feels like a calm walk in the park.`
    },
    {
        id: 'the-human-interface',
        category: 'speaking',
        categoryLabel: 'Public Speaking & Ideas',
        title: 'The Human Interface: How to Explain Deep Technical Architecture to Non-Engineers',
        date: 'April 5, 2026',
        readTime: '5 min read',
        thumb: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80',
        excerpt: 'The biggest failure in modern technology isn’t algorithmic complexity—it’s communication. How vocal cadence, storytelling metaphors, and emotional intelligence turn skeptical stakeholders into believers.',
        content: `The most brilliantly engineered distributed system is worthless if the CEO, the client, or the venture investor cannot understand what problem it solves.

Too many brilliant technical minds believe that using dense engineering jargon proves competence. In truth, it proves the opposite: a lack of empathetic abstraction.

### 1. Metaphor is Your Most Powerful Compelling Weapon
Never explain an API gateway by reciting HTTP status codes and token bucket rate limits. 
Explain it as an airport security checkpoint:
- The API Gateway is the TSA officer verifying passports.
- The Load Balancer is the gate agent directing passengers to the open boarding bridge.
- The Database is the central baggage conveyor system.

Instantly, every non-technical stakeholder in the boardroom nods in unison.

### 2. Pacing, Vocal Cadence, and Space
In public speaking and poetry as Poet Sony, the power of a line lives in the pause right before it. 

When presenting an architectural decision to executive leadership:
- Do not rush to fill silence.
- State the business vulnerability. *Pause.*
- Introduce your technical antidote with conviction.
- Quantify the commercial impact: revenue saved, latency eradicated, customer trust preserved.

When you treat technical presentation as an art of oratory, you cease being just a coder—you become a leader.`
    },
    {
        id: 'the-circuit-and-the-solitude',
        category: 'poetry',
        categoryLabel: 'Poetry & Spoken Word',
        title: 'The Circuit and the Solitude',
        date: 'February 28, 2026',
        readTime: '2 min read',
        thumb: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Lines penned in the stillness between compile cycles. When the terminal goes silent, the fans spin down, and the only reality left is the rhythm of your own thoughts.',
        isPoem: true,
        content: `In the quiet between compile cycles,
when the fan spins down its whir,
the room settles into a sacred stillness,
and the edges of the world blur.

*A single cursor blinks upon the void,*
*a metronome keeping pace with thought.*
*In the architecture of the mind,*
*what cannot be bought must be wrought.*

Through copper lines and silicon gates,
the current finds its predetermined road.
Yet in the solitude of creation,
it is the human spirit that bears the load.

We write not merely to make machines execute,
we write so the future remembers
we were here, we dared, and we spoke.`
    }
];

const parseInlineMarkdown = (text) => {
    if (!text) return null;
    const inlineRegex = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
    let lastIndex = 0;
    const elements = [];
    let match;
    let key = 0;

    while ((match = inlineRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            elements.push(text.substring(lastIndex, match.index));
        }
        if (match[0].startsWith('**')) {
            elements.push(<strong key={`b-${key++}`}>{match[2]}</strong>);
        } else if (match[0].startsWith('*')) {
            elements.push(<em key={`i-${key++}`}>{match[3]}</em>);
        } else if (match[0].startsWith('`')) {
            elements.push(<code key={`c-${key++}`} className="blogInlineCode">{match[4]}</code>);
        }
        lastIndex = inlineRegex.lastIndex;
    }
    if (lastIndex < text.length) {
        elements.push(text.substring(lastIndex));
    }
    return elements;
};

const parseArticleBlocks = (content) => {
    if (!content) return [];
    const lines = content.split('\n');
    const blocks = [];
    let currentBlock = null;

    let inCode = false;
    let codeLang = '';
    let codeLines = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        if (inCode) {
            if (trimmed.startsWith('```')) {
                blocks.push({
                    type: 'code',
                    lang: codeLang,
                    code: codeLines.join('\n')
                });
                inCode = false;
                codeLang = '';
                codeLines = [];
            } else {
                codeLines.push(line);
            }
            continue;
        }

        if (trimmed.startsWith('```')) {
            if (currentBlock) {
                blocks.push(currentBlock);
                currentBlock = null;
            }
            inCode = true;
            codeLang = trimmed.replace('```', '').trim() || 'code';
            codeLines = [];
            continue;
        }

        if (trimmed.startsWith('### ')) {
            if (currentBlock) {
                blocks.push(currentBlock);
                currentBlock = null;
            }
            blocks.push({
                type: 'heading',
                text: trimmed.replace('### ', '').trim()
            });
            continue;
        }

        const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
            if (currentBlock && currentBlock.type !== 'numbered-list') {
                blocks.push(currentBlock);
                currentBlock = null;
            }
            if (!currentBlock) {
                currentBlock = { type: 'numbered-list', items: [] };
            }
            currentBlock.items.push(numberedMatch[2]);
            continue;
        }

        const bulletMatch = trimmed.match(/^[-*]\s+(.*)$/);
        if (bulletMatch) {
            if (currentBlock && currentBlock.type !== 'bullet-list') {
                blocks.push(currentBlock);
                currentBlock = null;
            }
            if (!currentBlock) {
                currentBlock = { type: 'bullet-list', items: [] };
            }
            currentBlock.items.push(bulletMatch[1]);
            continue;
        }

        if (trimmed === '') {
            if (currentBlock) {
                blocks.push(currentBlock);
                currentBlock = null;
            }
            continue;
        }

        // Regular paragraph text
        if (currentBlock && currentBlock.type === 'paragraph') {
            currentBlock.text += ' ' + trimmed;
        } else {
            if (currentBlock) {
                blocks.push(currentBlock);
            }
            currentBlock = { type: 'paragraph', text: trimmed };
        }
    }

    if (currentBlock) {
        blocks.push(currentBlock);
    }

    return blocks;
};

const Blog = ({ onBack }) => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [activeModalPost, setActiveModalPost] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setActiveModalPost(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const filteredPosts = selectedCategory === 'all' 
        ? blogPosts 
        : blogPosts.filter(p => p.category === selectedCategory);

    const getCategoryBadgeClass = (category) => {
        switch(category) {
            case 'software': return 'categorySoftware';
            case 'physics': return 'categoryPhysics';
            case 'poetry': return 'categoryPoetry';
            case 'speaking': return 'categorySpeaking';
            default: return 'categorySoftware';
        }
    };

    return (
        <main className="blogPageWrapper">
            <div className="blogContainer">
                {/* Back Navigation */}
                <div className="blogBackNav">
                    <button 
                        onClick={onBack} 
                        className="blogBackBtn"
                        aria-label="Back to home"
                    >
                        <ArrowLeftIcon size={16} />
                        <span>Back to Home</span>
                    </button>
                </div>

                {/* Blog Header */}
                <header className="blogHeader">
                    <span className="blogEyebrow">
                        <BookOpenIcon size={16} />
                        LITERARY & TECHNICAL ESSAYS
                    </span>
                    <h1 className="blogTitle">Thoughts, Verses & Code.</h1>
                    <p className="blogSubtitle">
                        Reflections on full-stack architecture, physical systems, poetic rhythm, and building software that moves people.
                    </p>
                </header>

                {/* Category Filters Bar */}
                <div className="blogFilterBar" role="tablist">
                    <button 
                        className={`filterPill ${selectedCategory === 'all' ? 'activeFilterPill' : ''}`}
                        onClick={() => setSelectedCategory('all')}
                    >
                        All Works ({blogPosts.length})
                    </button>
                    <button 
                        className={`filterPill ${selectedCategory === 'software' ? 'activeFilterPill' : ''}`}
                        onClick={() => setSelectedCategory('software')}
                    >
                        Software & Systems
                    </button>
                    <button 
                        className={`filterPill ${selectedCategory === 'physics' ? 'activeFilterPill' : ''}`}
                        onClick={() => setSelectedCategory('physics')}
                    >
                        Applied Physics
                    </button>
                    <button 
                        className={`filterPill ${selectedCategory === 'poetry' ? 'activeFilterPill' : ''}`}
                        onClick={() => setSelectedCategory('poetry')}
                    >
                        Poetry & Spoken Word
                    </button>
                    <button 
                        className={`filterPill ${selectedCategory === 'speaking' ? 'activeFilterPill' : ''}`}
                        onClick={() => setSelectedCategory('speaking')}
                    >
                        Public Speaking
                    </button>
                </div>

                {/* 3-Column Post Cards Grid */}
                <section className="blogGrid">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post) => (
                            <article 
                                key={post.id} 
                                className="blogCard"
                                onClick={() => setActiveModalPost(post)}
                            >
                                <div className="blogCardThumbWrapper">
                                    <img 
                                        src={post.thumb} 
                                        alt={post.title} 
                                        className="blogCardThumb" 
                                        loading="lazy" 
                                    />
                                </div>

                                <div className="blogCardContent">
                                    <div className="blogCardMetaRow">
                                        <span className={`categoryBadge ${getCategoryBadgeClass(post.category)}`}>
                                            {post.categoryLabel}
                                        </span>
                                        <span className="blogCardReadTime">
                                            <ClockIcon size={13} />
                                            {post.readTime}
                                        </span>
                                    </div>

                                    <h2 className="blogCardTitle">{post.title}</h2>
                                    <p className="blogCardExcerpt">{post.excerpt}</p>

                                    <div className="blogCardFooter">
                                        <span className="blogAuthorTag">By Poet Sony</span>
                                        <span className="blogReadPrompt">
                                            <span>{post.isPoem ? 'Read Poem' : 'Read Article'}</span>
                                            <ArrowUpRightIcon size={14} />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="blogEmptyState">
                            <p>No pieces found in this category currently.</p>
                        </div>
                    )}
                </section>
            </div>

            {/* Interactive Reading Modal */}
            {activeModalPost && (
                <div 
                    className="blogModalOverlay"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setActiveModalPost(null);
                    }}
                >
                    <div className="blogModalContainer">
                        <button 
                            className="blogModalCloseBtn" 
                            onClick={() => setActiveModalPost(null)}
                            aria-label="Close reading view"
                        >
                            <CloseIcon size={18} />
                        </button>

                        <div className="blogModalContent">
                            <header className="blogModalHeader">
                                <div className="blogModalMeta">
                                    <span className={`categoryBadge ${getCategoryBadgeClass(activeModalPost.category)}`}>
                                        {activeModalPost.categoryLabel}
                                    </span>
                                    <span className="blogCardReadTime">
                                        <ClockIcon size={14} />
                                        {activeModalPost.readTime}
                                    </span>
                                    <span className="blogCardReadTime">•</span>
                                    <span className="blogCardReadTime">{activeModalPost.date}</span>
                                </div>

                                <h1 className="blogModalTitle">{activeModalPost.title}</h1>

                                <div className="blogModalAuthorRow">
                                    <span>Authored by <strong>Poet Sony</strong> (Oluwaniyi Amao)</span>
                                </div>
                            </header>

                            <div className="blogModalBody">
                                {activeModalPost.isPoem ? (
                                    <div className="poetryContainer">
                                        {activeModalPost.content.split('\n\n').map((stanza, sIdx) => {
                                            const trimmedStanza = stanza.trim();
                                            if (!trimmedStanza) return null;
                                            return (
                                                <div key={sIdx} className="poetryStanza">
                                                    {trimmedStanza.split('\n').map((line, lIdx) => (
                                                        <p key={lIdx} className="poetryLine">
                                                            {parseInlineMarkdown(line.trim())}
                                                        </p>
                                                    ))}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    parseArticleBlocks(activeModalPost.content).map((block, bIdx) => {
                                        if (block.type === 'heading') {
                                            return (
                                                <h3 key={bIdx} className="blogSectionHeading">
                                                    {parseInlineMarkdown(block.text)}
                                                </h3>
                                            );
                                        }
                                        if (block.type === 'code') {
                                            return (
                                                <div key={bIdx} className="codeBlockWrapper">
                                                    <div className="codeHeader">
                                                        <span className="codeLangBadge">{block.lang}</span>
                                                    </div>
                                                    <pre className="technicalCodeSnippet">
                                                        <code>{block.code}</code>
                                                    </pre>
                                                </div>
                                            );
                                        }
                                        if (block.type === 'numbered-list') {
                                            return (
                                                <ol key={bIdx} className="blogNumberedList">
                                                    {block.items.map((item, iIdx) => (
                                                        <li key={iIdx}>
                                                            {parseInlineMarkdown(item)}
                                                        </li>
                                                    ))}
                                                </ol>
                                            );
                                        }
                                        if (block.type === 'bullet-list') {
                                            return (
                                                <ul key={bIdx} className="blogBulletList">
                                                    {block.items.map((item, iIdx) => (
                                                        <li key={iIdx}>
                                                            {parseInlineMarkdown(item)}
                                                        </li>
                                                    ))}
                                                </ul>
                                            );
                                        }
                                        return (
                                            <p key={bIdx} className="blogParagraph">
                                                {parseInlineMarkdown(block.text)}
                                            </p>
                                        );
                                    })
                                )}
                            </div>

                            <footer className="blogModalFooter">
                                <span className="blogModalShareLabel">Enjoyed this piece? Discuss with Poet Sony:</span>
                                <a 
                                    href={`https://wa.me/+2349159767637?text=Hi%20Poet%20Sony,%20I%20just%20read%20your%20piece%20"${encodeURIComponent(activeModalPost.title)}"%20and%20wanted%20to%20share%20my%20thoughts!`}
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="btn-primary"
                                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.86rem' }}
                                >
                                    <WhatsAppIcon size={16} />
                                    <span>Discuss on WhatsApp</span>
                                </a>
                            </footer>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Blog;
