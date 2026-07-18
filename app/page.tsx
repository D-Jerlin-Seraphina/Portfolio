const skills = [
  ["AI / ML", "Machine Learning, Deep Learning, Computer Vision, YOLOv8, TensorFlow"],
  ["Vision", "OpenCV, MediaPipe, DeepFace, CBAM, BiFPN"],
  ["Engineering", "Python, Java, JavaScript, SQL, REST APIs"],
  ["Full Stack", "React.js, Node.js, Express.js, PostgreSQL, Prisma"],
  ["Delivery", "Git, GitHub, Docker, CI/CD, scalable deployment"],
];

const projects = [
  {
    index: "01",
    title: "Rice Pest Detection",
    eyebrow: "Published research · Computer vision",
    description: "An attention-enhanced lightweight detector integrating YOLOv8n, CBAM and BiFPN for accurate, efficient rice pest identification.",
    stack: ["Python", "YOv8", "PyTorch", "OpenCV"],
    featured: true,
  },
  {
    index: "02",
    title: "Vision Intelligence System",
    eyebrow: "Real-time behavioral AI",
    description: "Facial emotion recognition, head-pose estimation and eye-gaze tracking from standard live video—no specialized hardware required.",
    stack: ["OpenCV", "MediaPipe", "DeepFace"],
  },
  {
    index: "03",
    title: "Hackathon Platform",
    eyebrow: "Full-stack engineering",
    description: "Role-based competition management with submissions, real-time leaderboards, Monaco Editor and containerized deployment.",
    stack: ["React", "Node.js", "Docker"],
    href: "https://github.com/D-Jerlin-Seraphina/Real-Time-Event-Hackathon-Platform",
  },
  {
    index: "04",
    title: "AuraWell",
    eyebrow: "AI healthcare · In development",
    description: "A personalized wellness platform combining intelligent health recommendations, tracking and a modern full-stack architecture.",
    stack: ["AI", "Full Stack", "Healthcare"],
    href: "https://github.com/D-Jerlin-Seraphina/Aurawell",
  },
  {
    index: "05",
    title: "AI Calorie Tracker",
    eyebrow: "Intelligent nutrition",
    description: "Nutrition monitoring with macro analysis, tailored dietary insights and reminder notifications powered by live nutrition data.",
    stack: ["Node.js", "SQLite", "Nutritionix"],
  },
];

const moreProjects = [
  ["Orbit Chat", "Real-time messaging", "https://github.com/D-Jerlin-Seraphina/Orbit-Chat"],
  ["QuizMaster Pro", "Interactive learning platform", "https://github.com/D-Jerlin-Seraphina/QuizMaster-Pro"],
  ["School Management System", "Java · PostgreSQL", ""],
  ["Online Bookstore", "Responsive e-commerce", ""],
  ["DevOps Project", "Docker · CI/CD", "https://github.com/D-Jerlin-Seraphina/DEVOPS-PROJECT"],
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Jerlin Seraphina, home"><span>JS</span><b>JERLIN.S</b></a>
        <div className="navLinks">
          <a href="#work">Work</a><a href="#expertise">Expertise</a><a href="#about">About</a>
        </div>
        <a className="navCta" href="https://github.com/D-Jerlin-Seraphina" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
      </nav>

      <section className="hero shell" id="top">
        <div className="heroMain">
          <p className="signal"><span /> AVAILABLE FOR OPPORTUNITIES</p>
          <h1>Building intelligent<br />systems for the<br /><em>real world.</em></h1>
          <p className="heroCopy">Machine Learning Engineer, AI Developer and Full-Stack Developer creating computer vision systems and scalable software with purpose.</p>
          <div className="heroActions">
            <a className="primaryButton" href="#work">Explore selected work <span>↓</span></a>
            <a className="textLink" href="https://github.com/D-Jerlin-Seraphina" target="_blank" rel="noreferrer">View GitHub ↗</a>
          </div>
        </div>
        <aside className="skillsPanel" id="expertise">
          <div className="panelHead"><span>CORE CAPABILITIES</span><span>05 disciplines</span></div>
          {skills.map(([name, detail], index) => (
            <div className="skillRow" key={name}>
              <span className="skillIndex">0{index + 1}</span><div><h3>{name}</h3><p>{detail}</p></div>
            </div>
          ))}
        </aside>
      </section>

      <section className="metrics shell" aria-label="Profile highlights">
        <div><strong>10+</strong><span>Projects built</span></div>
        <div><strong>01</strong><span>Published research</span></div>
        <div><strong>05</strong><span>Technical disciplines</span></div>
        <p>Karunya Institute of Technology and Sciences<br /><b>Computer Science &amp; Engineering</b></p>
      </section>

      <section className="work shell" id="work">
        <div className="sectionTitle"><div><span className="kicker">SELECTED WORK / 2024—2026</span><h2>Projects at the intersection<br />of intelligence and utility.</h2></div><p>A focused collection of research, machine-learning systems and production-minded applications.</p></div>
        <div className="projectGrid">
          {projects.map((project) => {
            const content = <><div className="projectTop"><span>{project.index}</span><span>{project.eyebrow}</span><span>{project.href ? "↗" : "—"}</span></div><div className="projectBody"><h3>{project.title}</h3><p>{project.description}</p></div><div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></>;
            return project.href ? <a className={`projectCard ${project.featured ? "featured" : ""}`} key={project.title} href={project.href} target="_blank" rel="noreferrer">{content}</a> : <article className={`projectCard ${project.featured ? "featured" : ""}`} key={project.title}>{content}</article>;
          })}
        </div>
      </section>

      <section className="about shell" id="about">
        <div><span className="kicker">PROFILE / JERLIN SERAPHINA</span><h2>Curious by nature.<br /><em>Rigorous by practice.</em></h2></div>
        <div className="aboutCopy"><p>I’m a Computer Science and Engineering student passionate about Artificial Intelligence, Machine Learning, Computer Vision and full-stack development.</p><p>I enjoy turning research ideas into useful, scalable software—from attention-enhanced object detection to real-time platforms. Through research, hackathons and hands-on building, I keep pushing toward technology that makes a measurable difference.</p></div>
      </section>

      <section className="more shell">
        <div className="sectionTitle compact"><div><span className="kicker">PROJECT ARCHIVE</span><h2>More experiments &amp; builds.</h2></div></div>
        <div className="projectList">{moreProjects.map(([name, type, href], i) => href ? <a key={name} href={href} target="_blank" rel="noreferrer"><span>0{i + 6}</span><b>{name}</b><small>{type}</small><em>↗</em></a> : <div key={name}><span>0{i + 6}</span><b>{name}</b><small>{type}</small><em>—</em></div>)}</div>
      </section>

      <footer className="footer">
        <div className="shell footerInner"><p className="signal"><span /> LET’S BUILD SOMETHING MEANINGFUL</p><h2>Have an ambitious idea?<br /><em>Let’s make it real.</em></h2><a className="primaryButton" href="https://github.com/D-Jerlin-Seraphina" target="_blank" rel="noreferrer">Start a conversation <span>↗</span></a><div className="footerBottom"><span>© 2026 D. Jerlin Seraphina</span><span>Machine Learning · AI · Full Stack</span><a href="#top">Back to top ↑</a></div></div>
      </footer>
    </main>
  );
}
