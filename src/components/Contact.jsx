import { useState } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section id="contact" className="py-16">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Left copy */}
        <div>
          <Reveal>
            <span className="eyebrow mb-4">Testimonials</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Let&apos;s Get in <br /> Touch
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Have a question, feedback, or interested in collaborating? We&apos;d
              love to hear from you!
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8">
              <p className="mb-3 text-sm font-medium text-ink">Follow</p>
              <div className="flex flex-wrap gap-3">
                {["Meduim", "Dripple", "Behance"].map((s) => (
                  <a key={s} href="#" className="btn-ghost gap-2">
                    <SocialGlyph name={s} />
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right form — inside a bordered card, underline inputs */}
        <Reveal delay={120}>
          <form
            onSubmit={submit}
            className="space-y-8 rounded-2xl border border-line p-8 sm:p-10"
          >
            <Field label="Name" value={form.name} onChange={update("name")} />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <Field label="Phone" value={form.phone} onChange={update("phone")} />
              <Field label="Email" type="email" value={form.email} onChange={update("email")} />
            </div>
            <Field label="Message" value={form.message} onChange={update("message")} />
            <button type="submit" className="btn-dark">
              {sent ? "Message Sent ✓" : "Send a Message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, type = "text", value, onChange }) {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={label}
        className="w-full border-b border-line bg-transparent pb-2 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink"
      />
    </div>
  );
}

function SocialGlyph({ name }) {
  const common = "h-3.5 w-3.5";
  if (name === "Meduim")
    return (
      <svg viewBox="0 0 24 24" className={common} fill="currentColor">
        <path d="M2.8 7.4a.9.9 0 00-.3-.8L.9 4.8V4.5h4.9L9.6 13l3.4-8.5H18v.3l-1.4 1.3a.4.4 0 00-.2.4v10a.4.4 0 00.2.4l1.3 1.3v.3h-6.6v-.3l1.4-1.4c.1-.1.1-.2.1-.4V8l-3.8 9.5h-.5L3.9 8v6.4c0 .3.1.5.3.7l1.8 2.2v.3H.8v-.3l1.8-2.2a.8.8 0 00.2-.7V7.4z" />
      </svg>
    );
  if (name === "Dripple")
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M5 8c4 2 9 3 14 1M3.5 13c5-1 9 1 12 5M9 3c3 4 5 9 5 17" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={common} fill="currentColor">
      <path d="M7 3h10l-3.2 8.4L18 21h-3.3l-2.5-6.6L8.6 21H5l3.4-9L5 3h2zm1.6 1.4l7 15.2h1.4L9.9 4.4H8.6z" opacity="0" />
      <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="serif">Bē</text>
    </svg>
  );
}
