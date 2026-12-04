import { useEffect, useState } from "react";

const marks = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  const inner = i % 3 === 0 ? 16 : 17;
  return {
    x1: 24 + Math.sin(angle) * inner,
    y1: 24 - Math.cos(angle) * inner,
    x2: 24 + Math.sin(angle) * 19,
    y2: 24 - Math.cos(angle) * 19,
  };
});

export default function ClockLogo() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;
  const point = (angle, length) => ({
    x: 24 + Math.sin(angle) * length,
    y: 24 - Math.cos(angle) * length,
  });
  const hour = point((hours * Math.PI) / 6, 8);
  const minute = point((minutes * Math.PI) / 30, 12);
  const second = point((seconds * Math.PI) / 30, 15);

  return (
    <svg className="clock-logo" viewBox="0 0 48 48" role="img" aria-label="TK clock logo">
      <circle className="clock-logo-face" cx="24" cy="24" r="22" />
      <circle className="clock-logo-ring" cx="24" cy="24" r="20" />
      {marks.map((mark, i) => (
        <line key={i} className={i % 3 === 0 ? "clock-logo-mark major" : "clock-logo-mark"} {...mark} />
      ))}
      <line className="clock-logo-hand hour" x1="24" y1="24" x2={hour.x} y2={hour.y} />
      <line className="clock-logo-hand minute" x1="24" y1="24" x2={minute.x} y2={minute.y} />
      <line className="clock-logo-hand second" x1="24" y1="24" x2={second.x} y2={second.y} />
      <text className="clock-logo-letters" x="24" y="28" textAnchor="middle">TK</text>
      <circle className="clock-logo-hub" cx="24" cy="24" r="1.6" />
      <circle className="clock-logo-status" cx="40" cy="8" r="3" />
    </svg>
  );
}
