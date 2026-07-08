import { useState } from "react";
import testimonialPortrait from "../assets/testimonial-portrait.png";
import Reveal from "./Reveal";

const items = [
  {
    quote:
      "Working with Randa was an absolute pleasure! Her exceptional talent in UI/UX design truly shone through in every aspect of our project. Not only did she demonstrate a deep understanding of user needs, but she also s",
    name: "Carolyn Willms",
    role: "Global Accountability Officer",
  },
  {
    quote:
      "The redesign lifted our conversion rate noticeably. Every screen felt considered, every interaction intentional. Communication was clear from kickoff to handoff, and the final product exceeded what we had imagined.",
    name: "Marcus Reyes",
    role: "Head of Product",
  },
  {
    quote:
      "A rare mix of craft and strategy. She translated fuzzy ideas into a crisp, usable interface and backed every decision with real reasoning. Our team learned a lot just by watching her work through the problem.",
    name: "Priya Nair",
    role: "Founder & CEO",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = items[i];
  const prev = () => setI((n) => (n - 1 + items.length) % items.length);
  const next = () => setI((n) => (n + 1) % items.length);

  return (
    <section className="py-16">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="eyebrow mb-4">Testimonials</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                what Our Client <br /> Says
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <a href="#contact" className="btn-dark self-start sm:self-auto">
              Become a Client
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
          {/* Left: quote card + swipe control below */}
          <Reveal className="flex flex-col justify-center">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <span className="font-display text-6xl leading-none text-ink/25">&ldquo;</span>
              <p className="-mt-4 text-[15px] leading-relaxed text-ink/80">{t.quote}</p>
              <div className="mt-6">
                <p className="text-lg font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </div>
            </div>

            {/* Swipe control — below the card, centered */}
            <div className="mt-8 flex items-center justify-center gap-6">
              <button
                aria-label="Previous testimonial"
                onClick={prev}
                className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-ink transition-colors hover:bg-ink hover:text-white"
              >
                ‹
              </button>
              <div className="flex flex-col items-center leading-none">
                <span className="mb-1 text-[10px] tracking-wide text-muted">Swipe</span>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-3xl text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-muted">/ 20</span>
                </div>
              </div>
              <button
                aria-label="Next testimonial"
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-ink transition-colors hover:bg-ink hover:text-white"
              >
                ›
              </button>
            </div>
          </Reveal>

          {/* Right: image with subtle border */}
          <Reveal delay={120}>
            <div className="h-full overflow-hidden rounded-2xl border border-line">
              <img
                src={testimonialPortrait}
                alt="Happy client"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
