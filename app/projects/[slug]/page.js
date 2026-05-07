import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Not Found" };
  return {
    title: `${project.title} — Mamun`,
    description: project.summary,
  };
}

export default function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const number = String(
    projects.findIndex((p) => p.slug === project.slug) + 1
  ).padStart(2, "0");

  return (
    <main className="relative pt-28 md:pt-36 pb-24 bg-canvas min-h-screen">
      <div className="container-x">
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-forest-600 mb-12 transition-colors"
        >
          <ArrowLeft size={14} />
          <span className="link-underline">Back to all work</span>
        </Link>

        {/* Header */}
        <div className="mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-widest text-forest-600 uppercase">
              Project {number}
            </span>
            <span className="text-ink-300">·</span>
            <span className="font-mono text-xs text-ink-500">{project.year}</span>
          </div>

          <h1 className="headline text-5xl md:text-7xl lg:text-[7.5rem] text-ink-900 mb-6">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-forest-700 italic mb-8 font-light">
            {project.tagline}
          </p>
          <p className="text-lg md:text-xl text-ink-700 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Quick facts */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-14 pt-10 border-t border-border max-w-2xl">
            <div>
              <div className="text-xs uppercase tracking-widest text-ink-500 mb-1.5">
                Role
              </div>
              <div className="text-sm font-medium text-ink-900">{project.role}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-ink-500 mb-1.5">
                Status
              </div>
              <div className="text-sm font-medium text-ink-900 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-500" />
                {project.status}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-ink-500 mb-1.5">
                Year
              </div>
              <div className="text-sm font-medium text-ink-900">{project.year}</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Sidebar */}
          <aside className="md:col-span-3 md:sticky md:top-28 md:self-start space-y-10">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-forest-600 mb-4">
                Tech stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-forest-600 mb-4">
                Links
              </h3>
              <div className="flex flex-col gap-3">
                {project.links.live && project.links.live !== "#" && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ink-900 hover:text-forest-600"
                  >
                    <ExternalLink size={14} />
                    <span className="link-underline">Live demo ↗</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ink-900 hover:text-forest-600"
                  >
                    <Github size={14} />
                    <span className="link-underline">Source code ↗</span>
                  </a>
                )}
              </div>
            </div>
          </aside>

          {/* Main */}
          <article className="md:col-span-9">
            <div className="mb-12">
              <h2 className="headline text-3xl md:text-5xl text-ink-900 mb-3">
                <span className="italic text-forest-600 font-medium">Highlights</span> &
                features
              </h2>
              <div className="w-12 h-px bg-forest-600 mb-10" />

              <ul className="space-y-0">
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex gap-6 py-6 border-b border-border last:border-b-0"
                  >
                    <span className="font-mono text-base text-forest-600 leading-none mt-1.5 w-10 flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base md:text-lg text-ink-700 leading-relaxed">
                      {h}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA back */}
            <div className="pt-12 border-t border-border">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-ink-900 hover:bg-forest-600 text-white text-sm font-medium rounded-full transition-colors"
              >
                <ArrowLeft size={14} />
                <span>See more projects</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
