"use client";

import { motion } from "framer-motion";
import { Trophy, Users } from "lucide-react";

export default function Achievements() {
  const achievements = [
    "Received Innovative Thinking Award at The Kalyani School, Pune",
    "Named Best Student of Senior and Junior School at The Bishop's Co-ed School, Pune.",
    "Winner of Hack DLRC 2023 (India); Ranked in the Top 1% of Codingal HPE Code Battle 2024."
  ];

  const societies = [
    { name: "Member of the UWCS", detail: "(University of Warwick Computing Society)", period: "Sep 2025 - Jul 2027" },
    { name: "Member of the UWBC", detail: "(University of Warwick Badminton Club)", period: "Sep 2025 - Jul 2027" }
  ];

  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Achievements & <span className="text-[var(--color-accent)]">Societies</span>
          </h2>
          <div className="w-20 h-1 bg-[var(--color-accent-secondary)] rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-8 transition-transform duration-300"
          >
            <div className="flex items-center gap-4 mb-8">
              <Trophy className="w-8 h-8 text-[var(--color-accent)]" />
              <h3 className="text-2xl font-heading font-semibold">Key Achievements</h3>
            </div>
            <ul className="space-y-6">
              {achievements.map((item, index) => (
                <li key={index} className="flex gap-4">
                  <span className="text-[var(--color-accent-secondary)] mt-1">•</span>
                  <span className="text-foreground/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Societies */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-8 transition-transform duration-300"
          >
            <div className="flex items-center gap-4 mb-8">
              <Users className="w-8 h-8 text-[var(--color-accent)]" />
              <h3 className="text-2xl font-heading font-semibold">Societies and Clubs</h3>
            </div>
            <div className="space-y-6">
              {societies.map((soc, index) => (
                <div key={index} className="flex flex-col border-b border-[var(--color-glass-border)] pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-lg">{soc.name}</span>
                    <span className="text-sm font-medium text-[var(--color-accent-secondary)] whitespace-nowrap ml-4">{soc.period}</span>
                  </div>
                  <span className="text-foreground/60">{soc.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
