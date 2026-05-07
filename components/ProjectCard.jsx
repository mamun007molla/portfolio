"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

export default function ProjectCard({ project, index, size = "medium" }) {
  const number = String(index + 1).padStart(2, "0");

  // ============ FEATURED ============
  if (size === "featured") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="project-card-premium p-8 md:p-12 lg:p-14"
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-10">
          <span className="font-mono text-xs tracking-widest text-ink-500 uppercase">
            Project {number}
          </span>
          <div className="flex items-center gap-3">
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-forest-700">
                <span className="dot-forest" /> Featured
              </span>
            )}
            <span className="font-mono text-xs text-ink-500">{project.year}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: title & description */}
          <div className="lg:col-span-7">
            <h3 className="headline text-4xl md:text-6xl lg:text-7xl text-ink-900 mb-4">
              {project.title}
            </h3>
            <p className="text-base md:text-lg text-forest-700 italic mb-7 font-light">
              {project.tagline}
            </p>
            <p className="text-base md:text-lg text-ink-700 leading-relaxed mb-8 max-w-xl">
              {project.summary}
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href={`/projects/${project.slug}`}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-ink-900 hover:bg-forest-600 text-white text-sm font-medium rounded-full transition-colors"
              >
                <span>Read case study</span>
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
              {project.links.live && project.links.live !== "#" && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink-700 hover:text-forest-600 link-underline transition-colors"
                >
                  <ExternalLink size={14} /> Live demo
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink-700 hover:text-forest-600 link-underline transition-colors"
                >
                  <Github size={14} /> Source
                </a>
              )}
            </div>
          </div>

          {/* Right: highlights + tech */}
          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-12">
            <div className="mb-8">
              <p className="eyebrow mb-5">Key features</p>
              <ul className="space-y-4">
                {project.highlights.slice(0, 4).map((h, i) => (
                  <li key={i} className="flex gap-3.5 text-sm text-ink-700">
                    <span className="dot-forest mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-3">Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  // ============ MEDIUM ============
  if (size === "medium") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        className="project-card-premium p-7 md:p-9 flex flex-col h-full"
      >
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-[11px] tracking-widest text-ink-500 uppercase">
            Project {number}
          </span>
          <span className="font-mono text-xs text-ink-500">{project.year}</span>
        </div>

        <h3 className="headline text-3xl md:text-4xl text-ink-900 mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-forest-700 italic mb-5 font-light">
          {project.tagline}
        </p>
        <p className="text-sm text-ink-700 leading-relaxed mb-6 flex-1">
          {project.summary}
        </p>

        <ul className="space-y-2.5 mb-6">
          {project.highlights.slice(0, 2).map((h, i) => (
            <li key={i} className="flex gap-2.5 text-xs text-ink-700">
              <span className="dot-forest mt-1.5 flex-shrink-0" />
              <span className="leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-5 border-t border-border">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 hover:text-forest-600 transition-colors"
          >
            <span className="link-underline">Case study</span>
            <ArrowUpRight
              size={13}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
          <div className="flex items-center gap-3">
            {project.links.live && project.links.live !== "#" && (
              <a href={project.links.live} target="_blank" rel="noopener noreferrer"
                 className="text-ink-500 hover:text-forest-600 transition-colors" aria-label="Live demo">
                <ExternalLink size={15} />
              </a>
            )}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer"
                 className="text-ink-500 hover:text-forest-600 transition-colors" aria-label="GitHub">
                <Github size={15} />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    );
  }

  // ============ SMALL ============
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="project-card-premium p-6 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] tracking-widest text-ink-500 uppercase">
          Project {number}
        </span>
        <span className="font-mono text-[11px] text-ink-500">{project.year}</span>
      </div>

      <h3 className="headline text-2xl text-ink-900 mb-1.5">{project.title}</h3>
      <p className="text-xs text-forest-700 italic mb-4 font-light">
        {project.tagline}
      </p>
      <p className="text-sm text-ink-700 leading-relaxed mb-5 flex-1">
        {project.summary}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.slice(0, 3).map((t) => (
          <span key={t} className="tech-pill text-[10px]">{t}</span>
        ))}
        {project.tech.length > 3 && (
          <span className="font-mono text-[10px] text-ink-500 self-center">
            +{project.tech.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Link
          href={`/projects/${project.slug}`}
          className="group inline-flex items-center gap-1 text-xs font-medium text-ink-900 hover:text-forest-600 transition-colors"
        >
          <span className="link-underline">View</span>
          <ArrowUpRight size={11} />
        </Link>
        <div className="flex items-center gap-2.5">
          {project.links.live && project.links.live !== "#" && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer"
               className="text-ink-500 hover:text-forest-600 transition-colors" aria-label="Live demo">
              <ExternalLink size={13} />
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer"
               className="text-ink-500 hover:text-forest-600 transition-colors" aria-label="GitHub">
              <Github size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
