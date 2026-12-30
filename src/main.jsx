import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Phone, Download, ExternalLink, Code2, Database, Cloud, Layers, Terminal,
  Menu, X, FileText, Award, BookOpen, BriefcaseBusiness, Sparkles, Send
} from 'lucide-react'
import './style.css'

const links = {
  linkedin: 'https://www.linkedin.com/in/balineni-yaswanth-90a919280',
  github: 'https://github.com/yaswanthbalineni',
  leetcode: 'https://leetcode.com/u/byaswanth_04/',
  hackerrank: 'https://www.hackerrank.com/profile/balineniyaswanth',
  gfg: 'https://www.geeksforgeeks.org/profile/balineniytccc',
  tuf: 'https://takeuforward.org/profile/yaswanthb',
}
const projects = [
  {
    number: '01', name: 'Insurance Policy & Claims Management System',
    description: 'A full-stack insurance platform with role-based access for administrators, customers, agents and claims officers. Includes policy workflows, claims tracking and an analytics dashboard.',
    stack: ['Python', 'FastAPI', 'React', 'SQLAlchemy', 'JWT', 'Material UI'],
    url: 'https://github.com/yaswanthbalineni/Insurance-Policy-Claims-Management-System',
    category: 'Full Stack'
  },
  {
    number: '02', name: 'Quantum-Inspired AI for Malnutrition Prediction',
    description: 'A healthcare machine-learning project exploring classical SVM and Quantum SVM approaches to classify malnutrition risk from clinical data. Research findings were published in IJRASET.',
    stack: ['Python', 'Qiskit', 'NumPy', 'Pandas', 'Flask', 'MySQL'],
    url: 'https://github.com/yaswanthbalineni/quantum-inspired-ai-for-malnutrition-prediction',
    category: 'AI / ML'
  },
  {
    number: '03', name: 'Employee Management System',
    description: 'A Flask-based web application for managing employee information and administrative workflows.',
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    url: 'https://github.com/yaswanthbalineni/Employee-Management-System-Flask',
    category: 'Full Stack'
  },
  {
    number: '04', name: 'Breast Cancer Prediction',
    description: 'A machine-learning classification project focused on analyzing data and predicting breast cancer outcomes.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    url: 'https://github.com/yaswanthbalineni/breast-cancer-detection',
    category: 'AI / ML'
  },
  {
    number: '05', name: 'Podcast Pulse',
    description: 'A podcast application project built around a Python web stack. Explore the repository for current implementation details.',
    stack: ['Python', 'Flask', 'Bootstrap', 'MySQL'],
    url: 'https://github.com/yaswanthbalineni/podcastpulse',
    category: 'Full Stack'
  }
]
const skillGroups = [
  { icon: Code2, title: 'Programming', items: ['Python', 'JavaScript'] },
  { icon: Layers, title: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Responsive UI'] },
  { icon: Terminal, title: 'Backend', items: ['Flask', 'FastAPI', 'Django', 'REST APIs', 'Node.js'] },
  { icon: Database, title: 'Databases & Data', items: ['MySQL', 'PostgreSQL', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'] },
  { icon: Cloud, title: 'Cloud & Dev Tools', items: ['AWS', 'Docker', 'Git', 'GitHub', 'GitHub Actions', 'Postman', 'VS Code'] },
  { icon: Sparkles, title: 'AI Tools', items: ['ChatGPT', 'Claude'] },
]
const socials = [
  ['GitHub', links.github], ['LinkedIn', links.linkedin], ['LeetCode', links.leetcode],
  ['HackerRank', links.hackerrank], ['GeeksforGeeks', links.gfg], ['takeUforward', links.tuf]
]
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .55 } } }

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const filtered = projects.filter(p => filter === 'All' || p.category === filter)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Research', '#research'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}>Y<span>.</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Balineni<br/><span>Yaswanth.</span></h1>
          <div className="role-line"><span className="role-mark"/> Python Full Stack Developer <span className="role-divider">/</span> Software Engineer</div>
          <p className="hero-description">I build thoughtful digital experiences, scalable web applications and intelligent software solutions with Python and modern web technologies.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/assets/Yaswanth-Resume.pdf" download><Download size={17}/> Download resume</a>
          </div>
          <div className="hero-meta"><span><MapPin size={15}/> Hyderabad, India</span><span><span className="meta-line"/> B.Tech CSE · 2026</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>
          <div className="portrait-frame">
            <img
                src={`${import.meta.env.BASE_URL}assets/yaswanth.webp`}
                alt="Yaswanth"
            />
            <div className="portrait-label"><span className="label-dot"/> DEVELOPER · BUILDER · LEARNER</div>
          </div>
          <div className="float-card float-card-top"><span className="float-icon"><Code2 size={17}/></span><div><b>Full Stack</b><small>Web Development</small></div></div>
          <div className="float-card float-card-bottom"><span className="float-icon purple"><Sparkles size={17}/></span><div><b>Problem Solver</b><small>125+ LeetCode problems</small></div></div>
          <div className="hero-index">01 <span/> 06</div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-wheel"/> SCROLL TO EXPLORE <ArrowDownRight size={15}/></a>
      </section>

      <section className="stats-strip">
        <div><strong>8.7<span>/10</span></strong><small>ACADEMIC CGPA</small></div>
        <div><strong>125<span>+</span></strong><small>LEETCODE PROBLEMS</small></div>
        <div><strong>5</strong><small>FEATURED PROJECTS</small></div>
        <div><strong>1</strong><small>RESEARCH PUBLICATION</small></div>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title={<>A little about <span className="gradient-text">my journey.</span></>} note="Curious by nature. Developer by choice. Always learning by building."/>
        <div className="about-grid">
          <div className="about-card glass-card">
            <div className="about-mark">“</div>
            <p className="about-lead">I enjoy turning ideas into useful, reliable software.</p>
            <p className="muted">I'm a Python Full Stack Developer with hands-on internship experience and a strong interest in backend engineering, modern frontend development and AI-powered applications. I like understanding problems deeply, writing maintainable code and collaborating with people to ship meaningful solutions.</p>
            <p className="muted">I'm currently looking for opportunities where I can contribute, keep growing as an engineer and build products that solve real-world problems.</p>
            <div className="about-signoff">Balineni Yaswanth <span>— Developer</span></div>
          </div>
          <div className="education-card">
            <span className="eyebrow">EDUCATION</span>
            <div className="education-icon"><BookOpen size={21}/></div>
            <h3>Bachelor of Technology</h3>
            <p className="education-major">Computer Science & Engineering</p>
            <p className="muted">Acharya Nagarjuna University</p>
            <div className="education-bottom"><span>2022 — 2026</span><b>8.7 / 10 CGPA</b></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title={<>Tools I use to <span className="gradient-text">build.</span></>} note="A growing toolkit across application development, data and cloud technologies."/>
        <div className="skills-grid">
          {skillGroups.map(({icon: Icon, title, items}, i) => <motion.article className="skill-card glass-card" key={title} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}>
            <div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{i+1}</span></div>
            <h3>{title}</h3><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title={<>Learning by <span className="gradient-text">building together.</span></>} note="Practical experience collaborating on real application development work."/>
        <div className="experience-card glass-card">
          <div className="experience-date">JAN 2026 — MAR 2026 <span>· 3 MONTHS</span></div>
          <div className="experience-main">
            <div className="company-symbol">S</div>
            <div><h3>Full Stack Developer Intern</h3><p className="company-name">Sustainat Private Limited <span>· India</span></p></div>
            <span className="experience-type">INTERNSHIP</span>
          </div>
          <ul className="experience-list">
            <li>Developed backend REST APIs using Python and Flask to support application features and data workflows.</li>
            <li>Worked with SQL databases and ORM-based data models for reliable data storage and retrieval.</li>
            <li>Contributed to debugging, testing and improving backend service reliability.</li>
            <li>Worked with Docker and collaborated with teammates to complete development tasks.</li>
          </ul>
          <div className="tag-list"><span className="tag">Python</span><span className="tag">Flask</span><span className="tag">SQL</span><span className="tag">ORM</span><span className="tag">Docker</span><span className="tag">Teamwork</span></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title={<>Projects with a <span className="gradient-text">purpose.</span></>} note="A selection of projects that reflect my interests in full-stack engineering and applied machine learning."/>
        <div className="project-toolbar"><span className="muted">FEATURED PROJECTS <b>05</b></span><div className="filters">{['All','Full Stack','AI / ML'].map(f => <button key={f} className={filter===f?'filter active':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
        <div className="projects-grid">
          {filtered.map((p, i) => <motion.article className="project-card glass-card" key={p.number} layout initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.35,delay:i*.04}}>
            <div className="project-top"><span className="project-number">{p.number} / PROJECT</span><span className="project-category">{p.category}</span></div>
            <h3>{p.name}</h3><p className="muted project-description">{p.description}</p>
            <div className="tag-list">{p.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div>
            <a className="project-link" href={p.url} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16}/></a>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap section-block" id="research">
        <SectionHeading eyebrow="05 / RESEARCH & RECOGNITION" title={<>Beyond the <span className="gradient-text">code.</span></>} note="Research, certifications and milestones from my learning journey."/>
        <div className="research-grid">
          <article className="research-card glass-card">
            <div className="research-top"><span className="research-icon"><BookOpen size={20}/></span><span className="published-pill">PUBLISHED · MAY 2026</span></div>
            <span className="eyebrow">RESEARCH PUBLICATION / IJRASET</span>
            <h3>A Quantum-Inspired AI System for Malnutrition Prediction</h3>
            <p className="muted">Published in the International Journal for Research in Applied Science & Engineering Technology (IJRASET), Volume 14, Issue V.</p>
            <div className="doi">DOI <span>10.22214/ijraset.2026.81681</span></div>
            <a className="text-link" href="https://doi.org/10.22214/ijraset.2026.81681" target="_blank" rel="noreferrer">Read publication <ArrowUpRight size={16}/></a>
          </article>
          <div className="recognition-stack">
            <article className="mini-award glass-card"><span className="mini-icon"><Award size={19}/></span><div><h4>AWS Cloud Practitioner Essentials</h4><p>Amazon Web Services · Jan 2026</p></div></article>
            <article className="mini-award glass-card"><span className="mini-icon"><Award size={19}/></span><div><h4>HackerRank Python & SQL</h4><p>Skill certifications</p></div></article>
            <article className="mini-award glass-card"><span className="mini-icon"><Award size={19}/></span><div><h4>NPTEL Certifications</h4><p>Internet of Things · Software Development</p></div></article>
            <article className="mini-award glass-card"><span className="mini-icon"><BriefcaseBusiness size={19}/></span><div><h4>Technical Workshop</h4><p>Organized and led a workshop for 100+ students</p></div></article>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="profiles">
        <SectionHeading eyebrow="06 / CODING PROFILES" title={<>Practice. Progress. <span className="gradient-text">Consistency.</span></>} note="Find me across the platforms where I practice, learn and share my work."/>
        <div className="profile-grid">
          {socials.map(([name,url],i)=><a className="profile-card glass-card" key={name} href={url} target="_blank" rel="noreferrer"><span className="profile-index">0{i+1}</span><span>{name}</span><ArrowUpRight size={17}/></a>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div><span className="eyebrow">07 / CONTACT</span><h2>Have a good idea?<br/><span className="gradient-text">Let's build it.</span></h2><p className="muted">I'm open to entry-level software engineering and Python full-stack opportunities. Let's connect.</p></div>
          <div className="contact-card glass-card">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=balineniyaswanth@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row">
              <span className="contact-icon"><Mail size={18}/></span>
              <span>
              <small>EMAIL ME</small>
              <b>balineniyaswanth@gmail.com</b>
              </span>
              <ArrowUpRight size={18}/>
            </a>
            <a href="tel:+919063375775" className="contact-row"><span className="contact-icon"><Phone size={18}/></span><span><small>CALL ME</small><b>+91 90633 75775</b></span><ArrowUpRight size={18}/></a>
            <div className="contact-row"><span className="contact-icon"><MapPin size={18}/></span><span><small>BASED IN</small><b>Hyderabad, India</b></span></div>
            <div className="contact-socials"><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:balineniyaswanth@gmail.com" aria-label="Email"><Mail/></a></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home">Y<span>.</span></a><p>Designed & built by <b>Balineni Yaswanth</b></p><span>© 2026 · ALL RIGHTS RESERVED</span></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
