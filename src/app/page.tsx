"use client";

import { useState, useEffect } from "react";
// 1. Added 'Variants' to the import here
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Download,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import resumeData from "@/data/resume.json";

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  // Splash Screen Hook Simulation
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-slate-950 z-50"
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400"
            >
              VB
            </motion.div>
            {/* Smooth glowing loading progress */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "120px", opacity: 1 }}
              transition={{ duration: 1.4, ease: "circInOut" }}
              className="absolute -bottom-8 h-[2px] bg-gradient-to-r from-blue-500 to-teal-400 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.8)]"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // 2. Added ': Variants' type to tell TypeScript exactly what this is
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  // 3. Added ': Variants' here to fix the "spring" string error
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:px-8 space-y-32 overflow-hidden">
      {/* 1. HERO SECTION */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="min-h-[80vh] flex flex-col justify-center mt-12 relative z-10"
      >
        <motion.h2
          variants={fadeUp}
          className="text-blue-400 font-semibold tracking-wider uppercase mb-3 flex items-center gap-4"
        >
          <span className="w-8 h-[1px] bg-blue-400/50 inline-block"></span>
          {resumeData.basics.title}
        </motion.h2>

        <motion.h1
          variants={fadeUp}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 drop-shadow-sm leading-tight"
        >
          {resumeData.basics.name}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10 font-light"
        >
          {resumeData.basics.summary}
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
          <motion.a
            href="#experience"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(37,99,235,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 rounded-full bg-blue-600 text-white font-medium transition-colors hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
          >
            View Experience
          </motion.a>

          <motion.a
            href="/Vivek_Bagane_2_YOE_FullStackDevloper.pdf"
            download="Vivek_Bagane_2_YOE_FullStackDevloper.pdf"
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(255,255,255,0.1)",
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2 text-slate-200 cursor-pointer"
          >
            <Download size={18} />
            Download Resume
          </motion.a>
        </motion.div>
      </motion.section>

      {/* 2. EXPERIENCE SECTION */}
      <section id="experience" className="space-y-12">
        <motion.h3
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl md:text-4xl font-bold border-b border-white/10 pb-4 inline-block pr-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-8"
        >
          Experience
        </motion.h3>

        <div className="space-y-8">
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{
                y: -8,
                scale: 1.01,
                boxShadow: "0 20px 40px -20px rgba(56,189,248,0.15)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-blue-500/30 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-slate-100 mb-1">
                    {exp.role}
                  </h4>
                  <span className="text-blue-400 font-medium text-lg">
                    {exp.company}
                  </span>
                </div>
                <div className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-slate-300 text-sm mt-4 md:mt-0 font-mono shadow-inner">
                  {exp.dates}
                </div>
              </div>
              <ul className="space-y-4">
                {exp.bullets.map((bullet, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start text-slate-300 group"
                  >
                    <ChevronRight
                      className="min-w-5 text-blue-500 mr-3 mt-1 transition-transform group-hover:translate-x-1"
                      size={18}
                    />
                    <span className="leading-relaxed">{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. PROJECTS SECTION */}
      <section id="projects" className="space-y-12">
        <motion.h3
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold border-b border-white/10 pb-4 inline-block pr-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-8"
        >
          Key Projects
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resumeData.projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                type: "spring",
                stiffness: 200,
                damping: 20,
              }}
              whileHover={{
                y: -10,
                boxShadow: "0 20px 40px -20px rgba(56,189,248,0.2)",
              }}
              className="flex flex-col p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-blue-500/50 transition-colors relative overflow-hidden"
            >
              {/* Subtle gradient glow inside card on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-teal-500/0 group-hover:from-blue-500/5 transition-all duration-500 -z-10" />

              <h4 className="text-xl font-bold text-white mb-2">
                {proj.title}
              </h4>
              <p className="text-blue-400 font-medium text-sm mb-5">
                {proj.role}
              </p>
              <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">
                {proj.context}
              </p>

              <div className="space-y-3 mb-8 text-sm text-slate-300">
                {proj.bullets.slice(0, 3).map((b, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                    <p className="line-clamp-2 leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-white/10">
                {proj.stack.split(",").map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 bg-slate-800/50 border border-slate-700 rounded-md text-slate-300"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. SKILLS & EDUCATION */}
      <section id="skills" className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Skills */}
        <div className="space-y-8">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold border-b border-white/10 pb-4 inline-block pr-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-8"
          >
            Skills Structure
          </motion.h3>
          <div className="space-y-8">
            {Object.entries(resumeData.skills).map(([category, skills], i) => (
              <motion.div
                key={category}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={fadeUp}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "rgba(59, 130, 246, 0.2)",
                        borderColor: "rgba(59, 130, 246, 0.5)",
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-500/5 text-blue-200 text-sm border border-blue-500/10 cursor-default transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Certs */}
        <div className="space-y-8">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold border-b border-white/10 pb-4 inline-block pr-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300 mb-8"
          >
            Education & Certifications
          </motion.h3>

          <div className="space-y-6">
            <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-0">
              Education
            </h4>
            {resumeData.education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="p-5 rounded-xl bg-white/5 border border-white/10 border-l-2 border-l-blue-500"
              >
                <p className="text-slate-200 text-sm font-medium leading-relaxed">
                  {edu}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6 pt-4">
            <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-4">
              Certifications
            </h4>
            {resumeData.certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="p-5 rounded-xl bg-white/5 border border-white/10 border-l-2 border-l-teal-500"
              >
                <p className="text-slate-200 text-sm leading-relaxed">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOOTER / CONTACT */}
      <motion.footer
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="pt-12 pb-24 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10"
      >
        <div className="space-y-3 text-center md:text-left text-slate-400">
          <motion.p
            whileHover={{ x: 5, color: "#93c5fd" }}
            className="flex items-center gap-3 justify-center md:justify-start transition-colors cursor-pointer"
          >
            <Mail size={18} className="text-blue-500" />{" "}
            {resumeData.basics.email}
          </motion.p>
          <motion.p
            whileHover={{ x: 5, color: "#93c5fd" }}
            className="flex items-center gap-3 justify-center md:justify-start transition-colors cursor-pointer"
          >
            <Phone size={18} className="text-blue-500" />{" "}
            {resumeData.basics.phone}
          </motion.p>
          <motion.p
            whileHover={{ x: 5, color: "#93c5fd" }}
            className="flex items-center gap-3 justify-center md:justify-start transition-colors cursor-pointer"
          >
            <MapPin size={18} className="text-blue-500" />{" "}
            {resumeData.basics.location}
          </motion.p>
        </div>

        <div className="flex gap-6">
          <motion.a
            href={`https://${resumeData.basics.links.LinkedIn}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn Profile"
            whileHover={{
              y: -5,
              scale: 1.1,
              backgroundColor: "#2563eb",
              boxShadow: "0 10px 20px -10px rgba(37,99,235,0.8)",
            }}
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-full bg-white/5 border border-white/10 text-white transition-colors"
          >
            <Linkedin size={22} />
          </motion.a>
          <motion.a
            href={resumeData.basics.links.GitHub}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub Profile"
            whileHover={{
              y: -5,
              scale: 1.1,
              backgroundColor: "#334155",
              boxShadow: "0 10px 20px -10px rgba(255,255,255,0.2)",
            }}
            whileTap={{ scale: 0.9 }}
            className="p-4 rounded-full bg-white/5 border border-white/10 text-white transition-colors"
          >
            <Github size={22} />
          </motion.a>
        </div>
      </motion.footer>
    </div>
  );
}
