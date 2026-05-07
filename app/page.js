"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Phone, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

const skills = [
  { category: "Frontend", items: ["HTML/CSS", "Tailwind CSS", "React", "Next.js", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "FastAPI", "Python", "REST APIs"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "Firebase"] },
  { category: "Concepts", items: ["JWT Auth", "Role-Based Auth", "OOP", "Responsive Design"] },
  { category: "Languages", items: ["JavaScript", "Python", "SQL"] },
  { category: "Dev Tools", items: ["Git", "Docker", "Vercel", "Railway", "VS Code"] },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

// Elegant chapter divider — number, title, thin rule
function ChapterDivider({ number, title }) {
  return (
    <motion.div {...fadeUp} className="chapter-divider">
      <span className="num">{number}</span>
      <h2 className="title">{title}</h2>
      <div className="rule" />
    </motion.div>
  );
}

export default function Home() {
  // Bento split: 1 featured + 2 medium + 3 small
  const featured = projects.find((p) => p.slug === "careai") || projects[0];
  const remaining = projects.filter((p) => p.slug !== featured.slug);
  const medium = remaining.slice(0, 2);
  const small = remaining.slice(2);

  return (
    <main className="relative">
      <Navbar />

      {/* ==========================
          HERO
          ========================== */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 md:pb-20 overflow-hidden bg-canvas">
        <div className="container-x relative w-full">
          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5 mb-12"
          >
            <span className="dot-forest animate-pulse" />
            <span className="text-xs tracking-widest uppercase text-ink-500">
              Available for work · Dhaka, Bangladesh
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="headline text-[14vw] md:text-[10vw] lg:text-[8.5rem] text-ink-900 mb-12 max-w-6xl"
          >
            Build. Ship.
            <br />
            <span className="italic text-forest-600 font-medium">Repeat.</span>
          </motion.h1>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-5xl mb-14"
          >
            <div className="md:col-span-1 hidden md:flex items-start pt-2">
              <ArrowRight size={18} className="text-forest-600" />
            </div>
            <p className="md:col-span-9 text-lg md:text-xl text-ink-700 leading-relaxed">
              I'm <span className="font-medium text-ink-900">Mamun</span> — a
              full-stack developer and final-year CS student at{" "}
              <span className="font-medium text-ink-900">BRAC University</span>.
              Building production apps with Next.js, FastAPI, and PostgreSQL.
              Currently shipping{" "}
              <span className="font-medium text-ink-900">CareAI</span> — an
              elderly monitoring platform with AI-powered health tracking.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-ink-900 hover:bg-forest-600 text-canvas text-sm font-medium rounded-full transition-colors"
            >
              <span>View selected work</span>
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </a>
            <a
              href="/Mamun_Resume.pdf"
              download
              className="group inline-flex items-center gap-2 px-6 py-3 border border-forest-600 text-forest-700 hover:bg-forest-600 hover:text-white text-sm font-medium rounded-full transition-colors"
            >
              <span>↓</span>
              <span>Download résumé</span>
            </a>
            <a
              href="#contact"
              className="text-sm text-ink-700 link-underline ml-2"
            >
              Or reach out directly →
            </a>
          </motion.div>
        </div>
      </section>

      {/* ==========================
          ABOUT — surface (white)
          ========================== */}
      <section id="about" className="relative bg-surface py-24 md:py-36">
        <div className="container-x">
          <ChapterDivider number="01" title="About" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
            {/* Photo column */}
            <div className="md:col-span-4">
              <div className="relative">
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-sage">
                  <img
                    src="/mamun.jpg"
                    alt="Mamun Molla"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle inner shadow ring */}
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-ink-900/5 pointer-events-none"
                  />
                </div>
                {/* Editorial caption — like a museum plaque */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="font-mono text-xs tracking-widest uppercase text-forest-600 font-medium">
                    M.M
                  </span>
                  <span className="flex-1 h-px bg-border" />
                  <span className="font-mono text-[11px] tracking-wider text-ink-500 uppercase">
                    Dhaka · 2024
                  </span>
                </div>
              </div>
            </div>

            {/* Content column */}
            <div className="md:col-span-8 max-w-2xl">
              <p className="headline text-3xl md:text-4xl text-ink-900 leading-snug mb-10 max-w-xl">
                Building things that{" "}
                <span className="italic text-forest-600">actually ship</span> —
                with calm, considered code.
              </p>
              <div className="space-y-5 text-ink-700 text-base md:text-lg leading-relaxed">
                <p>
                  Final-year Computer Science student at{" "}
                  <span className="font-medium text-ink-900">
                    BRAC University
                  </span>
                  , with hands-on experience building scalable web applications
                  using React, Next.js, Node.js, FastAPI, and PostgreSQL. Adept
                  at REST API design, JWT authentication, and AI service
                  integration.
                </p>
                <p>
                  Right now I'm deep in{" "}
                  <span className="font-medium text-ink-900">CareAI</span> — an
                  elderly monitoring platform with role-based dashboards
                  (patient, family, doctor), normalized PostgreSQL schema with
                  full audit trails, and integrated third-party AI services for
                  fall detection, medication verification, and Groq-powered LLM
                  features.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14 pt-10 border-t border-border">
                {[
                  { num: "06+", label: "Shipped projects" },
                  { num: "03+", label: "Years coding" },
                  { num: "02", label: "Languages" },
                  { num: "∞", label: "Cups of cha" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="headline text-3xl md:text-4xl text-forest-600 mb-1.5">
                      {stat.num}
                    </div>
                    <div className="text-xs uppercase tracking-widest text-ink-500">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================
          WORK — sage tinted, bento grid
          ========================== */}
      <section id="work" className="relative bg-sage py-24 md:py-36">
        <div className="container-x">
          <ChapterDivider number="02" title="Selected work" />

          <motion.div {...fadeUp} className="mb-16 md:mb-20 max-w-3xl">
            <p className="text-lg md:text-xl text-ink-700 leading-relaxed">
              Six projects shipped — all live, all open-source. From full-stack
              platforms to focused utilities.
            </p>
          </motion.div>

          <div className="space-y-6">
            {/* Featured (full width) */}
            <ProjectCard project={featured} index={0} size="featured" />

            {/* Medium row (2-col) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {medium.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  index={i + 1}
                  size="medium"
                />
              ))}
            </div>

            {/* Small row (3-col) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {small.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  index={i + 3}
                  size="small"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================
          SKILLS — white
          ========================== */}
      <section id="skills" className="relative bg-surface py-24 md:py-36">
        <div className="container-x">
          <ChapterDivider number="03" title="Toolkit" />

          <motion.div {...fadeUp} className="mb-16 max-w-3xl">
            <p className="text-lg md:text-xl text-ink-700 leading-relaxed">
              The stack I reach for — battle-tested in production across all
              shipped projects.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills.map((group) => (
              <div
                key={group.category}
                className="group p-7 border border-border rounded-lg hover:border-forest-600 hover:shadow-[0_8px_24px_-8px_rgba(47,91,62,0.12)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
                  <h3 className="text-base font-semibold text-ink-900">
                    {group.category}
                  </h3>
                  <span className="text-xs text-forest-600 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-ink-700"
                    >
                      <span className="dot-forest opacity-60 group-hover:opacity-100 transition-opacity" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==========================
          CONTACT — dark forest
          ========================== */}
      <section
        id="contact"
        className="relative py-24 md:py-36 bg-forest-900 text-canvas overflow-hidden"
      >
        {/* Subtle pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="container-x relative">
          {/* Custom dark divider */}
          <motion.div
            {...fadeUp}
            className="chapter-divider mb-16"
            style={{ alignItems: "baseline" }}
          >
            <span className="num" style={{ color: "var(--forest-soft)" }}>
              04
            </span>
            <h2 className="title" style={{ color: "var(--canvas)" }}>
              Let's talk
            </h2>
            <div
              className="rule"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
          </motion.div>

          <motion.div
            {...fadeUp}
            className="grid grid-cols-1 md:grid-cols-12 gap-10"
          >
            <div className="md:col-span-12">
              <h3 className="headline text-4xl md:text-6xl lg:text-7xl mb-8 leading-[1.05] max-w-4xl">
                Got something in mind?
                <br />
                <span className="italic text-forest-300 font-medium">
                  Let's build it.
                </span>
              </h3>
              <p className="text-base md:text-lg text-forest-100 max-w-2xl mb-12 leading-relaxed">
                Open to full-time roles, contract work, and side-project
                collaborations. Email is the fastest channel.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 max-w-3xl">
                <a
                  href="mailto:molla4mamun@gmail.com"
                  className="group flex items-center gap-3.5 hover:text-forest-300 transition-colors"
                >
                  <Mail size={18} className="text-forest-400" />
                  <span className="text-base md:text-lg link-underline">
                    molla4mamun@gmail.com
                  </span>
                </a>
                <a
                  href="tel:+8801778930553"
                  className="group flex items-center gap-3.5 hover:text-forest-300 transition-colors"
                >
                  <Phone size={18} className="text-forest-400" />
                  <span className="text-base md:text-lg link-underline">
                    +880 1778-930553
                  </span>
                </a>
                <a
                  href="https://github.com/mamun007molla"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 hover:text-forest-300 transition-colors"
                >
                  <Github size={18} className="text-forest-400" />
                  <span className="text-base md:text-lg link-underline">
                    @mamun007molla
                  </span>
                </a>
                <a
                  href="https://www.linkedin.com/in/md-mamun-molla-01a97b3a0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 hover:text-forest-300 transition-colors"
                >
                  <Linkedin size={18} className="text-forest-400" />
                  <span className="text-base md:text-lg link-underline">
                    LinkedIn
                  </span>
                </a>
                <div className="flex items-center gap-3.5 text-forest-100 sm:col-span-2">
                  <MapPin size={18} className="text-forest-400" />
                  <span className="text-base md:text-lg">
                    Dhaka, Bangladesh
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================
          FOOTER
          ========================== */}
      <footer className="bg-forest-900 text-forest-200 border-t border-forest-700">
        <div className="container-x py-7 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="dot-forest" />
            <span>
              © {new Date().getFullYear()} Mamun Molla. Designed in Dhaka.
            </span>
          </div>
          <div className="text-forest-300">
            Built with Next.js & Tailwind CSS.
          </div>
        </div>
      </footer>
    </main>
  );
}
