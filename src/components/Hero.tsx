"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--color-accent-secondary)]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <p className="text-[var(--color-accent)] tracking-widest uppercase text-sm font-semibold">Hello, I'm</p>
          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
            Subhojit Ghosh
          </h1>
          <h2 className="text-3xl md:text-4xl text-foreground/60 font-heading">
            I Build <span className="text-gradient">Intelligent Solutions.</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-lg mt-4 leading-relaxed">
            Second-year BSc Computer Science student at The University of Warwick with a passion for building sleek, performant, and highly interactive software applications to solve real world problems using innovative technologies.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <motion.a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-foreground text-background rounded-full font-medium transition-colors hover:bg-[var(--color-accent)]"
            >
              Download CV
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 glass-panel rounded-full font-medium hover:bg-[var(--color-glass-border)] transition-colors"
            >
              Contact Me
            </motion.a>
          </div>

          <div className="flex flex-wrap gap-6 mt-8">
            <a href="https://github.com/subhojitghosh712" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-foreground/80 hover:text-[var(--color-accent)] transition-colors font-medium">
              <GithubIcon className="w-6 h-6" />
              GitHub
            </a>
            <a href="https://linkedin.com/in/ghoshsubhojit" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-foreground/80 hover:text-[var(--color-accent)] transition-colors font-medium">
              <LinkedinIcon className="w-6 h-6" />
              LinkedIn
            </a>
            <a href="mailto:Subhojit.Ghosh@warwick.ac.uk" className="flex items-center gap-2 text-foreground/80 hover:text-[var(--color-accent)] transition-colors font-medium">
              <Mail className="w-6 h-6" />
              Email
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
          className="relative hidden lg:flex justify-center items-center"
        >
          <div className="relative w-80 h-80 rounded-full overflow-hidden glass-panel p-2 shadow-[0_0_50px_rgba(6,182,212,0.3)] hover:shadow-[0_0_80px_rgba(6,182,212,0.6)] transition-shadow duration-500">
            <img src="/pic.jpg" alt="Subhojit Ghosh" className="w-full h-full object-cover rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
