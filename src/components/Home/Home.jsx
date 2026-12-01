
import "./Home.css";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";

const Home = () => {
  return (
    <section className="home" id="home">

      <div className="home-content">

        <p className="home-subtitle">
          HELLO, I'M
        </p>

        <h1>
          Amit <span>Yadav</span>
        </h1>

        <h2>
          MERN Stack Developer
        </h2>

        <p className="home-description">
          I am a passionate MERN Stack Developer from Aligarh,
          Uttar Pradesh. I build responsive and user-friendly
          web applications using React.js, Node.js, Express.js
          and MongoDB.
        </p>

        <div className="home-buttons">

          <a href="#projects" className="btn-primary">
            View My Projects <FaArrowRight />
          </a>

          <a
            href="public/assets/amit MERN STACK DEVELOPER-2.pdf"
            className="btn-secondary"
            download="amit MERN STACK DEVELOPER-2.pdf"
          >
            Download Resume <FaDownload />
          </a>

        </div>

        <div className="home-social">

          <a
            href="https://github.com/amityadav1473"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/amit-yadav-8a6822322/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="home-image">

        <div className="home-image-circle">
          <img src="public/assets/Amityadav.png"
           
            alt="Amit Yadav"
          />
        </div>

        <div className="home-image-text">
          <h3>Full Stack Developer</h3>
          <p>Building ideas into reality</p>
        </div>

      </div>

    </section>
  );
};

export default Home;
