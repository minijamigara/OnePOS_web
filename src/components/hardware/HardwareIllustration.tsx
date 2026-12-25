import { devices } from "@/data/hardware";
import { CashDrawerShape, ComputerShape, MonitorShape, PrinterShape } from "./DeviceDrawing";
import styles from "./HardwareIllustration.module.css";

/** Decorative drawing. The numbered list beside it names each device. */
export function HardwareIllustration() {
  return (
    <svg viewBox="0 0 640 460" className={styles.art} aria-hidden>
      <ellipse cx="320" cy="376" rx="290" ry="16" className={styles.shadow} />

      <MonitorShape />
      <ComputerShape />

      {/* Customer display */}
      <rect x="539" y="200" width="12" height="94" className={styles.dark} />
      <rect x="484" y="142" width="122" height="66" rx="10" className={styles.navy} />
      <rect x="494" y="152" width="102" height="46" rx="4" className={styles.dark} />
      <rect x="502" y="182" width="86" height="6" rx="3" className={styles.aqua} />

      <PrinterShape />

      <CashDrawerShape />

      {/* Barcode scanner */}
      <path d="M312 322h34l12 50a6 6 0 0 1-6 6h-22a6 6 0 0 1-6-5z" className={styles.dark} />
      <rect x="282" y="292" width="82" height="40" rx="14" className={styles.navy} />
      <rect x="280" y="300" width="7" height="24" rx="3" className={styles.aqua} />

      {devices.map(({ name, x, y }, index) => (
        <g key={name}>
          <circle cx={x} cy={y} r="18" className={styles.marker} />
          <text x={x} y={y} className={styles.number}>
            {index + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
