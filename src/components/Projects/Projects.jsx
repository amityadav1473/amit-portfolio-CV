

import {
  FaGithub,
  FaExternalLinkAlt,
  
} from "react-icons/fa";

import "./Projects.css";

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio website showcasing my skills, projects and professional information.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://amityadav1473.github.io/My-Personal-Portfolio/",
    github: "https://github.com/amityadav1473/My-Personal-Portfolio"
  },
  {
    title: "E-commerce Website",
    description:
      "A modern React-based e-commerce website with responsive design and smooth navigation. Currently under development.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    technologies: ["React.js", "JavaScript", "Node.js", "MongoDB", "Express.js", "React Router"],
    live: "https://ak-hire-job.vercel.app/",
    github: "https://github.com/amityadav1473/AKHire-Job"
  },
  {
    title: "Weather App",
    description:
      "A responsive weather application developed using HTML, CSS and JavaScript.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=900",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://amityadav1473.github.io/Weather-App/",
    github: "https://github.com/amityadav1473/Weather-App"
  },
  {
    title: "Calculator App",
    description:
      "A simple calculator application that performs basic mathematical operations.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://amityadav1473.github.io/calculator-app/",
    github: "https://github.com/amityadav1473/calculator-app"
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-subtitle">
            MY WORK
          </span>

          <h2>
            My <span>Projects</span>
          </h2>

          <p>
            Here are some projects I have created
            using modern web technologies.
          </p>
        </div>

        <div className="project-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                />
              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>

                <div className="project-buttons">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-btn"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-btn"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
