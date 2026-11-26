import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Linkedin, Mail, Menu, Network, Sparkles, Target, X } from "lucide-react";

const caseStudies = [
  { id: "01", tag: "GROWTH / AFRICA", title: "Building regional traction for DIORA", org: "Africa Growth Manager · Sweden-based social media company", image: "/images/diora-speaking.jpg", challenge: "A cross-border growth role requiring local context, audience understanding and consistent momentum across African markets.", approach: "Audience research, localized campaign thinking, community relationships and strategic partnership development.", evidence: "Growth initiatives, market-facing communication and partner conversations grounded in regional insight.", accent: "lime", portrait: false },
  { id: "02", tag: "WEB3 / GTM", title: "Positioning a freelance ecosystem", org: "Chief Marketing Officer · FreelanceDAO", image: "/images/amarachi-portrait.jpg", challenge: "Turning a Web3 platform proposition into a clearer story for communities, contributors and ecosystem partners.", approach: "Go-to-market strategy, audience positioning, campaigns, community initiatives and ecosystem engagement.", evidence: "A strategic marketing remit connecting narrative, acquisition and community activity.", accent: "blue", portrait: true },
  { id: "03", tag: "COMMUNITY / EXECUTION", title: "Making programmes move from plan to room", org: "Church Administrator · Graceplus Global Church", image: "/images/amarachi-portrait.jpg", challenge: "Coordinating programmes, outreach, communications and logistics across people, priorities and moments that matter.", approach: "Operational planning, promotional campaigns, stakeholder communication and hands-on execution.", evidence: "A working example of leadership, coordination and delivery across an active community.", accent: "lime", portrait: false },
];

const expertise = [
  ["01", "Growth strategy", "Find the opportunity, define the goal and build a practical route to traction."],
  ["02", "Marketing strategy", "Shape the story, audience and campaigns that make an offer easier to understand and act on."],
  ["03", "Partnerships", "Build the relationships and ecosystem pathways that widen reach and create leverage."],
  ["04", "Community growth", "Turn audiences into active communities through trust, relevance and consistent engagement."],
  ["05", "Project execution", "Bring structure to moving parts: people, timelines, communication and follow-through."],
  ["06", "AI, Web3 & technology", "Work fluently across emerging tools and digital ecosystems with a security-minded lens."],
];

const skills = [
  "Growth strategy", "Marketing strategy", "Go-to-market strategy", "Business development",
  "Strategic partnerships", "Community building", "Ecosystem growth", "Project management",
  "Project execution", "AI-powered solutions", "AI and automation", "Web3 and blockchain",
  "Cybersecurity", "Technology strategy", "Audience research", "Campaign development",
  "Market-facing communications", "Stakeholder management", "Relationship building", "Operations and logistics",
  "Leadership", "Public speaking", "Independent research", "Cross-border collaboration",
];

const experience = [
  ["Africa Growth Manager", "DIORA · Sweden-based social media company", "Nov 2025 — Aug 2026"],
  ["Chief Marketing Officer", "FreelanceDAO · Web3 freelance ecosystem", "Aug 2025 — Aug 2026"],
  ["Church Administrator", "Graceplus Global Church", "February 2024 — Present"],
  ["Partnerships Coordinator", "DEXA", "August 2026"],
  ["KOL / Community & Growth Associate", "GameCentric · Dubai-based gaming company", "May 2025 — Jun 2025"],
  ["Secretary — IJEC", "Junior Chamber International Nigeria, FUT/O", "August 2026 — Present"],
];

const proof = [
  ["Exceptional Leadership Award", "Graceplus Global Church · 20/12/2024", "/images/leadership-award.jpg"],
  ["Executive Diploma in Leadership", "Professor Nnenna Oti Leadership Academy", "/images/leadership-diploma.jpg"],
  ["Client review", "Simon Odey · Rise & Lead Conference 1.0", "/images/client-review.jpg"],
  ["Public speaking", "Speaking at a DeFi FUTO event", "/images/defi-futo-panel.jpg"],
  ["Leadership programme", "Professor Nnenna Oti Leadership Academy · Day 2", "/images/pnol-academy-networking.jpg"],
];

function goTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }

export default function Home() {
  const [open, setOpen] = useState(false);
  const [activeCase, setActiveCase] = useState(0);
  const nav = (id: string) => { setOpen(false); goTo(id); };
  const selected = caseStudies[activeCase];

  return <div className="premium-site">
    <header className="premium-nav"><div className="premium-nav__inner"><button type="button" className="premium-wordmark" onClick={() => nav("top")}><span>AJ</span> AMARACHI JUDITH</button><nav aria-label="Primary navigation" className={open ? "premium-links premium-links--open" : "premium-links"}><button type="button" onClick={() => nav("about")}>About</button><button type="button" onClick={() => nav("case-studies")}>Case studies</button><button type="button" onClick={() => nav("skills")}>Skills</button><button type="button" onClick={() => nav("contact")}>Contact</button></nav><a className="premium-nav__cta" href="mailto:amarachijudith822@gmail.com?subject=Let%27s%20work%20together">Let&apos;s talk <ArrowUpRight size={15} /></a><button type="button" className="premium-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button></div></header>
    <main>
      <section id="top" className="premium-hero"><div className="hero-grid"><div className="hero-copy"><p className="lime-kicker"><span /> Growth &amp; Marketing Strategist</p><h1>I turn ideas<br />into <em>traction.</em></h1><p className="hero-deck">Once we can think it, I can do it. I connect growth strategy, marketing, partnerships and execution across Web3, AI, technology and community.</p><div className="hero-actions"><button className="lime-button" onClick={() => nav("case-studies")}>Explore my work <ArrowDown size={16} /></button><a className="outline-button" href="mailto:amarachijudith822@gmail.com?subject=Let%27s%20work%20together">Let&apos;s work together <ArrowUpRight size={16} /></a></div><div className="hero-meta"><span>3+ years across growth &amp; marketing</span><span>Africa / Europe / Dubai / Middle East</span></div></div><div className="hero-art"><div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" /><div className="hero-photo"><img src="/images/amarachi-portrait.jpg" alt="Amarachi Judith" /></div><div className="hero-sticker"><Sparkles size={14} /> Strategy<br /><strong>into motion</strong></div><div className="hero-node hero-node--one" /><div className="hero-node hero-node--two" /></div></div><div className="hero-marquee"><span>GROWTH</span><b>×</b><span>MARKETING</span><b>×</b><span>PARTNERSHIPS</span><b>×</b><span>EXECUTION</span><b>×</b><span>WEB3</span></div></section>

      <section id="about" className="premium-section about-premium"><div className="section-rail"><span>01</span><span>ABOUT</span></div><div className="about-content"><p className="lime-kicker"><span /> The working profile</p><h2>Growth is the outcome.<br /><em>Execution is the mechanism.</em></h2><div className="about-columns"><p>For more than three years, I have worked across growth and marketing, project management, Web3, AI and cybersecurity — building audiences, shaping stories, opening conversations and turning plans into progress.</p><p>I am not interested in marketing as a list of tasks. I look for the business objective underneath the brief, identify where momentum can come from, and build the practical strategy that helps people move.</p></div><div className="signal-row"><span><Target size={17} /> Clear goals</span><span><Network size={17} /> Connected systems</span><span><Check size={17} /> Follow-through</span></div></div></section>

      <section id="case-studies" className="case-section"><div className="case-heading"><div className="section-rail"><span>02</span><span>SELECTED WORK</span></div><div><p className="lime-kicker"><span /> Evidence over adjectives</p><h2>Case studies are where<br /><em>the thinking shows.</em></h2><p className="case-intro">A closer look at the growth, marketing, partnership and execution work behind the profile.</p></div></div><div className="case-stage"><div className="case-list">{caseStudies.map((item, index) => <button type="button" className={`case-tab ${activeCase === index ? "is-active" : ""}`} key={item.id} onClick={() => setActiveCase(index)} aria-pressed={activeCase === index}><span>{item.id}</span><strong>{item.title}</strong><ArrowUpRight size={17} /></button>)}</div><article className={`case-feature case-feature--${selected.accent} ${selected.portrait ? "case-feature--portrait" : ""}`}><div className="case-feature__image"><img src={selected.image} alt={`${selected.title} — portfolio image of Amarachi Judith`} /><span>{selected.tag}</span></div><div className="case-feature__body"><p className="case-org">{selected.org}</p><h3>{selected.title}</h3><div className="case-detail-grid"><div><span>THE OPPORTUNITY</span><p>{selected.challenge}</p></div><div><span>THE APPROACH</span><p>{selected.approach}</p></div><div><span>DOCUMENTED EVIDENCE</span><p>{selected.evidence}</p></div></div><a className="case-link" href="mailto:amarachijudith822@gmail.com?subject=Let%27s%20discuss%20your%20work">Talk about this work <ArrowUpRight size={15} /></a></div></article></div></section>

      <section id="expertise" className="premium-section expertise-section"><div className="section-rail"><span>03</span><span>WHAT I DO</span></div><div className="expertise-content"><p className="lime-kicker"><span /> The useful range</p><h2>Strategy with a<br /><em>route to action.</em></h2><div className="expertise-grid">{expertise.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p><ChevronRight size={16} /></article>)}</div></div></section>

      <section id="skills" className="skills-premium"><div className="section-rail"><span>04</span><span>SKILL SET</span></div><div className="skills-content"><p className="lime-kicker"><span /> The full toolkit</p><h2>Built for ideas that need<br /><em>strategy and follow-through.</em></h2><p className="skills-intro">A broad, practical skill set across growth, marketing, technology, communication and delivery — grounded in the work documented throughout this portfolio.</p><div className="skills-cloud" aria-label="Amarachi Judith&apos;s skills">{skills.map((skill, index) => <span className={index % 5 === 0 ? "skill-chip skill-chip--accent" : "skill-chip"} key={skill}>{skill}</span>)}</div></div></section>

      <section className="experience-premium"><div className="section-rail"><span>05</span><span>EXPERIENCE</span></div><div className="experience-content"><p className="lime-kicker"><span /> The timeline</p><h2>Roles that taught me<br /><em>how to make things move.</em></h2><div className="timeline">{experience.map(([role, org, period], index) => <article key={role}><span className="timeline-index">0{index + 1}</span><div><h3>{role}</h3><p>{org}</p></div><time>{period}</time></article>)}</div></div></section>

      <section className="proof-premium"><div className="section-rail"><span>06</span><span>IMPACT &amp; PROOF</span></div><div className="proof-premium__content"><p className="lime-kicker"><span /> Receipts matter</p><h2>Leadership, service<br /><em>and public proof.</em></h2><div className="proof-premium__grid">{proof.map(([title, detail, image]) => <article key={title}><img loading="lazy" src={image} alt={title} /><div><span>AJ / PROOF</span><h3>{title}</h3><p>{detail}</p></div></article>)}</div></div></section>

      <section id="contact" className="contact-premium"><div className="contact-premium__inner"><div><p className="lime-kicker"><span /> Make an introduction</p><h2>Have a project<br />worth <em>growing?</em></h2></div><div className="contact-premium__details"><p>For founders, recruiters, growth teams and collaborators looking for strategy that can actually move into the world.</p><a className="lime-button" href="mailto:amarachijudith822@gmail.com?subject=Portfolio%20enquiry">Let&apos;s talk <Mail size={16} /></a><a href="mailto:amarachijudith822@gmail.com"><Mail size={16} /> amarachijudith822@gmail.com</a><a href="https://www.linkedin.com/in/amarachi-judith-84521a363" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href="https://x.com/best_dgem" target="_blank" rel="noreferrer">𝕏 X / @best_dgem</a></div></div></section>
    </main>
    <footer className="premium-footer"><span>AMARACHI JUDITH / GROWTH &amp; MARKETING STRATEGIST</span><span>© 2026</span><button onClick={() => nav("top")}>Back to top <ArrowUpRight size={13} /></button></footer>
  </div>;
}
