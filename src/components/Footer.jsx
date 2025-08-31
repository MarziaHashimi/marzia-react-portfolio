
// src/components/Footer.jsx
import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-6 text-center">
      <div className="flex justify-center gap-10 mb-3">
        <a
          href="https://github.com/MarziaHashimi"
          className="nav-link footer-icon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/marzia-hashimi-16581a251/"
          className="nav-link footer-icon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://x.com/marzia_hashimi2"
          className="nav-link footer-icon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTwitter />
        </a>
      </div>
      <p className="footer-para">© {new Date().getFullYear()} Mariza</p>
    </footer>
  );
}
