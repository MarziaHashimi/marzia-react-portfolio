// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { Sun, Moon, Waves } from "lucide-react";

export default function Header({ message }) {
  const quotes = [
    "Code is like humor. When you have to explain it, it’s bad.",
    "First, solve the problem. Then, write the code.",
    "Experience is the name everyone gives to their mistakes.",
    "Don’t comment bad code — rewrite it."
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);
  const [theme, setTheme] = useState("light");
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    // change quote every 5 seconds
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const applyTheme = (t) => {
    setTheme(t);
    localStorage.setItem("theme", t);
    document.documentElement.setAttribute("data-theme", t);
    setShowOptions(false);
  };

  const getEmoji = (t) => {
    const iconProps = { className: "w-6 h-6" };
    if (t === "light") return <Sun {...iconProps} />;
    if (t === "dark") return <Moon {...iconProps} />;
    if (t === "ocean") return <Waves {...iconProps} />;
  };

  return (
    <header id="home" className="header-section">
      <div className="theme-switcher">
        <button
          className="theme-emoji main"
          onClick={() => setShowOptions(!showOptions)}
          title={`${theme.charAt(0).toUpperCase() + theme.slice(1)} mode`}
        >
          {getEmoji(theme)}
        </button>

        <div className={`theme-options ${showOptions ? "open" : ""}`}>
          {["light", "dark", "ocean"]
            .filter((t) => t !== theme)
            .map((t) => (
              <button
                key={t}
                className="theme-emoji"
                onClick={() => applyTheme(t)}
                title={`Switch to ${t.charAt(0).toUpperCase() + t.slice(1)} mode`}
              >
                {getEmoji(t)}
              </button>
            ))}
        </div>
      </div>

      <h1 className="fade-slide">{`Marzia Hashimi`}</h1>
      <p className="pulse">{message}</p>
      <p className="quote slide-up">💡 {quotes[quoteIndex]}</p>
    </header>
  );
}

