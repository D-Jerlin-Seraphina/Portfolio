const experience = [
  {
    period: "Jun 2026",
    role: "Machine Learning Intern",
    company: "AuraWell, VDart",
    place: "Tiruchirappalli",
    detail: "Built an end-to-end employee attrition prediction prototype, from data cleaning and feature engineering through model evaluation and business-facing delivery.",
    tags: ["Applied ML", "Feature engineering", "Model evaluation"],
  },
  {
    period: "May - Jun 2025",
    role: "Computer Vision Intern",
    company: "NIT Tiruchirappalli",
    place: "Tiruchirappalli",
    detail: "Developed a facial emotion recognition system under faculty mentorship, translating deep-learning research into trained and evaluated models.",
    tags: ["Computer vision", "Deep learning", "Research"],
  },
  {
    period: "May - Jun 2024",
    role: "Machine Learning Intern",
    company: "ILife Technologies",
    place: "Tiruchirappalli",
    detail: "Strengthened Python and core machine-learning foundations through hands-on exercises and modular mini-projects.",
    tags: ["Python", "Machine learning", "Clean code"],
  },
];

const projects = [
  {
    number: "01",
    type: "Published research",
    title: "Rice pest detection with attention-enhanced YOLOv8",
    description: "A lightweight object-detection approach combining YOLOv8n, CBAM and BiFPN to improve feature attention and multi-scale rice pest identification.",
    outcome: "Published in IJITRA, Vol. 5, No. 2 - June 2026",
    stack: "Python / YOLOv8 / CBAM / BiFPN",
  },
  {
    number: "02",
    type: "AI wellness product",
    title: "AuraWell",
    description: "An AI-powered healthcare and wellness platform designed to turn personal health information into practical, individualized insights.",
    outcome: "Full-stack product in active development",
    stack: "TypeScript / Python / Docker",
    href: "https://github.com/D-Jerlin-Seraphina/Aurawell",
  },
  {
    number: "03",
    type: "AI + DevOps",
    title: "Orbit Chat",
    description: "A React and TypeScript chat experience using Google AI Studio, packaged with Docker and supported by GitHub Actions, Ansible and Kubernetes deployment workflows.",
    outcome: "From interface to automated delivery",
    stack: "React / TypeScript / Docker / Kubernetes",
    href: "https://github.com/D-Jerlin-Seraphina/Orbit-Chat",
  },
  {
    number: "04",
    type: "Full-stack platform",
    title: "QuizMaster Pro",
    description: "A role-based assessment platform with quiz management, JWT authentication, automatic scoring, analytics and a containerized CI/CD workflow.",
    outcome: "Product engineering with deployment discipline",
    stack: "React / Node.js / MongoDB / Docker",
    href: "https://github.com/D-Jerlin-Seraphina/QuizMaster-Pro",
  },
];

const skillGroups = [
  ["Languages", "Python, Java, JavaScript, TypeScript, SQL"],
  ["Machine learning", "Computer Vision, Deep Learning, YOLOv8, CBAM, BiFPN"],
  ["Product engineering", "React, Node.js, Express, REST APIs, PostgreSQL, MongoDB"],
  ["Delivery", "Git, GitHub Actions, Docker, Docker Compose, Kubernetes, Ansible"],
];

