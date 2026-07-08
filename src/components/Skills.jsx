import { skills } from "../data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow mb-4">Skills</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-10 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Exploring My <br /> Diverse Skill Set
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 70}>
              <div className="card flex h-full flex-col items-center justify-center gap-3 px-4 py-9 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                <img
                  src={s.icon}
                  alt={s.label}
                  className="h-12 w-12 object-contain transition-transform duration-300 hover:scale-110"
                />
                <span className="text-base font-medium text-ink">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
