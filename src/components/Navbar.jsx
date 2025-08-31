// src/components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, User, Hammer, Folder, Mail, MessageSquare } from "lucide-react";

export default function Navbar() {
  const linkClasses = ({ isActive }) =>
    `flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition duration-200`;

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white shadow-lg px-4 py-2 rounded-2xl flex gap-6 z-50">
      {/* Home */}
      <NavLink to="/" className={linkClasses}>
        <Home className="w-6 h-6" />
        <span className="text-sm block">Home</span>
      </NavLink>

      {/* About */}
      <NavLink to="/about" className={linkClasses}>
        <User className="w-6 h-6" />
        <span className="text-sm opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition duration-300 ease-in-out">
          About
        </span>
      </NavLink>

      {/* Skills */}
      <NavLink to="/skills" className={linkClasses}>
        <Hammer className="w-6 h-6" />
        <span className="text-sm opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition duration-300 ease-in-out">
          Skills
        </span>
      </NavLink>

      {/* Projects */}
      <NavLink to="/projects" className={linkClasses}>
        <Folder className="w-6 h-6" />
        <span className="text-sm opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition duration-300 ease-in-out">
          Projects
        </span>
      </NavLink>

      {/* Contact */}
      <NavLink to="/contact" className={linkClasses}>
        <Mail className="w-6 h-6" />
        <span className="text-sm opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition duration-300 ease-in-out">
          Contact
        </span>
      </NavLink>

      {/* Feedback */}
      <NavLink to="/feedback" className={linkClasses}>
        <MessageSquare className="w-6 h-6" />
        <span className="text-sm opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition duration-300 ease-in-out">
          Feedback
        </span>
      </NavLink>
    </nav>
  );
}

// I need this: Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
// npm run dev
