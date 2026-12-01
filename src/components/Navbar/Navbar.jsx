
import "./Navbar.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        Amit<span> Yadav</span>
      </div>

      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="navbar-social">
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

    </nav>
  );
};

export default Navbar;
