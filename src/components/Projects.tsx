"use client";

import { motion } from "framer-motion";
import { GithubIcon } from "@/components/icons";

export default function Projects() {
  const projects = [
    {
      title: "Stock Price Predictor",
      description: "A full-stack Machine Learning dashboard to predict stock movements across multiple time horizons. Developed an ensemble of Random Forest and XGBoost models using 30+ engineered technical indicators.",
      tech: ["Python", "FastAPI", "HTML / CSS", "JavaScript"],
      image: "linear-gradient(135deg, #FF6B6B, #556270)",
      links: { live: "#", github: "https://github.com/subhojitghosh712/Stock-Price-Predictor" }
    },
    {
      title: "Bill Splitter Deluxe",
      description: "An Expense-Sharing Platform with secure authentication, receipt uploads, and debt verification. Implemented email notifications, multi-currency support, admin tools, and a responsive dashboard.",
      tech: ["Flask", "Python", "SQL", "HTML / CSS", "JavaScript"],
      image: "linear-gradient(135deg, #4facfe, #00f2fe)",
      links: { live: "#", github: "https://github.com/subhojitghosh712/Bill-Splitter-Deluxe" }
    },
    {
      title: "CrediWise",
      description: "A Financial Literacy App featuring credit score simulation, loan tracking, and investment calculators. Integrated an AI-powered financial advisor with learning modules and quizzes to improve financial awareness.",
      tech: ["TypeScript", "React Native", "Expo", "AsyncStorage"],
      image: "linear-gradient(135deg, #43e97b, #38f9d7)",
      links: { live: "#", github: "https://github.com/subhojitghosh712/CrediWise" }
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 mb-16 text-center lg:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Portfolio <span className="text-[var(--color-accent)]">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-accent-secondary)] to-[var(--color-accent)] rounded-full mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-panel overflow-hidden group flex flex-col h-full rounded-2xl"
            >
              <div
                className="h-48 w-full relative overflow-hidden shrink-0"
                style={{ background: project.image }}
              >
                <div className="absolute inset-0 bg-[var(--color-background)]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.links.github}
                    className="p-3 bg-[var(--color-background)] text-foreground rounded-full transition-transform"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold font-heading mb-3">{project.title}</h3>
                <p className="text-foreground/70 mb-6 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-semibold px-2 py-1 bg-[var(--color-glass-border)] rounded-md text-[var(--color-accent)]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
