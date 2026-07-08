import clientsLogos from "../assets/clients-logos.png";
import Reveal from "./Reveal";

export default function Clients() {
  return (
    <section className="py-8">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow mb-8">+240 satisfied clients</span>
        </Reveal>
        <Reveal delay={80}>
          <img
            src={clientsLogos}
            alt="verizon, Lenovo, slack, YouTube, amazon, Google, Microsoft"
            className="w-full opacity-70 mix-blend-multiply"
          />
        </Reveal>
      </div>
    </section>
  );
}
