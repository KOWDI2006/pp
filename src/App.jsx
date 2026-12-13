import { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ArrowUpRight, Download, Code2, GraduationCap, BriefcaseBusiness, Send } from 'lucide-react';
import { profile, skills, projects, education, experience } from './data.js';

const links = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact']];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><a className="logo" href="#home">P<span>.</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav open' : 'nav'}>{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>
  </header>;
}

function Hero() {
  return <section className="hero section" id="home"><div className="hero-copy"><p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p><h1>Hi, I'm <span>{profile.firstName}.</span></h1><h2>{profile.role}</h2><p className="lead">I build clean, responsive and user-friendly digital experiences while continuously learning and growing as a developer.</p>
    <div className="actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={18}/></a><a className="button secondary" href="/resume.pdf" download="Pallavi_Resume.pdf"><Download size={17}/> Download CV</a></div>
    <div className="socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a></div>
  </div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="avatar-card"><img
  src="/profile.webp"
  alt="Pallavi - Profile"
  className="profile-photo"
/><p>Curious mind. Creative coder.</p><span>Always learning ✦</span></div><div className="floating-tag tag-one"><Code2 size={17}/> Developer</div><div className="floating-tag tag-two">✦ Open to opportunities</div></div></section>;
}

function SectionTitle({ eyebrow, title, text }) { return <div className="section-title"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>; }

function About() {
  return <section className="section" id="about"><SectionTitle eyebrow="GET TO KNOW ME" title="About Me" text="A little introduction about who I am and what I enjoy."/><div className="about-grid"><div className="about-text"><h3>Learning, building and improving every day.</h3><p>{profile.summary}</p><p>My interests include frontend development, AI and machine learning, and creating practical applications. I value teamwork, curiosity and continuous improvement.</p><div className="info-pills"><span>📍 {profile.location}</span><span>🎓 Final-year student</span></div></div><div className="about-card"><GraduationCap size={30}/><h3>Education</h3>{education.map((item) => <div key={item.degree}><strong>{item.degree}</strong><p>{item.institution}</p><small>{item.period}</small><p>{item.details}</p></div>)}</div></div></section>;
}

function Skills() {
  return <section className="section alt" id="skills"><SectionTitle eyebrow="WHAT I WORK WITH" title="My Skills" text="Technologies and tools I am learning and using."/><div className="skills-grid">{skills.map((skill) => <article className="skill-card" key={skill.group}><div className="skill-icon"><Code2/></div><h3>{skill.group}</h3><div className="tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></section>;
}

function Projects() {
  return <section className="section" id="projects"><SectionTitle eyebrow="SELECTED WORK" title="My Projects" text="Some applications and projects I have worked on."/><div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.title}><div className="project-number">0{index + 1}</div><div className="project-symbol"><BriefcaseBusiness size={25}/></div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><a className="project-link" href={project.link} target={project.link.startsWith('http') ? '_blank' : undefined} rel="noreferrer">View project <ArrowUpRight size={17}/></a></article>)}</div></section>;
}


function Education() {
  return (
    <section className="section alt" id="education">
      <SectionTitle
        eyebrow="MY JOURNEY"
        title="Experience & Education"
        text="My academic journey and professional development."
      />

      <div className="timeline">
        <p className="eyebrow">EXPERIENCE</p>
        {experience.map((item) => (
          <article className="timeline-item" key={item.role}>
            <span className="timeline-dot"></span>
            <h3>{item.role}</h3>
            {item.highlights.map((highlight) => <p key={highlight}>{highlight}</p>)}
          </article>
        ))}

        <p className="eyebrow">EDUCATION</p>
        {education.map((item) => (
          <article className="timeline-item" key={item.degree}>
            <span className="timeline-dot"></span>
            <small>{item.period}</small>
            <h3>{item.degree}</h3>
            <p>{item.institution}</p>
            <p>{item.details}</p>
          </article>
        ))}

      </div>
    </section>
  );
}

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section" id="contact">
      <SectionTitle
        eyebrow="GET IN TOUCH"
        title="Contact Me"
        text="Have a question or want to work together? Send me a message."
      />
      <div className="contact-grid">
        <div className="contact-copy">
          <h3>Let's connect.</h3>
          <p>I'm happy to discuss opportunities, projects, or anything related to development.</p>
          <a className="contact-detail" href={`mailto:${profile.email}`}>
            <Mail size={20} /> {profile.email}
          </a>
          <div className="contact-detail">
            <Code2 size={20} /> {profile.location}
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button className="button primary" type="submit">
            Send message <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}


export default function App() {
  return <><Header/><main><Hero/><About/><Skills/><Projects/><Education/><Contact/></main><footer className="footer"><a className="logo" href="#home">P<span>.</span></a><p>Designed and built with care by {profile.name}.</p><a href="#home">Back to top ↑</a></footer></>;
}
