import { useEffect, useRef, useState } from "react";
import { site } from "../data/content";

const colors = ["#38bdf8", "#2563eb", "#f43f5e", "#facc15", "#22c55e", "#a855f7"];
const sparks = Array.from({ length: 48 }, (_, i) => {
  const burst = Math.floor(i / 16);
  const angle = (i % 16) * 22.5;
  return {
    x: ["16%", "50%", "84%"][burst],
    y: ["26%", "17%", "28%"][burst],
    angle,
    distance: 115 + (i % 5) * 22,
    color: colors[(i + burst) % colors.length],
    delay: burst * 0.14 + (i % 16) * 0.012,
  };
});
const confetti = Array.from({ length: 42 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: (i % 10) * 0.08,
  duration: 1.1 + (i % 5) * 0.12,
  color: colors[i % colors.length],
  drift: ((i % 7) - 3) * 24,
}));

function AnimatedWords({ text, delay = 0 }) {
  return (
    <span className="welcome-word-list" aria-label={text}>
      {text.split(/\s+/).map((word, index) => (
        <span
          key={index}
          className="welcome-word"
          aria-hidden="true"
          style={{ animationDelay: `${delay + index * 0.12}s` }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export default function WelcomeLoader({ onComplete }) {
  const [celebrating, setCelebrating] = useState(false);
  const completeTimer = useRef(null);
  const celebrationTimer = useRef(null);
  const startedCelebration = useRef(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const fallback = window.setTimeout(onComplete, 15000);
    celebrationTimer.current = window.setTimeout(startCelebration, 5200);

    return () => {
      window.clearTimeout(fallback);
      window.clearTimeout(completeTimer.current);
      window.clearTimeout(celebrationTimer.current);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  const startCelebration = () => {
    if (startedCelebration.current) return;
    startedCelebration.current = true;
    setCelebrating(true);
    completeTimer.current = window.setTimeout(onComplete, 9000);
  };

  return (
    <div className={"welcome-loader" + (celebrating ? " celebrating" : "")} role="status" aria-label={"Loading " + site.name + " portfolio"}>
      <div className="welcome-content">
        <h1 aria-label="Muhammad Tariq">
          <AnimatedWords text="Muhammad Tariq" delay={1.08} />
        </h1>
        <p className="welcome-role">
          <AnimatedWords text="Software Engineer" delay={1.08} />
        </p>
        <p><AnimatedWords text="Loading..." delay={1.8} /></p>
        <div className="welcome-line" aria-hidden="true">
          <span onAnimationEnd={(event) => {
            if (event.animationName === "portfolio-load") startCelebration();
          }} />
        </div>
      </div>
      {celebrating && (
        <>
          <div className="stadium-ceremony" aria-hidden="true">
            <div className="stadium-glow" />
            <div className="stadium-rings"><i /><i /><i /></div>
            <div className="stadium-beams">
              <i /><i /><i /><i />
            </div>
            <div className="confetti">
              {confetti.map((piece, i) => (
                <i
                  key={i}
                  style={{
                    "--x": piece.x + "%",
                    "--delay": piece.delay + "s",
                    "--duration": piece.duration + "s",
                    "--color": piece.color,
                    "--drift": piece.drift + "px",
                  }}
                />
              ))}
            </div>
          </div>
          <div className="fireworks" aria-hidden="true">
            {sparks.map((spark, i) => (
              <i
                key={i}
                className="firework-spark"
                style={{
                  "--x": spark.x,
                  "--y": spark.y,
                  "--angle": spark.angle + "deg",
                  "--distance": spark.distance + "px",
                  "--color": spark.color,
                  "--delay": spark.delay + "s",
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
