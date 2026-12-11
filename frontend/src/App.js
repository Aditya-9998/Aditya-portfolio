import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Check, Code2, Download,
  ExternalLink, Github, Globe2, Linkedin, Mail, MapPin, Menu, Moon, Phone,
  Send, Sparkles, Sun, X
} from "lucide-react";
import "@/App.css";

const resumeUrl = "https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/7fa1b9dbf8809a9a_Aditya_Resume.pdf";
const images = {
  clothifyA: "https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/8d63bb9037789568_image.png",
  clothifyB: "https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/c699adfe8793b491_image.png",
  kisaanA: "https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/bfdbe659f795e7df_image.png",
  kisaanB: "https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/99e362ff2af12b0d_image.png",
};

const navItems = [["About", "about"], ["Stack", "stack"], ["Work", "work"], ["Journey", "journey"], ["Contact", "contact"]];
const skillGroups = [
  { label: "01 / Frontend", icon: Code2, skills: ["HTML5", "CSS3", "JavaScript ES6+", "React.js", "Tailwind CSS"] },
  { label: "02 / Backend + Data", icon: Globe2, skills: ["Node.js · Basics", "Express.js · Basics", "Firebase Firestore", "Firebase Auth"] },
  { label: "03 / Tools", icon: Sparkles, skills: ["Git", "GitHub", "VS Code", "Firebase Console", "Vercel", "Render"] },
  { label: "04 / Core strengths", icon: BriefcaseBusiness, skills: ["Problem Solving", "Debugging", "Analytical Thinking", "Communication", "Collaboration"] },
];
const projects = [
  { number: "01", title: "Clothify", type: "E-commerce / Full-stack", live: "https://clothify-blue.vercel.app/", image: images.clothifyA, secondary: images.clothifyB, tags: ["React.js", "Firebase", "Tailwind"], description: "A fashion storefront shaped around a smoother online shopping experience — from discovery to checkout.", caseStudy: "I focused on composing a complete shopping flow: authentication, real-time product data, discovery tools and admin controls in one coherent interface.", features: ["Authentication + Firestore", "Filtering + pagination", "Cart, wishlist + checkout", "Admin dashboard"] },
  { number: "02", title: "Kisaan Saathi", type: "Information platform", live: "https://kisaansathii.vercel.app/", image: images.kisaanA, secondary: images.kisaanB, tags: ["JavaScript", "Firebase", "Responsive UI"], description: "A farmer-first digital platform bringing agricultural advice, crop knowledge and essential schemes closer to home.", caseStudy: "I designed the information architecture around accessibility — making crop guidance, weather, rates and government schemes easier to reach on any device.", features: ["Crop information", "Agricultural advisory", "Weather + MRP rates", "Multi-language interface"] },
];

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("about");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 180]);

  useEffect(() => {
    document.title = "Aditya Kumar — Web Developer & React Developer";
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let frame;
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    const onScroll = () => {
      const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean);
      const current = sections.reduce((found, section) => window.scrollY + 180 >= section.offsetTop ? section.id : found, "about");
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); lenis.destroy(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const themeClass = light ? "site light" : "site";

  return <div className={themeClass}>
    <header className="nav" data-testid="site-navigation">
      <button className="brand" onClick={() => scrollTo("about")} data-testid="brand-home-button"><span className="brand-mark">A<span>.</span></span><span>Aditya Kumar</span></button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
        {navItems.map(([label, id]) => <button key={id} className={active === id ? "active" : ""} onClick={() => scrollTo(id)} data-testid={`nav-${id}-link`}>{label}</button>)}
        <a href="mailto:kumaraditya9025@gmail.com" className="nav-cta" data-testid="nav-email-link">Let’s talk <ArrowUpRight size={14} /></a>
      </nav>
      <div className="nav-actions"><button className="theme-toggle" onClick={() => setLight(!light)} aria-label="Toggle theme" data-testid="theme-toggle-button">{light ? <Moon size={17} /> : <Sun size={17} />}</button><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" data-testid="mobile-menu-button">{menuOpen ? <X /> : <Menu />}</button></div>
    </header>

    <main>
      <section className="hero" id="about" ref={heroRef} data-testid="hero-section">
        <div className="hero-grid" /><motion.div className="hero-orb" style={{ y: orbY }} />
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2 }}><span className="status-dot" /> Available for opportunities · 2026</motion.div>
          <h1><span className="line-reveal">Building <em>modern</em></span><span className="line-reveal">web experiences</span><span className="line-reveal outline-text">through code<span className="cursor">_</span></span></h1>
          <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .85 }}>I’m Aditya — a web developer crafting responsive, thoughtful digital experiences with React, JavaScript and a little obsession for the details.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}><button className="button-primary" onClick={() => scrollTo("work")} data-testid="hero-projects-button">Explore my work <ArrowDownRight size={17} /></button><a className="button-quiet" href={resumeUrl} download="Aditya-Kumar-Resume.pdf" data-testid="hero-resume-button"><Download size={16} /> Download résumé</a></motion.div>
        </div>
        <div className="hero-meta"><span>01 — 04</span><span>Scroll to explore <ArrowDownRight size={14} /></span></div>
        <div className="hero-code-card" aria-label="Developer illustration" data-testid="hero-code-visual"><div className="code-top"><span /><span /><span /><b>aditya.jsx</b></div><pre><code><i>const</i> <strong>developer</strong> = {'{'}{`\n`}  name: <mark>"Aditya Kumar"</mark>,{`\n`}  focus: <mark>"human experiences"</mark>,{`\n`}  coffee: <mark>true</mark>{`\n`}{'}'};</code></pre><div className="code-footer"><span>● building with intention</span><span>⌘ 2026</span></div></div>
      </section>

      <div className="marquee" aria-label="Skills marquee"><div className="marquee-track">REACT.JS <span>✦</span> CREATIVE DEVELOPMENT <span>✦</span> CLEAN CODE <span>✦</span> HUMAN-CENTRED UI <span>✦</span> REACT.JS <span>✦</span> CREATIVE DEVELOPMENT <span>✦</span> CLEAN CODE <span>✦</span> HUMAN-CENTRED UI <span>✦</span></div></div>

      <section className="section about-section" data-testid="about-content"><Reveal className="section-heading"><span className="section-index">01 / About</span><h2>Ideas become<br /><em>interfaces.</em></h2></Reveal><div className="about-grid"><Reveal delay={.1}><p className="lead">I’m a Web Developer with a B.Tech in Information Technology and a deep curiosity for how thoughtful software can make everyday things feel simpler.</p><p>During my internship at DeltaWare Solution, I built responsive frontend components, wired Firebase Authentication and Firestore CRUD flows, and learned that the best products live somewhere between a sharp idea and patient iteration.</p><a href="mailto:kumaraditya9025@gmail.com" className="text-link" data-testid="about-contact-link">Let’s build something useful <ArrowUpRight size={16} /></a></Reveal><Reveal className="about-notes" delay={.2}><div className="note-card"><span>Currently</span><strong>Open to React & Web Development roles</strong><span className="note-line" /></div><div className="note-card accent-note"><span>Based in</span><strong>Siwan, Bihar<br />India</strong><MapPin size={23} /></div><div className="note-card"><span>Education</span><strong>B.Tech · Information Technology</strong><span className="note-line" /></div></Reveal></div></section>

      <section className="section stack-section" id="stack" data-testid="skills-section"><Reveal className="section-heading"><span className="section-index">02 / Toolkit</span><h2>Built with a<br /><em>balanced stack.</em></h2><p>Tools are just tools. The craft is in knowing when to use them.</p></Reveal><div className="skills-grid">{skillGroups.map(({ label, icon: Icon, skills }, i) => <Reveal key={label} delay={i * .08}><article className="skill-card"><Icon size={21} /><span className="skill-label">{label}</span><div className="skill-list">{skills.map(skill => <span key={skill} data-testid={`skill-${skill.toLowerCase().replaceAll(" ", "-")}`}>{skill}<Check size={13} /></span>)}</div></article></Reveal>)}</div></section>

      <section className="section work-section" id="work" data-testid="projects-section"><Reveal className="section-heading split-heading"><div><span className="section-index">03 / Selected work</span><h2>Proof of<br /><em>practice.</em></h2></div><p>Two projects built to solve real problems, make information feel closer, and stretch what I can do next.</p></Reveal><div className="projects-list">{projects.map((project, i) => <Reveal key={project.title} delay={i * .1}><article className="project-card"><div className="project-visual"><img src={project.image} alt={`${project.title} project screenshot`} /><div className="image-tag">{project.number} / {project.type}</div><img className="project-detail" src={project.secondary} alt="" /></div><div className="project-info"><div className="project-topline"><span>{project.number}</span><div>{project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div></div><h3>{project.title}</h3><p>{project.description}</p><p className="case-study"><span>CASE STUDY</span>{project.caseStudy}</p><ul>{project.features.map(feature => <li key={feature}><Check size={14} /> {feature}</li>)}</ul><div className="project-links"><a className="placeholder-link live-link" href={project.live} target="_blank" rel="noreferrer" data-testid={`${project.title.toLowerCase().replace(" ", "-")}-live-button`}>View live demo <ExternalLink size={13} /></a><button className="placeholder-link" disabled data-testid={`${project.title.toLowerCase().replace(" ", "-")}-source-button`}>Source link pending</button></div></div></article></Reveal>)}</div></section>

      <section className="section journey-section" id="journey" data-testid="journey-section"><Reveal className="section-heading"><span className="section-index">04 / The journey</span><h2>A timeline of<br /><em>learning by doing.</em></h2></Reveal><div className="journey-grid"><div className="timeline"><Reveal><div className="timeline-item current"><span className="timeline-date">JUL — AUG 2025</span><div><h3>Web Development Intern</h3><p>DeltaWare Solution Pvt. Ltd.</p><ul><li>Responsive frontend components with HTML, CSS, JavaScript and React</li><li>Firebase Authentication, Firestore CRUD and debugging</li><li>Collaborated with a team using Git and GitHub</li></ul></div></div></Reveal><Reveal delay={.15}><div className="timeline-item"><span className="timeline-date">AUG 2022 — JUN 2026</span><div><h3>B.Tech in Information Technology</h3><p>RR Institute of Modern Technology, Lucknow · AKTU</p><p>CGPA 7.0 / 10</p></div></div></Reveal></div><Reveal className="certifications" delay={.2}><span className="mini-label">CERTIFICATIONS</span>{[{name:"Web Development Internship · 2025",url:"https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/e13cda6a581d7022_Aditya%20Kumar_DeltaWare.pdf"},{name:"Introduction to Python · Infosys · 2024",url:"https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/62e505814a66e26e_Python%20Certificate.pdf"},{name:"GenAI Data Analytics · Forage / Tata · 2025",url:"https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/496e25dce70e7af9_Tata%20Data%20Analytic_certificate.pdf"},{name:"Power BI Fundamentals · OfficeMaster · 2024",url:"https://customer-assets-m6fa6gv7.emergentagent.net/job_aditya-portfolio-56--7gvnu4u2/artifacts/2097859c99236c7b_Power%20BI%20Certificate.pdf"}].map((cert, i) => <div className="cert-card" key={cert.name}><span>0{i + 1}</span><strong>{cert.name}</strong><a href={cert.url} target="_blank" rel="noreferrer" aria-label={`Open certificate ${i + 1}`} data-testid={`certificate-${i + 1}-link`}><ExternalLink size={15} /></a></div>)}</Reveal></div></section>

      <section className="contact-section" id="contact" data-testid="contact-section"><div className="contact-glow" /><Reveal className="contact-heading"><span className="section-index">05 / Say hello</span><h2>Have a good<br /><em>idea?</em> Let’s talk.</h2><p>I’m always interested in new opportunities, interesting collaborations and people who care about the work.</p></Reveal><Reveal className="contact-grid" delay={.15}><div className="contact-details"><a href="mailto:kumaraditya9025@gmail.com" data-testid="contact-email-link"><Mail size={18} /> kumaraditya9025@gmail.com</a><a href="tel:+917368066931" data-testid="contact-phone-link"><Phone size={18} /> +91 73680 66931</a><span data-testid="contact-location"><MapPin size={18} /> Siwan, Bihar, India</span><div className="socials"><a href="https://github.com/Aditya-9998" target="_blank" rel="noreferrer" data-testid="github-profile-link"><Github size={19} /> GitHub</a><a href="https://www.linkedin.com/in/aditya-singh9025" target="_blank" rel="noreferrer" data-testid="linkedin-profile-link"><Linkedin size={19} /> LinkedIn</a></div></div><ContactForm /></Reveal></section>
    </main>
    <footer className="footer"><div><div className="brand footer-brand"><span className="brand-mark">A<span>.</span></span><span>Aditya Kumar</span></div><p>Web Developer · React Developer · Frontend Developer</p></div><div className="footer-nav">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} data-testid={`footer-${id}-link`}>{label}</button>)}</div><div className="footer-end"><span>© {new Date().getFullYear()} Aditya Kumar</span><span>Made with intent <Sparkles size={14} /></span></div></footer>
    <button className="scroll-top" onClick={() => scrollTo("about")} aria-label="Scroll to top" data-testid="scroll-top-button"><ArrowUpRight size={18} /></button>
  </div>;
}

function ContactForm() {
  const [error, setError] = useState("");
  const submit = (event) => { event.preventDefault(); const data = new FormData(event.currentTarget); if (!data.get("name") || !data.get("email") || !data.get("message")) { setError("Please complete your name, email and message."); return; } const subject = encodeURIComponent(data.get("subject") || "Portfolio enquiry"); const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`); window.location.href = `mailto:kumaraditya9025@gmail.com?subject=${subject}&body=${body}`; };
  return <form className="contact-form" onSubmit={submit} noValidate data-testid="contact-form"><div className="form-row"><label>Name<input name="name" placeholder="Your name" required data-testid="contact-name-input" /></label><label>Email<input name="email" type="email" placeholder="you@example.com" required data-testid="contact-email-input" /></label></div><label>Subject<input name="subject" placeholder="Let’s make something useful" data-testid="contact-subject-input" /></label><label>Message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required data-testid="contact-message-input" /></label>{error && <p className="form-error" data-testid="contact-form-error">{error}</p>}<button type="submit" className="button-primary" data-testid="contact-submit-button">Open email draft <Send size={16} /></button></form>;
}

export default App;