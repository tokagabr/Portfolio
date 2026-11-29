import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ContactVisual from './ContactVisual';
import { Reveal, CountUp, Glow, ScrollProgress, CursorLight, NetworkCanvas, Typer, Tilt } from './fx';
import ecoCycleImage from './assets/images/eco-cycle.png';
import mcitLogo from './assets/images/mcit-logo.png';
import ntiLogo from './assets/images/nti-logo.png';
import banqueDuCaireLogo from './assets/images/banque-du-caire-logo.png';
import banqueMisrLogo from './assets/images/banque-misr-logo.png';
import divenoreLogo from './assets/images/divenore-logo.png';
import compurootsLogo from './assets/images/compuroots-logo.png';
import uberEatsImage from './assets/images/uber-eats-dashboard.png';
import telecomImage from './assets/images/handypro-roi-analysis.png';
import mavenFuzzyImage from './assets/images/mavenfuzzyfactory-cover.png';
import operationSwiftImage from './assets/images/Cyberstorm Attack Analysis & Response.png';

const CV_URL = 'https://drive.google.com/file/d/1e-KSFeAxbi2sR02bS763q9NyhGiBr8Lg/view?usp=sharing';
const LINKEDIN = 'https://www.linkedin.com/in/tokagabr/';
const GITHUB = 'https://github.com/tokagabr';
const EMAIL = 'mailto:tokagbr25@gmail.com';

const stats = [
  { n: 3, d: 0, pre: '', v: 'M', s: '+', l: 'delivery records analyzed in SQL' },
  { n: 1.7, d: 1, pre: '', v: 'M', s: '+', l: 'records analyzed (team hackathon)' },
  { n: 3, d: 0, pre: 'Top ', v: '', s: '', l: 'hackathon finish (team project)' },
  { n: 3.5, d: 1, pre: '', v: '', s: '/4', l: 'GPA, B.Sc. MIS · MCIT scholar' },
];
const ticker = ['SQL / MySQL', 'Power BI', 'DAX', 'Python', 'Pandas', 'Advanced Excel', 'Power Query', 'Machine Learning', 'BPMN 2.0', 'UML', 'Agile', 'Matplotlib', 'SQLAlchemy'];

const projects = [
  {
    slug: 'maven-fuzzy-factory',
    img: mavenFuzzyImage,
    tag: 'Team project · Top 3 finish',
    title: 'MavenFuzzyFactory: E-Commerce Growth Challenge',
    body: 'Our team analyzed 1.7M+ records across 6 tables and delivered a data-driven investor pitch on business growth efficiency, with a strategic roadmap.',
    chips: ['MySQL', 'Excel', 'Power BI'],
    link: 'https://github.com/tokagabr/MavenFuzzyFactoryBusinessAnalytics',
    cta: 'View full analysis on GitHub',
  },
  {
    slug: 'swift-recovery',
    img: operationSwiftImage,
    tag: 'Team project · Forensic analysis',
    title: 'Operation Swift Recovery: Cyber Attack Analysis',
    body: 'Queried a 4-table MySQL database (15,500 records) to analyze a coordinated attack across 550 IPs from 13 countries. Detected a 24.2% SQL Injection WAF bypass, built an IP threat-scoring system and delivered a CISO report with a remediation plan.',
    chips: ['Python', 'MySQL', 'SQLAlchemy', 'Pandas', 'Matplotlib', 'Jupyter'],
    link: 'https://github.com/tokagabr/operation-swift-recovery/tree/main',
    cta: 'View analysis on GitHub',
  },
  {
    slug: 'uber-eats-dashboard',
    img: uberEatsImage,
    tag: 'Power BI dashboard',
    title: 'Uber Eats Analytics Dashboard',
    body: 'Processed 3M+ delivery records in SQL to find peak hours and regional performance patterns. Built an interactive Power BI dashboard that cut reporting time by 30%, and modeled a projected 15% uplift in customer retention (a projection, not a measured result).',
    chips: ['SQL', 'Power BI'],
    link: 'https://github.com/tokagabr/UberEats-Dashboard',
    cta: 'View full analysis on GitHub',
  },
  {
    slug: 'telecom-churn',
    img: telecomImage,
    tag: 'Excel dashboard',
    title: 'Telecom Customer Churn Analysis',
    body: 'Analyzed 7,000+ customer records and found Competitor Offers to be the #1 churn driver. Built an interactive Excel dashboard (PivotTables, Power Query) that improved at-risk segment identification by 20%.',
    chips: ['Advanced Excel', 'Power Query'],
    link: 'https://github.com/tokagabr/Telecom-Analysis',
    cta: 'View full analysis on GitHub',
  },
  {
    slug: 'eco-cycle',
    img: ecoCycleImage,
    tag: 'System analysis',
    title: 'Eco Cycle: Integrated Waste Management System',
    body: 'Technical system analysis and a full-stack platform designed to automate the plastic waste lifecycle and reward system.',
    chips: ['PHP', 'React', 'MySQL', 'UML'],
    link: 'https://github.com/tokagabr/Eco-Cycle-System-Analysis',
    cta: 'View system analysis on GitHub',
    contain: true,
  },
];

