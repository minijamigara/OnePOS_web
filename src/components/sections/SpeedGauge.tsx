import styles from "./SpeedGauge.module.css";

// Degrees clockwise from the start of a 270° dial that opens at the bottom.
const DIAL_START = 135;
const STOPS = [78, 158, 237];
const TICKS = Array.from({ length: 28 }, (_, index) => index * 10);

const at = (angle: number) => `rotate(${DIAL_START + angle} 200 200)`;

/** Decorative dial. `level` is 1, 2 or 3. */
export function SpeedGauge({ level }: { level: number }) {
  const angle = STOPS[level - 1];

  return (
    <svg viewBox="0 0 400 350" className={styles.gauge} aria-hidden>
      <defs>
        <linearGradient
          id="gauge-fill"
          gradientUnits="userSpaceOnUse"
          x1="50"
          x2="350"
          y1="200"
          y2="200"
          gradientTransform={`rotate(${-DIAL_START} 200 200)`}
        >
          <stop offset="0" className={styles.gradientStart} />
          <stop offset="1" className={styles.gradientEnd} />
        </linearGradient>
      </defs>

      <circle
        cx="200"
        cy="200"
        r="150"
        pathLength="360"
        strokeDasharray="270 360"
        transform={at(0)}
        className={styles.track}
      />
      <circle
        cx="200"
        cy="200"
        r="150"
        pathLength="360"
        stroke="url(#gauge-fill)"
        transform={at(0)}
        className={styles.fill}
        style={{ strokeDasharray: `${angle} 360` }}
      />

      {TICKS.map((tick) => (
        <line
          key={tick}
          x1={tick % 30 === 0 ? 312 : 320}
          x2="330"
          y1="200"
          y2="200"
          transform={at(tick)}
          className={tick % 30 === 0 ? styles.majorTick : styles.tick}
        />
      ))}

      {STOPS.map((stop, index) => (
        <g key={stop} className={index + 1 === level ? styles.activeStop : styles.stop}>
          <circle cx="350" cy="200" r="9" transform={at(stop)} />
          <text
            transform={`${at(stop)} translate(382 200) rotate(${-(DIAL_START + stop)})`}
            textAnchor="middle"
            dominantBaseline="central"
          >
            {index + 1}
          </text>
        </g>
      ))}

      <path
        d="M200 194 324 200 200 206Z"
        className={styles.needle}
        style={{ transform: `rotate(${DIAL_START + angle}deg)` }}
      />
      <circle cx="200" cy="200" r="17" className={styles.hub} />
      <circle cx="200" cy="200" r="5" className={styles.hubCenter} />

      <text x="200" y="285" textAnchor="middle" className={styles.level}>
        {level}
      </text>
    </svg>
  );
}
