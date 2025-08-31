//src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Profile from "./components/Profile";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Feedback from "./components/Feedback"; 
import Contact from "./components/Contact"; 
import Footer from "./components/Footer";

// Simple NotFound page
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-lg mt-2">Page not found</p>
    </div>
  );
}

// Home page content
function Home() {
  return (
    <>
      <Header message="Welcome to my portfolio! Excited to share my work with you." />
      <Profile
        photo="assets/profile.jpg"
        title="Frontend Developer"
        bio="I am passionate about building user-friendly web applications and continuously learning modern technologies."
      />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

