import { useState } from "react";
import { services } from "../data";
import servicesDesk from "../assets/services-desk.png";
import Reveal from "./Reveal";

export default function Services() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="services" className="border-t border-line/60 py-16">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="eyebrow mb-4">My Services</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Unmatched Services <br /> for Your Needs
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <a href="#contact" className="btn-dark self-start sm:self-auto">
              Start&nbsp;&nbsp;a Project
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={servicesDesk}
                alt="UX design process on a desk"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              {services.map((s, i) => (
                <AccordionItem
                  key={s.no}
                  {...s}
                  open={openIdx === i}
                  onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AccordionItem({ no, title, body, bullets, open, onToggle }) {
  return (
    <div className="border-b border-line">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="flex items-center gap-3">
          <span className="h-px w-5 bg-ink/60" />
          <span className="text-lg font-medium text-ink sm:text-xl">{title}</span>
        </span>
        <span className="text-sm text-muted">{no}</span>
      </button>
      <div
        className="grid transition-all duration-300"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          {body && (
            <div className="pb-6 pl-8">
              <p className="max-w-md text-sm leading-relaxed text-muted">{body}</p>
              {bullets && (
                <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2">
                  {bullets.map((b, i) => (
                    <span key={i} className="flex items-center gap-2 text-sm text-ink/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink/50" />
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
