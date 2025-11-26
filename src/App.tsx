import { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 transition-colors">

        {/* NAVBAR */}
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur bg-white/70 dark:bg-black/40 border-b border-gray-200/30 dark:border-gray-800/40">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-tight">Siulppe King</h1>
            <div className="flex items-center gap-6">
              <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</a>
              <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Skills</a>
              <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Projects</a>
              <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Contact</a>
              <button onClick={() => setDark(!dark)} className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:scale-110 transition">
                {dark ? "🌞" : "🌙"}
              </button>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section className="pt-32 pb-24 max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            Freelance Developer <br />
            <span className="text-blue-600 dark:text-blue-400">Building Modern Experiences</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-lg max-w-2xl mx-auto mb-10 text-gray-600 dark:text-gray-300"
          >
            I build fast, responsive, and modern web applications using React, TypeScript, TailwindCSS, and more.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            href="#projects"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-medium transition"
          >
            View My Work
          </motion.a>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg max-w-3xl">
            I'm a freelance developer specializing in building clean, modern and high‑performance digital experiences.
            I focus on frontend development but can also integrate full‑stack tools when needed.
          </p>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-24 max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-10">Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {["React", "TypeScript", "TailwindCSS", "Node.js", "Git", "Vite", "REST APIs", "UI/UX"].map(
              (skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="p-6 rounded-xl bg-gray-100 dark:bg-gray-900"
                >
                  {skill}
                </motion.div>
              )
            )}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12">Projects</h3>

          <div className="grid md:grid-cols-2 gap-10">
            {[1, 2].map((p) => (
              <motion.div
                key={p}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden shadow-xl bg-gray-100 dark:bg-gray-900"
              >
                <div className="h-60 bg-gray-300 dark:bg-gray-800 flex items-center justify-center text-2xl">
                  Mockup / Screenshot {p}
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2">Project {p}</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    A modern web application built with React + TypeScript + Tailwind.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">Let's Work Together</h3>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-8">
            Need a modern website or web application? I'm available for freelance work.
          </p>

          <a
            href="mailto:siulppe@example.com"
            className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg inline-block transition"
          >
            Contact Me
          </a>
        </section>

        {/* FOOTER */}
        <footer className="py-10 text-center text-gray-500 dark:text-gray-400 text-sm">
          © {new Date().getFullYear()} Siulppe King · Freelance Developer
        </footer>

      </div>
    </div>
  );
}