const toolkit = [
  { label: 'Data & BI', head: 'Find it, model it, show it', items: ['SQL / MySQL', 'Power BI', 'DAX', 'Advanced Excel', 'Power Query'] },
  { label: 'Python & ML', head: 'Analyze and automate', items: ['Python', 'Pandas', 'Matplotlib', 'SQLAlchemy', 'Machine Learning'] },
  { label: 'Business analysis', head: 'Turn needs into specs', items: ['Agile', 'BPMN 2.0', 'UML', 'Technical documentation'] },
];

const experience = [
  {
    date: 'Apr 2026 - Present', place: 'Cairo', logo: compurootsLogo, role: 'Presales Engineer, Compute & Storage', org: 'CompuRoots',
    points: ['Help design integrated solutions involving Dell Technologies, Cisco networking and ERP systems (Odoo/SAP).', 'Turn customer requirements into technical proposals that drive digital transformation and business value.'],
    chips: ['ERP Systems', 'Cisco Networking', 'Dell Technologies'],
  },
  {
    date: 'Jan 2026 - Oct 2026', place: 'Cairo · Part-time', logo: divenoreLogo, role: 'Data Analyst', org: 'Divenore',
    points: ['Designed scalable SQL schemas and data collection frameworks for the pre-launch phase of upcoming software products.', 'Built Power BI dashboards to track development milestones and define core business KPIs.', 'Turned business needs into technical documentation (UML/BPMN) for data-driven product execution.'],
    chips: ['SQL', 'Power BI', 'UML', 'BPMN'],
  },
  {
    date: 'Nov 2025 - Present', place: 'Cairo', logo: mcitLogo, role: 'Business Analysis Pre-Master', org: 'Digital Egypt Builders Initiative (MCIT)',
    points: ['Selected for a 9-month scholarship in Agile, BPMN 2.0 and Digital Transformation.', 'Design system architectures and technical requirements for digital solutions.'],
    chips: [],
  },
  {
    date: 'Aug - Oct 2025', place: 'Zagazig', logo: ntiLogo, role: 'Power BI Trainee', org: 'National Telecommunication Institute (NTI)',
    points: ['Advanced data visualization and DAX for interactive business dashboards.', 'Turned complex raw datasets into insights for stakeholder decisions.'],
    chips: [],
  },
  {
    date: 'Jul - Aug 2024', place: 'Cairo', logo: banqueDuCaireLogo, role: 'IT Intern', org: 'Banque du Caire',
    points: ['Analyzed IT service desk workflows and found bottlenecks, improving ticket response time by 25%.', 'Built automated weekly performance reports with Excel PivotTables and Power Query.', 'Worked with the IT infrastructure team on internal reporting tools, ensuring 99% data accuracy.'],
    chips: ['Excel', 'Power BI', 'SQL', 'Windows Server'],
  },
  {
    date: 'Aug - Sep 2023', place: 'Mit Ghamr', logo: banqueMisrLogo, role: 'Operations Intern', org: 'Banque Misr',
    points: ['Analyzed customer service cycles and optimized workflows, achieving a 20% reduction in processing time.', 'Designed standardized tracking templates that reduced errors by 15%.', 'Helped customers move to digital banking tools.'],
    chips: [],
  },
];

const Chip = ({ children }: { children: string }) => <span className="chip">{children}</span>;

