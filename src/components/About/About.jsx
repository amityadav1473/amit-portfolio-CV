

import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaUserTie,
  FaMapMarkerAlt,
  FaEnvelope
} from "react-icons/fa";

import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">

      <div className="about-container">

        {/* Section Heading */}
        <div className="about-heading">
          <span>ABOUT ME</span>
          <h2>Who <span>I Am</span></h2>
          <p>
            A little introduction about my journey and skills.
          </p>
        </div>

        <div className="about-grid">

          {/* Left Side */}
          <div className="about-left">

            <h3>
              I'm Amit Yadav,
              <span> MERN Stack Developer</span>
            </h3>

            <p className="about-description">
              I am a passionate web developer from Aligarh,
              Uttar Pradesh. I have completed my MCA from
              Mangalayatan University in June 2026.
            </p>

            <p className="about-description">
              I enjoy building responsive and user-friendly
              web applications using React.js, Node.js,
              Express.js and MongoDB.
            </p>

            <p className="about-description">
              I am looking for an opportunity as a fresher
              where I can improve my technical skills,
              learn from experienced developers and
              contribute to real-world projects.
            </p>

            {/* Personal Information */}
            <div className="about-details">

              <div className="about-detail">
                <FaUserTie />
                <div>
                  <span>Name</span>
                  <h4>Amit Yadav</h4>
                </div>
              </div>

              <div className="about-detail">
                <FaMapMarkerAlt />
                <div>
                  <span>Location</span>
                  <h4>Aligarh, Uttar Pradesh</h4>
                </div>
              </div>

              <div className="about-detail">
                <FaGraduationCap />
                <div>
                  <span>Education</span>
                  <h4>MCA - Completed 2026</h4>
                </div>
              </div>

              <div className="about-detail">
                <FaEnvelope />
                <div>
                  <span>Email</span>
                  <h4>amityadav081440@gmail.com</h4>
                </div>
              </div>

            </div>

            <a href="#contact" className="about-btn">
              Let's Connect
            </a>

          </div>

          {/* Right Side */}
          <div className="about-right">

            <div className="about-card">

              <div className="about-card-icon">
                <FaLaptopCode />
              </div>

              <h3>My Developer Journey</h3>

              <p>
                Focused on creating modern, responsive
                and user-friendly web applications.
              </p>

              <div className="about-card-line"></div>

              <div className="about-stats">

                <div>
                  <h2>4+</h2>
                  <p>Projects</p>
                </div>

                <div>
                  <h2>8+</h2>
                  <p>Technologies</p>
                </div>

              </div>

            </div>

            <div className="about-focus">

              <h3>
                <FaCode /> My Technical Focus
              </h3>

              <div className="focus-tags">
                <span>React.js</span>
                <span>JavaScript</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
                <span>MySQL</span>
                <span>HTML & CSS</span>
                <span>Git & GitHub</span>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
};

export default About;
