import { useEffect, useState } from "react";
import Ceremonies from "./components/Ceremonies";
import Cover from "./components/Cover";
import DateBand from "./components/DateBand";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Invitation from "./components/Invitation";
import Music from "./components/Music";
import { play as playMusic } from "./lib/music";
import { SvgDefs } from "./components/Ornaments";
import Petals from "./components/Petals";
import RsvpForm from "./components/RsvpForm";
import { SHOW_RSVP } from "./data/wedding";

// Deep links such as ...#rsvp skip the temple doors.
const startOpen = () => Boolean(window.location.hash && window.location.hash !== "#");

export default function App() {
  const [opened, setOpened] = useState(startOpen);
  const [showered, setShowered] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !opened);
    if (opened && window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }
  }, [opened]);

  const open = () => {
    playMusic(); // inside the tap, so browsers allow sound
    setOpened(true);
    setShowered(true);
  };

  return (
    <>
      <SvgDefs />
      <Cover opened={opened} onOpen={open} />
      <Petals active={showered} />
      <Music visible={opened} />
      <main>
        <Hero opened={opened} />
        <Invitation />
        <DateBand />
        <Ceremonies />
        <Gallery />
        {SHOW_RSVP && <RsvpForm />}
        <Footer />
      </main>
    </>
  );
}
