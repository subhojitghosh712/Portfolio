"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    const form = e.target as HTMLFormElement;
    form.reset();
  };

  return (
    <section id="contact" className="py-24 relative bg-background/50">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Get In <span className="text-[var(--color-accent)]">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-[var(--color-accent-secondary)] rounded-full" />
          <p className="text-lg text-foreground/70 mt-6 max-w-2xl">
            Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 md:p-12 text-left"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold text-foreground/80">Your Name</label>
              <input type="text" id="name" required className="w-full bg-background/50 border border-[var(--color-glass-border)] rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-[var(--color-accent)] transition-colors" placeholder="John Doe" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-semibold text-foreground/80">Your Email</label>
              <input type="email" id="email" required className="w-full bg-background/50 border border-[var(--color-glass-border)] rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-[var(--color-accent)] transition-colors" placeholder="john@example.com" />
            </div>
          </div>
          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="message" className="text-sm font-semibold text-foreground/80">Your Message</label>
            <textarea id="message" rows={5} required className="w-full bg-background/50 border border-[var(--color-glass-border)] rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none" placeholder="Hello Subhojit, I'd like to talk about..." />
          </div>
          
          <motion.button 
            type="submit" 
            whileHover={!isSubmitted ? { scale: 1.05 } : {}}
            whileTap={!isSubmitted ? { scale: 0.95 } : {}}
            disabled={isSubmitted}
            className={`w-full flex items-center justify-center gap-2 py-4 rounded-lg font-bold text-lg transition-colors group ${
              isSubmitted 
                ? "bg-[var(--color-accent)] text-foreground cursor-not-allowed" 
                : "bg-foreground text-background hover:bg-[var(--color-accent)]"
            }`}
          >
            {isSubmitted ? "Message Sent!" : "Send Message"}
            {!isSubmitted && <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
