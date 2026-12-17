
import Contact from "./Contact";
import "./App.css";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git",
    "GitHub",
    "Responsive Design",
  ];

  const projects = [
    {
      number: "01",
      title: "Portfolio Website",
      description:
        "A responsive personal website to introduce myself, showcase my skills, and present my work.",
      technologies: ["React", "Tailwind CSS"],
    },
    {
      number: "02",
      title: "E-commerce UI",
      description:
        "A clean shopping interface featuring product cards, categories, and a modern layout.",
      technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
      number: "03",
      title: "Smart Plant Care",
      description:
        "A concept for helping users monitor plant care needs using sensor data and intelligent insights.",
      technologies: ["React", "IoT", "Python"],
    },
  ];

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Livedha<span>.</span>
        </a>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main>
        {/* Home Section */}
        <section id="home">
          <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Livedha Shri.</span>
          </h1>

          <h2>React Developer in the making</h2>

          <p>
            I'm learning to build interactive, responsive, and
            user-friendly web experiences. I enjoy turning ideas
            into websites and improving my skills one project at
            a time.
          </p>

          <div className="hero-buttons">
            <a href="#projects">Explore my work →</a>
            <a href="#contact" className="secondary-button">
              Contact me
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <p className="eyebrow">GET TO KNOW ME</p>

          <h2>About Me</h2>

          <p>
            I'm a student and aspiring frontend developer
            developing my skills in HTML, CSS, JavaScript,
            and React.
          </p>

          <p>
            I'm currently learning how to create reusable
            components, work with props, and build responsive
            user interfaces. My goal is to become a confident
            developer by practising and building real projects.
          </p>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <p className="eyebrow">WHAT I WORK WITH</p>

          <h2>My Skills</h2>

          <p>
            Technologies and tools I'm learning and practising.
          </p>

          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects">
          <p className="eyebrow">THINGS I'VE WORKED ON</p>

          <h2>Featured Projects</h2>

          <p>
            A selection of practice projects and ideas from my
            development journey.
          </p>

          <div
            className="project-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "24px",
            }}
          >
            {projects.map((project) => (
              <div className="project-card" key={project.number}>
                <div className="project-number">
                  {project.number}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <Contact />
      </main>

      {/* Footer */}
      <footer>
        <p>
          © {new Date().getFullYear()} Livedha Shri. Built with
          React.
        </p>
      </footer>
    </>
  );
}

export default App;
