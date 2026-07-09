"use client";

import { motion } from "framer-motion";

export default function About() {
  const skills = [
    "Python", "Java", "C++", "JavaScript", "TypeScript", "Haskell",
    "HTML", "CSS", "React Native", "Expo", "Flask", "Node.js",
    "FastAPI", "Firebase", "MongoDB", "SQLAlchemy", "Github", "VS Code"
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            About <span className="text-[var(--color-accent)]">Me</span>
          </h2>
          <div className="w-20 h-1 bg-[var(--color-accent-secondary)] rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-lg text-foreground/80 leading-relaxed flex flex-col gap-6"
          >
            <p>
              I am a Second-year BSc Computer Science student at The University of Warwick. My journey in tech has driven me to continuously learn and adapt to modern technologies, ensuring I deliver state-of-the-art solutions that not only meet user needs but also wow them visually.
            </p>
            <p>
              My primary areas of interest include Artificial Intelligence, Machine Learning, Software Engineering, Automation and Cyber Security.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8"
          >
            <h3 className="text-2xl font-heading mb-6 font-semibold">Technologies I Use</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-background/50 border border-[var(--color-glass-border)] rounded-full text-sm font-medium text-[var(--color-accent)]">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
