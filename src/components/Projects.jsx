import { projects } from "../data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="portfolio" className="py-16">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="eyebrow mb-4">Latest Projects</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Projects and <br /> practice
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <a href="#portfolio" className="btn-dark self-start sm:self-auto">
              See More
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.no + p.title} delay={i * 80}>
              <ProjectCard {...p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ no, title, tags, img }) {
  return (
    <article className="card group flex h-full flex-col p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
      <span className="text-sm text-muted">{no}</span>
      <h3 className="mt-1 text-lg font-medium text-ink/65">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span
            key={i}
            className="rounded-full border border-line px-3 py-1 text-[11px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 aspect-square overflow-hidden rounded-xl bg-paper2">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4">
        <a
          href="#portfolio"
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-black"
        >
          View project
        </a>
      </div>
    </article>
  );
}
