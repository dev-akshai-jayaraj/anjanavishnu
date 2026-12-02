import { wedding } from "../data/wedding";
import { Chuttuvilakku, Kasavu, Lotus } from "./Ornaments";

export default function Footer() {
  return (
    <footer className="footer">
      <Kasavu />
      <Chuttuvilakku />
      <div className="container footer__inner">
        <p className="footer__names">
          {wedding.bride.name} <span>&amp;</span> {wedding.groom.name}
        </p>
        <Lotus className="lotus--light" />
        <p className="footer__line">
          {wedding.footer.line[0]}
          <br />
          {wedding.footer.line[1]}
        </p>
        <p className="ml footer__ml">{wedding.footer.ml}</p>
        {wedding.footer.quote && <p className="footer__quote">“{wedding.footer.quote}”</p>}
      </div>
    </footer>
  );
}
