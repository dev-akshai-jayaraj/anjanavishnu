import { useEffect, useState } from "react";

export default function useCountdown(targetISO) {
  const target = new Date(targetISO).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (now >= target) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target, now >= target]); // eslint-disable-line react-hooks/exhaustive-deps

  let d = Math.max(0, target - now);
  const days = Math.floor(d / 864e5); d -= days * 864e5;
  const hours = Math.floor(d / 36e5); d -= hours * 36e5;
  const mins = Math.floor(d / 6e4); d -= mins * 6e4;
  const secs = Math.floor(d / 1e3);
  return { done: target - now <= 0, days, hours, mins, secs };
}
