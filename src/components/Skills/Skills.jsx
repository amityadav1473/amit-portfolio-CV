

import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools
} from "react-icons/fa";

import "./Skills.css";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <FaCode />,
    description: "Building responsive and user-friendly interfaces.",
    skills: [
      {
        name: "HTML5",
        detail: "Used to create the structure and content of web pages."
      },
      {
        name: "CSS3",
        detail: "Used to style websites with layouts, colors and responsive designs."
      },
      {
        name: "JavaScript ES6",
        detail: "Used to add dynamic functionality and interactive features."
      },
      {
        name: "React.js",
        detail: "Used to build reusable components and interactive user interfaces."
      }
    ]
  },
  {
    title: "Backend Development",
    icon: <FaServer />,
    description: "Developing server-side logic and APIs.",
    skills: [
      {
        name: "Node.js",
        detail: "Used to run JavaScript on the server side."
      },
      {
        name: "Express.js",
        detail: "Used to create backend routes, middleware and APIs."
      },
      {
        name: "REST APIs",
        detail: "Used to exchange data between frontend and backend."
      },
      {
        name: "Authentication",
        detail: "Understanding user login, signup and access verification."
      }
    ]
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    description: "Storing, managing and retrieving application data.",
    skills: [
      {
        name: "MongoDB",
        detail: "A NoSQL database used to store data in document format."
      },
      {
        name: "Mongoose",
        detail: "Used to define schemas and interact with MongoDB in Node.js."
      },
      {
        name: "MySQL",
        detail: "A relational database used to store and manage structured data."
      }
    ]
  },
  {
    title: "Tools & Technologies",
    icon: <FaTools />,
    description: "Tools used for development and testing.",
    skills: [
      {
        name: "Git",
        detail: "Used to track code changes and manage versions."
      },
      {
        name: "GitHub",
        detail: "Used to host code repositories and manage projects."
      },
      {
        name: "VS Code",
        detail: "My code editor for writing and managing projects."
      },
      {
        name: "Postman",
        detail: "Used to test API requests and check server responses."
      }
    ]
  }
];

const Skills = () => {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <span>WHAT I KNOW</span>
          <h2>My Technical <span>Skills</span></h2>
          <p>
            Technologies and tools I use to build
            modern web applications.
          </p>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category, index) => (
            <div className="skill-category" key={index}>

              <div className="skill-category-heading">

                <div className="skill-category-icon">
                  {category.icon}
                </div>

                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>

              </div>

              <div className="skill-list">

                {category.skills.map((skill, skillIndex) => (
                  <div className="skill-item" key={skillIndex}>

                    <h4>{skill.name}</h4>

                    <p>{skill.detail}</p>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;
