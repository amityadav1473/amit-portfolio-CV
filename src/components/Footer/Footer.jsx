

import {
  FaGithub,
  FaLinkedin,
  FaArrowUp
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          Amit <span>Yadav</span>
          <p>MERN Stack Developer</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <a
            href="https://github.com/amityadav1473"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/amit-yadav-8a6822322/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Amit Yadav.
          All Rights Reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to Top <FaArrowUp />
        </a>
      </div>

    </footer>
  );
};

export default Footer;
