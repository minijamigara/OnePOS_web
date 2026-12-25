import { ClipboardCheck, PackageCheck } from "lucide-react";
import { laundryExampleStatus } from "@/data/laundry-pos";
import styles from "./LaundryIllustration.module.css";

// Bar widths and the gaps after them.
const BARS = [4, 2, 2, 3, 5, 2, 2, 2, 3, 4, 2, 2, 5, 3, 2, 2, 3, 3, 4, 2, 2, 3, 5, 2, 3, 2, 2, 4];

function Barcode({ x, y }: { x: number; y: number }) {
  return (
    <g className={styles.ink}>
      {BARS.map((width, index) =>
        index % 2 === 0 ? (
          <rect
            key={index}
            x={x + 1.7 * BARS.slice(0, index).reduce((sum, bar) => sum + bar, 0)}
            y={y}
            width={1.7 * width}
            height="44"
          />
        ) : null,
      )}
    </g>
  );
}

function Tag({ piece, item, back }: { piece: string; item: string; back?: boolean }) {
  return (
    <g>
      <rect width="176" height="196" rx="12" className={back ? styles.tagBack : styles.tag} />
      <circle cx="88" cy="18" r="6" className={styles.hole} />
      <text x="16" y="48" className={styles.order}>
        #2048
      </text>
      <text x="16" y="66" className={styles.small}>
        PIECE {piece}
      </text>
      <path d="M16 78H160" className={styles.dash} />
      <text x="16" y="100" className={styles.item}>
        {item}
      </text>
      <Barcode x={16} y={112} />
      <text x="160" y="180" textAnchor="end" className={styles.sample}>
        SAMPLE
      </text>
    </g>
  );
}

export function LaundryIllustration() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.stage} aria-hidden>
        <svg viewBox="0 0 520 480" className={styles.drawing}>
          <path
            d="M236 42a22 22 0 1 1 34 18c-10 7-12 11-12 24L118 156H398L258 84"
            className={styles.hanger}
          />
          <path
            d="M170 146 98 196l38 58 30-18V400H350V236l30 18 38-58-72-50-50-4c-14 24-62 24-76 0Z"
            className={styles.shirt}
          />
          <path d="M220 142l38 40 38-40M258 182V400" className={styles.seam} />
          <g className={styles.button}>
            <circle cx="258" cy="212" r="5" />
            <circle cx="258" cy="252" r="5" />
          </g>
          <g transform="translate(74 282) rotate(-8)" className={styles.shadow}>
            <Tag piece="1 / 3" item="TROUSERS" back />
          </g>
          <g transform="translate(226 246) rotate(5)" className={styles.shadow}>
            <Tag piece="2 / 3" item="SHIRT" />
          </g>
        </svg>
        <div className={`${styles.callout} ${styles.calloutTop}`}>
          <span className={styles.calloutIcon}>
            <ClipboardCheck size={20} />
          </span>
          Follow each order by status
        </div>
        <div className={`${styles.callout} ${styles.calloutBottom}`}>
          <span className={styles.calloutIcon}>
            <PackageCheck size={20} />
          </span>
          See what is ready to collect
        </div>
      </div>
      <div className={styles.status}>
        <p className={styles.statusTitle}>Example order board</p>
        <dl className={styles.board}>
          {laundryExampleStatus.map(({ label, value }) => (
            <div
              key={label}
              className={`${styles.cell} ${label === "Ready" ? styles.cellReady : ""}`}
            >
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