const SectionHead = ({ label, title, note }: { label: string; title: string; note?: string }) => (
  <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between reveal-on">
    <div>
      <p className="mono-label mb-3">{label}</p>
      <h2 className="h-display text-4xl md:text-5xl">{title}</h2>
    </div>
    {note && <p className="max-w-xs text-sm text-ink-dim">{note}</p>}
  </div>
);

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-ink">
      <ScrollProgress />
      <CursorLight />
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <div className="aurora pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]"><NetworkCanvas /></div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-mint to-mauve text-xs font-bold text-bg">TG</span>
            <span className="text-sm font-semibold">Toka Gabr</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-ink-dim md:flex">
            <a href="#projects" className="hover:text-ink">Projects</a>
            <a href="#toolkit" className="hover:text-ink">Skills</a>
            <a href="#experience" className="hover:text-ink">Experience</a>
            <a href="#contact" className="hover:text-ink">Contact</a>
          </div>
          <a href="#contact" className="rounded-lg border border-line bg-card px-4 py-2 text-sm font-medium hover:border-mint/60">Get in touch</a>
        </nav>
      </header>

      <main id="top" className="relative mx-auto max-w-6xl px-5">
        {/* Hero */}
        <section className="grid gap-12 pb-16 pt-32 md:grid-cols-2 md:items-center md:pt-40">
          <div>
            <p className="mono-label mb-6 inline-flex items-center gap-3 rounded-full border border-mint/30 bg-mint/5 px-4 py-1.5 !text-mint"><span className="live-dot" />Open to data projects</p>
            <h1 className="h-display text-5xl sm:text-6xl lg:text-7xl">
              Raw data in.<br /><span className="grad-text shimmer">Decisions</span> out.
            </h1>
            <p className="mt-6 max-w-md text-ink-dim">
              <span className="mono-label mb-3 block !normal-case !tracking-normal text-base">&gt; I am a <Typer words={['Data Analyst', 'Business Analyst', 'Power BI builder', 'SQL problem solver']} /></span>
              I build SQL, Power BI and Python analysis for e-commerce, delivery and cybersecurity, and <b className="text-ink">explain it in terms the business can act on.</b>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">View projects <ArrowRight className="h-4 w-4" /></a>
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">Download CV</a>
            </div>
          </div>
          <Tilt className="relative">
            <div className="hero-glow" />
            <div className="hero-stack">
              <div className="win win-back"><img src={operationSwiftImage} alt="" /></div>
              <div className="win win-mid"><img src={uberEatsImage} alt="" /></div>
              <div className="win win-front"><img src={mavenFuzzyImage} alt="MavenFuzzyFactory analysis" /></div>
              <span className="float-badge ct-float left-0 top-6">Now: Presales Engineer, CompuRoots</span>
              <span className="float-badge right-0 top-24 text-mint">Top 3 · team hackathon</span>
              <span className="float-badge bottom-2 -left-1 ct-float !text-mauve">3M+ rows in SQL</span>
            </div>
          </Tilt>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.l} className={`px-1 py-6 md:px-6 ${i > 0 ? 'md:border-l md:border-line' : ''} ${i % 2 === 1 ? 'pl-6 border-l border-line md:pl-6' : ''} ${i === 0 ? 'md:pl-0' : ''}`}>
              <p className="h-display grad-text text-4xl md:text-5xl">{s.pre}<CountUp to={s.n} decimals={s.d} />{s.v}<span className="align-super text-lg text-mint">{s.s}</span></p>
              <p className="mt-2 text-xs text-ink-dim md:text-sm">{s.l}</p>
            </div>
          ))}
        </section>

        <div className="marquee my-10 border-y border-line/60 py-4" aria-hidden="true">
          <div className="marquee-track">
            {[...ticker, ...ticker].map((t, i) => <span key={i} className="mono-label !text-ink-dim">{t}<b className="mx-6 text-mint">✦</b></span>)}
          </div>
        </div>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-20">
          <SectionHead label="01 / Projects" title="Selected work" note="Analysis and system projects. Each one links to its write-up on GitHub. Projected figures are labeled as projections." />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 90} className={i === 0 ? 'md:col-span-2' : ''}><Glow className="h-full"><article className={`card card-hover h-full overflow-hidden ${i === 0 ? 'md:grid md:grid-cols-[1.15fr_1fr]' : ''}`}>
                <div className="border-b border-line md:border-b-0 md:border-r">
                  <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
                    <i className="dot" /><i className="dot" /><i className="dot" />
                    <span className="mono-label ml-3 !tracking-normal normal-case">{p.slug}</span>
                  </div>
                  <div className={`flex items-center justify-center bg-black ${i === 0 ? 'md:h-full' : ''}`}>
                    <img src={p.img} alt={p.title} loading="lazy" className={`img-zoom w-full object-cover ${p.contain ? 'h-56 object-contain bg-black p-4' : 'aspect-video'}`} />
                  </div>
                </div>
                <div className="flex flex-col p-6 md:p-8">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="mono-label !text-mint">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mono-label text-right">{p.tag}</span>
                  </div>
                  <h3 className="h-display text-2xl md:text-[28px]">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dim">{p.body}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-mint hover:underline">
                    {p.cta} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article></Glow></Reveal>
            ))}
          </div>
        </section>

        {/* Toolkit */}
        <section id="toolkit" className="scroll-mt-20 pb-20">
          <SectionHead label="02 / Skills" title="What I work with" note="Tools used in the projects and roles on this page." />
          <div className="grid gap-4 md:grid-cols-3">
            {toolkit.map((t, i) => (
              <Reveal key={t.label} delay={i * 90}><Glow className="h-full"><div className="card card-hover h-full p-6">
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-mint/20 to-mauve/20 font-mono text-sm text-mint">{`0${i + 1}`}</span>
                <p className="mono-label mb-3">{t.label}</p>
                <h3 className="h-display mb-4 text-xl">{t.head}</h3>
                <div className="flex flex-wrap gap-2">{t.items.map((c) => <Chip key={c}>{c}</Chip>)}</div>
              </div></Glow></Reveal>
            ))}
          </div>
          <div className="card card-hover mt-4 bg-gradient-to-br from-card to-[#14121f] p-6 text-sm leading-relaxed text-ink-dim">
            <b className="text-ink">Business Information Systems graduate</b> with experience across data analysis, business analysis and technical development. Our team analyzed 1.7M+ records in a Top 3 hackathon finish. I have built Power BI dashboards and improved operational efficiency by up to 25% in banking internships. Now in the MCIT Business Analysis scholarship, focusing on Agile, BPMN and data-driven decision making.
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-20 pb-20">
          <SectionHead label="03 / Experience" title="Where I've worked" note="Most recent first." />
          <div className="relative md:pl-6">
            <div className="absolute bottom-6 left-0 top-6 hidden w-px bg-gradient-to-b from-mint via-mauve to-transparent md:block" />
            {experience.map((e, i) => (
              <Reveal key={e.role + e.org}><div className="relative grid gap-4 border-t border-line py-8 md:grid-cols-[170px_1fr]">
                <span className="tl-dot absolute -left-[29px] top-[38px] hidden md:block" style={{ animationDelay: `${i * 0.4}s` }} />
                <div className="mono-label !text-mint !normal-case !tracking-normal">
                  <p>{e.date}</p>
                  <p className="mt-1 !text-ink-dim">{e.place}</p>
                </div>
                <div className="flex gap-4">
                  <img src={e.logo} alt={`${e.org} logo`} className="h-11 w-11 shrink-0 rounded-xl bg-white object-contain p-1" />
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{e.role}</h3>
                    <p className="text-sm text-ink-dim">{e.org}</p>
                    <ul className="mt-4 space-y-2 text-sm text-ink-dim">
                      {e.points.map((p) => <li key={p} className="flex gap-3"><span className="text-mint">–</span><span>{p}</span></li>)}
                    </ul>
                    {e.chips.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{e.chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>}
                  </div>
                </div>
              </div></Reveal>
            ))}
          </div>
          <div className="card mt-2 flex items-center justify-between gap-4 p-6">
            <div>
              <p className="mono-label mb-2">Education</p>
              <h3 className="text-lg font-semibold">B.Sc. Management Information Systems</h3>
              <p className="text-sm text-ink-dim">Sadat Academy for Management Sciences</p>
            </div>
            <p className="h-display text-4xl">3.5<span className="text-sm text-ink-dim">/4.0 GPA</span></p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative scroll-mt-20 border-t border-line pb-20 pt-16">
          <div className="pointer-events-none absolute inset-x-0 top-10 -z-0 h-80 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(167,139,250,0.12),transparent)]" />
          <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="mono-label mb-4">04 / Contact</p>
              <h2 className="h-display text-5xl sm:text-6xl md:text-7xl">Let&apos;s talk<br /><span className="grad-text shimmer">data.</span></h2>
              <p className="mt-6 max-w-sm text-ink-dim">I&apos;m always interested in hearing about new projects and opportunities.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={EMAIL} className="btn-primary btn-pulse">Email me <ArrowRight className="h-4 w-4" /></a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-ghost">LinkedIn</a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn-ghost">GitHub</a>
              </div>
            </div>
            <ContactVisual />
          </div>
        </section>
      </main>

      <footer className="relative border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 md:flex-row md:justify-between">
          <p className="mono-label">© 2026 Toka Gamal Gabr</p>
          <p className="mono-label">Data &amp; Business Analyst · Cairo</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
