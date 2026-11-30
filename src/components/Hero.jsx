import { wedding } from "../data/wedding";
import { Kalasam, Kasavu, Mandala } from "./Ornaments";
import Reveal from "./Reveal";

export default function Hero({ opened }) {
  const { bride, groom, heroPhoto } = wedding;
  return (
    <header className="hero">
      <div className="thoranam" aria-hidden="true" />
      <Mandala className="hero__mandala" />
      <div className="hero__inner container">
        <Reveal as="figure" className="hero__photo" show={opened} delay={400}>
          <div className="arch-frame">
            <Kalasam className="finial finial--lg" />
            <img src={heroPhoto.src} alt={heroPhoto.alt} width="1067" height="1600" fetchPriority="high" />
          </div>
        </Reveal>

        <Reveal className="hero__text" show={opened} delay={650}>
          <p className="eyebrow">The Wedding of</p>
          <h2 className="names">
            <span className="names__one">{bride.name}</span>
            <span className="names__amp foil">&amp;</span>
            <span className="names__two">{groom.name}</span>
          </h2>
          <p className="ml hero__ml">
            {bride.nameMl} &nbsp;❦&nbsp; {groom.nameMl}
          </p>
          <Kasavu short />
          <p className="hero__place">{wedding.place}</p>
          <a className="scroll-cue" href="#invite" aria-label="Scroll to the invitation">
            <span />
          </a>
        </Reveal>
      </div>
    </header>
  );
}
