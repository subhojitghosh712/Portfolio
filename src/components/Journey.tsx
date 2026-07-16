"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

export default function Journey() {
  const educations = [
    {
      institution: "University of Warwick",
      location: "Coventry, UK",
      degree: "Bachelor of Science (with Honours) in Computer Science",
      grade: "1st Year -  71.1 %  (First Class)",
      period: "Sep 2025 - Jul 2028",
    },
    {
      institution: "The Kalyani School",
      location: "Pune, India",
      degree: "CBSE Grade 12",
      grade: "95% overall (100% in Computer Science)",
      period: "Apr 2023 - Mar 2025",
    },
    {
      institution: "The Bishop's School",
      location: "Pune, India",
      degree: "ICSE Grade 10",
      grade: "99% overall (100% in Computer Science)",
      period: "Apr 2010 - Mar 2023",
    }
  ];

  const experiences = [
    {
      role: "Software Engineering Intern",
      company: "Reliance Jio (Mumbai, India)",
      period: "Jul 2026 - Sep 2026",
      description: "Developed and evaluated AI Agents within the RAN Playground environment for telecommunications. Applied Machine Learning and Software Engineering principles to network automation challenges.",
    },
    {
      role: "Technology Developer Discovery Programme",
      company: "Barclays (London, UK)",
      period: "Apr 2026",
      description: "Explored the Technologies and Financial Infrastructure underpinning Global Banking operations. Progressed through Barclays' assessment process, including a Final-Stage Interview at their headquarters.",
    },
    {
      role: "CSRBOX SkillsBuild Programme",
      company: "IBM (Pune, India)",
      period: "Jun 2024",
      description: "Designed AI Chatbot workflows with mentors, enhancing Analytical, Communication and Teamwork skills. Explored Sustainability-driven tech solutions, fostering Innovation and Entrepreneurship.",
    }
  ];

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[var(--color-accent)]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-[var(--color-accent-secondary)]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            My <span className="text-[var(--color-accent)]">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-accent-secondary)] to-[var(--color-accent)] rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <Briefcase className="w-8 h-8 text-[var(--color-accent)]" />
              <h3 className="text-3xl font-heading font-bold text-gradient">Experience</h3>
            </div>
            <div className="flex flex-col gap-8 border-l border-[var(--color-glass-border)] ml-4 pl-8 relative">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                  className="relative group"
                >
                  <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[var(--color-background)] border-2 border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:shadow-[0_0_15px_var(--color-accent)] transition-all duration-300" />
                  <div className="glass-panel p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover:bg-[var(--color-accent)]/10 transition-colors duration-500" />
                    <span className="text-xs font-bold tracking-wider text-[var(--color-accent-secondary)] uppercase mb-2 block">{exp.period}</span>
                    <h4 className="text-xl font-bold font-heading mb-1">{exp.role}</h4>
                    <h5 className="text-sm font-medium text-foreground/70 mb-4">{exp.company}</h5>
                    <p className="text-sm text-foreground/80 leading-relaxed">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <GraduationCap className="w-8 h-8 text-[var(--color-accent-secondary)]" />
              <h3 className="text-3xl font-heading font-bold text-gradient">Education</h3>
            </div>
            <div className="flex flex-col gap-8 border-l border-[var(--color-glass-border)] ml-4 pl-8 relative">
              {educations.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
                  className="relative group"
                >
                  <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[var(--color-background)] border-2 border-[var(--color-accent-secondary)] group-hover:bg-[var(--color-accent-secondary)] group-hover:shadow-[0_0_15px_var(--color-accent-secondary)] transition-all duration-300" />
                  <div className="glass-panel p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover:bg-[var(--color-accent-secondary)]/10 transition-colors duration-500" />
                    <span className="text-xs font-bold tracking-wider text-[var(--color-accent)] uppercase mb-2 block">{edu.period} | {edu.location}</span>
                    <h4 className="text-xl font-bold font-heading mb-1">{edu.institution}</h4>
                    <h5 className="text-sm font-medium text-foreground/70 mb-2">{edu.degree}</h5>
                    <p className="text-sm text-foreground/60 font-medium">{edu.grade}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
