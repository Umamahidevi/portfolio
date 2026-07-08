import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section
      className="relative overflow-hidden py-28 text-center"
      style={{
        backgroundColor: "#333333",
        backgroundImage:
          "radial-gradient(44% 155% at 50% 46%, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.16) 16%, rgba(255,255,255,0.27) 33%, rgba(255,255,255,0.09) 56%, rgba(255,255,255,0) 74%)",
      }}
    >
      {/* Sparkles — positioned to match the reference */}
      <Sparkle style={{ left: "13%", top: "74%" }} />
      <Sparkle style={{ left: "90%", top: "34%" }} />

      <Reveal className="container-x relative">
        <h2 className="font-display text-4xl font-semibold text-[#F7F1EA] sm:text-5xl lg:text-6xl">
          Let&apos;s Get In Touch
        </h2>
        <div className="mt-10">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#F7F1EA] px-10 py-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Become a Client
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Sparkle({ style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-white/70"
      style={style}
      fill="currentColor"
    >
      <path d="M12 0c.6 5.5 6 10.9 12 12-6 1.1-11.4 6.5-12 12-.6-5.5-6-10.9-12-12C6 10.9 11.4 5.5 12 0z" />
    </svg>
  );
}