const certifications = [
  "Oracle Cloud AI Foundations Associate - 2025",
  "MongoDB Python Developer Path - 2025",
  "Supervised & Unsupervised ML - 2025",
  "JavaScript Essentials 1 & 2, Cisco - 2025",
  "Java Programming Fundamentals, Infosys - 2024",
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav wrap" aria-label="Primary navigation">
        <a className="monogram" href="#top" aria-label="D. Jerlin Seraphina, home">JS</a>
        <div className="navLinks">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </div>
        <a className="navContact" href="mailto:jerlinsera2005@gmail.com">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </nav>

      <header className="hero wrap">
        <div className="heroCopy">
          <p className="eyebrow"><span /> Open to ML &amp; software opportunities</p>
          <h1>I build <span>intelligent</span> systems that are useful beyond the demo.</h1>
          <p className="intro">I&apos;m <strong>D. Jerlin Seraphina</strong>, a Computer Science student and aspiring Machine Learning Engineer who enjoys taking ideas from data and models to reliable, usable products.</p>
          <div className="heroActions">
            <a className="button primary" href="#work">See my work <span>↓</span></a>
            <a className="button secondary" href="/Jerlin-Seraphina-Resume.docx" download>Download resume <span>↘</span></a>
          </div>
          <div className="socialRow" aria-label="Social links">
            <a href="https://www.linkedin.com/in/jerlin-seraphina/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/D-Jerlin-Seraphina" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:jerlinsera2005@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className="portraitColumn">
          <div className="portraitFrame">
            <div className="depthScene" aria-hidden="true">
              <span className="depthPlane planeOne" />
              <span className="depthPlane planeTwo" />
              <span className="depthOrb" />
            </div>
            <img src="/jerlin-photo.jpg" alt="D. Jerlin Seraphina" />
            <span className="portraitAccent" aria-hidden="true" />
          </div>
          <div className="portraitNote"><span>Based in India</span><span>B.Tech CSE · 2027</span></div>
        </div>
      </header>

      <section className="proof wrap" aria-label="Career highlights">
        <div><strong>8.78</strong><span>CGPA</span></div>
        <div><strong>3</strong><span>Internships</span></div>
        <div><strong>1</strong><span>Published paper</span></div>
        <div><strong>IEEE CS</strong><span>Former chairperson</span></div>
      </section>

      <section className="section work wrap" id="work">
        <div className="sectionLead">
          <p className="sectionLabel">01 / Selected work</p>
          <h2>Evidence of how I think, build and ship.</h2>
          <p>Four projects that best represent my direction: applied machine learning, computer vision, product engineering and dependable delivery.</p>
        </div>
        <div className="projects">
          {projects.map((project) => {
            const body = <>
              <div className="projectMeta"><span>{project.number}</span><span>{project.type}</span><span aria-hidden="true">{project.href ? "↗" : "•"}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="projectBottom"><strong>{project.outcome}</strong><span>{project.stack}</span></div>
            </>;
            return project.href ? <a className="project" key={project.title} href={project.href} target="_blank" rel="noreferrer">{body}</a> : <article className="project" key={project.title}>{body}</article>;
          })}
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="wrap">
          <div className="sectionLead side">
            <div><p className="sectionLabel">02 / Experience</p><h2>Learning by solving real problems.</h2></div>
            <p>Each internship added a new layer: programming foundations, computer-vision research and business-focused machine learning.</p>
          </div>
          <div className="timeline">
            {experience.map((item, index) => <article className="role" key={item.company}>
              <div className="roleIndex">0{index + 1}</div>
              <div className="roleTitle"><span>{item.period}</span><h3>{item.role}</h3><p>{item.company} · {item.place}</p></div>
              <div className="roleDetail"><p>{item.detail}</p><div>{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section about wrap" id="about">
        <div className="aboutHeading"><p className="sectionLabel">03 / About</p><h2>Curious enough to explore.<br />Disciplined enough to finish.</h2></div>
        <div className="aboutStory">
          <p className="large">I&apos;m most engaged when a problem needs both analytical thinking and practical engineering.</p>
          <p>That is what draws me to machine learning: the model matters, but so do the data, the assumptions, the interface and the path to production. I enjoy breaking ambiguous problems into clear steps, learning unfamiliar tools quickly and staying with the work until it genuinely functions.</p>
          <p>Today I&apos;m looking for a product-focused team where I can contribute as an early-career ML or software engineer, learn from strong practitioners and grow into someone trusted with meaningful systems.</p>
        </div>
      </section>

      <section className="section capabilities wrap">
        <div className="sectionLead side compact">
          <div><p className="sectionLabel">04 / Capabilities</p><h2>A broad base, with an ML focus.</h2></div>
          <p>Enough range to collaborate across a product, with growing depth in intelligent systems.</p>
        </div>
        <div className="skillGrid">{skillGroups.map(([title, items], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{items}</p></div>)}</div>
      </section>

      <section className="section details">
        <div className="wrap detailGrid">
          <div>
            <p className="sectionLabel">Education</p>
            <h3>Karunya Institute of Technology and Sciences</h3>
            <p>B.Tech, Computer Science and Engineering<br />2023 - 2027 · CGPA 8.78</p>
          </div>
          <div>
            <p className="sectionLabel">Leadership &amp; recognition</p>
            <ul><li>Chairperson, IEEE Computer Society, Karunya Institute</li><li>Core Member, Product Development Team</li><li>Qualified, Internal Smart India Hackathon 2025</li></ul>
          </div>
          <div>
            <p className="sectionLabel">Certifications</p>
            <ul>{certifications.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="wrap">
          <p className="eyebrow"><span /> Available for the right opportunity</p>
          <h2>Let&apos;s build something<br /><em>people can rely on.</em></h2>
          <a className="footerEmail" href="mailto:jerlinsera2005@gmail.com">jerlinsera2005@gmail.com <span>↗</span></a>
          <div className="footerBottom"><span>© 2026 D. Jerlin Seraphina</span><div><a href="https://www.linkedin.com/in/jerlin-seraphina/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/D-Jerlin-Seraphina" target="_blank" rel="noreferrer">GitHub</a><a href="#top">Back to top ↑</a></div></div>
        </div>
      </footer>
    </main>
  );
}
