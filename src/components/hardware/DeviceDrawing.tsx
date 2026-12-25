import type { ReactNode } from "react";
import styles from "./HardwareIllustration.module.css";

/*
 * Each device is drawn at its place in HardwareIllustration.
 * DeviceDrawing crops to one device by its viewBox.
 */

export function PrinterShape() {
  return (
    <>
      <path
        d="M402 236v-76l8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6v76z"
        className={`${styles.white} ${styles.outline}`}
      />
      <path d="M412 182h44M412 194h44M412 206h28" className={styles.print} />
      <rect x="386" y="222" width="96" height="70" rx="10" className={styles.navy} />
      <rect x="396" y="230" width="76" height="6" rx="3" className={styles.dark} />
      <circle cx="470" cy="280" r="4" className={styles.aqua} />
    </>
  );
}

export function MonitorShape() {
  return (
    <>
      <path d="M182 260h36l8 74h-52z" className={styles.dark} />
      <rect x="130" y="330" width="140" height="16" rx="8" className={styles.navy} />
      <rect x="60" y="64" width="280" height="200" rx="12" className={styles.navy} />
      <rect x="72" y="76" width="256" height="176" rx="4" className={styles.white} />
      <path d="M76 76h36v176H76a4 4 0 0 1-4-4V80a4 4 0 0 1 4-4z" className={styles.teal} />
      {[92, 116, 140, 164].map((y) => (
        <rect key={y} x="82" y={y} width="20" height="10" rx="3" className={styles.menu} />
      ))}
      <rect x="124" y="90" width="80" height="10" rx="5" className={styles.navy} />
      {[0, 1, 2].flatMap((column) =>
        [0, 1].map((row) => (
          <rect
            key={`${column}-${row}`}
            x={124 + column * 66}
            y={114 + row * 50}
            width="56"
            height="40"
            rx="6"
            className={styles.tile}
          />
        )),
      )}
      <rect x="256" y="220" width="56" height="20" rx="6" className={styles.teal} />
    </>
  );
}

export function ComputerShape() {
  return (
    <>
      <rect x="62" y="276" width="58" height="76" rx="6" className={styles.navy} />
      <rect x="70" y="284" width="42" height="8" rx="2" className={styles.dark} />
      <path d="M72 337h30M72 343h30" className={styles.vent} />
      <circle cx="109" cy="340" r="3" className={styles.aqua} />
    </>
  );
}

export function CashDrawerShape() {
  return (
    <>
      <rect x="372" y="290" width="236" height="84" rx="8" className={styles.navy} />
      <rect x="384" y="304" width="212" height="58" rx="4" className={styles.dark} />
      <rect x="412" y="346" width="156" height="5" rx="2.5" className={styles.navy} />
      <circle cx="578" cy="322" r="6" className={styles.metal} />
    </>
  );
}

const drawings = {
  printer: { viewBox: "366 142 136 162", shape: <PrinterShape /> },
  monitor: { viewBox: "50 54 300 302", shape: <MonitorShape /> },
  computer: { viewBox: "50 266 82 96", shape: <ComputerShape /> },
  cashDrawer: { viewBox: "362 274 256 116", shape: <CashDrawerShape /> },
} satisfies Record<string, { viewBox: string; shape: ReactNode }>;

/** Decorative drawing of one device. */
export function DeviceDrawing({
  device,
  className,
}: {
  device: keyof typeof drawings;
  className?: string;
}) {
  const { viewBox, shape } = drawings[device];

  return (
    <svg viewBox={viewBox} className={className} aria-hidden>
      {shape}
    </svg>
  );
}
