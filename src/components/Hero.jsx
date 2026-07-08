import heroPortrait from "../assets/hero-portrait.png";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="container-x grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-2 lg:py-16">
        {/* Left */}
        <div>
          <Reveal>
            <span className="eyebrow mb-5">Portflio</span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
              Loujain <br className="hidden sm:block" /> Muhammed
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Welcome to &apos;Designing where innovation knows no bounds. With a
              passion for pushing the boundaries of UI/UX design.
            </p>
          </Reveal>

          {/* Bracketed title box */}
          <Reveal delay={240}>
            <div className="relative mt-8 inline-block">
              <div className="relative border border-ink/70 px-10 py-5">
                <Corner className="-left-[7px] -top-[7px]" />
                <Corner className="-right-[7px] -top-[7px]" />
                <Corner className="-bottom-[7px] -left-[7px]" />
                <Corner className="-bottom-[7px] -right-[7px]" />
                <span className="font-sans text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  UI-UX Designer
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8">
              <a href="#contact" className="btn-dark">
                Become a Client
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right */}
        <Reveal delay={160} className="relative mx-auto w-full max-w-lg">
          <div className="relative">
            {/* Rotating circular badge — further left, in the gap, vertically centered */}
            <div className="absolute -left-20 top-1/2 z-20 h-24 w-24 -translate-y-1/2 sm:-left-28 sm:h-28 sm:w-28">
              <div className="animate-spin-slow h-full w-full">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <path
                      id="circlePath"
                      d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text className="fill-ink/70 text-[8.5px] uppercase tracking-[0.12em]">
                    <textPath href="#circlePath">
                      lorem ipsum dolor sit amet · consectetur ·
                    </textPath>
                  </text>
                </svg>
              </div>
              {/* Yellow heart, no background */}
              <span className="absolute inset-0 m-auto flex h-6 w-6 items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#F2C94C">
                  <path d="M12 21s-6.7-4.35-9.33-8.24C.9 10.06 1.4 6.9 3.9 5.4c2.02-1.2 4.3-.5 5.6 1.1L12 9l2.5-2.5c1.3-1.6 3.58-2.3 5.6-1.1 2.5 1.5 3 4.66 1.23 7.36C18.7 16.65 12 21 12 21z" />
                </svg>
              </span>
            </div>

            {/* Portrait — softer (lighter) outline with a gap between border and photo */}
            <div className="relative mx-auto aspect-[4/5] w-[76%] rounded-[48%] border-2 border-ink/35 bg-paper p-2 shadow-xl">
              <div className="h-full w-full overflow-hidden rounded-[46%]">
                <img
                  src={heroPortrait}
                  alt="Loujain Muhammed, UI/UX designer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Let's Connect badge — overlaps the image top-right */}
            <div className="absolute right-8 top-8 z-20 rounded-full border border-ink bg-white px-4 py-1.5 text-xs font-medium shadow-sm sm:right-10">
              Let&apos;s Connect
            </div>

            {/* Testimonial card — black border, darker text */}
            <div className="animate-floaty absolute -bottom-2 left-2 z-20 max-w-[230px] rounded-2xl border border-ink bg-white p-3.5 text-[11px] leading-snug text-ink/80 shadow-lg">
              Working with Randa for our UI UX design needs was an absolute
              game-changer for our project.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Corner({ className = "" }) {
  return (
    <span
      className={`absolute h-3.5 w-3.5 bg-[#E8C568] ${className}`}
    />
  );
}
