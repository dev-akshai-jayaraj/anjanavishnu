import { wedding } from "../data/wedding";
import { FrameCorners, Lamp, Lotus } from "./Ornaments";
import Reveal from "./Reveal";

function Person({ p }) {
  return (
    <div className="person">
      <h3 className="person__name">{p.name}</h3>
      <p className="person__rel">
        {p.relation}
        <br />
        {p.relation2}
      </p>
      <p className="person__home">{p.home}</p>
    </div>
  );
}

export default function Invitation() {
  return (
    <section className="section invite" id="invite">
      <div className="container narrow">
        <Reveal className="frame">
          <FrameCorners />
          <Lamp className="lamp-sm" />
          <p className="blessing">
            {wedding.blessing[0]}
            <br />
            {wedding.blessing[1]}
          </p>
          <p className="invite__lead">
            we request the pleasure of your gracious presence
            <br className="br-d" /> with family at the marriage of
          </p>
          <div className="couple">
            <Person p={wedding.bride} />
            <div className="couple__with" aria-hidden="true">
              <Lotus />
              <span className="foil">with</span>
            </div>
            <Person p={wedding.groom} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
