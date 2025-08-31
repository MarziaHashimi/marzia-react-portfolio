// src/components/Skills.jsx
import React from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { name: "React", level: "Intermediate", icon: "⚛️" },
    { name: "JavaScript", level: "Intermediate", icon: "📜" },
    { name: "HTML & CSS", level: "Advanced", icon: "🎨" },
    { name: "Tailwind CSS", level: "Intermediate", icon: "💨" },
    { name: "Git & GitHub", level: "Intermediate", icon: "🌍" },
    { name: "Problem Solving", level: "Strong", icon: "🧩" },
  ];

  return (
    <section
      id="skills"
      className="skills-section py-16 text-center bg-[var(--bg)] text-[var(--text)]"
    >
      <h2 className="text-3xl font-bold mb-10">My Skills</h2>

      <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="p-6 rounded-2xl shadow-md bg-[var(--light)] hover:shadow-xl 
                      transform hover:-translate-y-2 transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotate: "-1deg" }}
          >
            <div className="text-5xl mb-4">{skill.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-[var(--primary-dark)]">
              {skill.name}
            </h3>
            <p className="text-[var(--muted)]">{skill.level}</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
              <div
                className="h-2.5 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
                style={{
                  width:
                    skill.level === "Advanced"
                      ? "90%"
                      : skill.level === "Intermediate"
                      ? "70%"
                      : "50%",
                }}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
