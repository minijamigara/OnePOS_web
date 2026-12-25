"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./Carousel.module.css";

interface CarouselProps {
  /** Accessible name for the scrolling area. */
  label: string;
  /** Shown beside the previous and next buttons. */
  action?: ReactNode;
  /** One <li> per slide. */
  children: ReactNode;
}

export function Carousel({ label, action, children }: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const start = track.scrollLeft <= 1;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };

    // The observer also reports the initial size.
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.firstElementChild;
    if (!track || !slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (slide.getBoundingClientRect().width + gap) });
  };

  // aria-disabled keeps keyboard focus on the button when an end is reached.
  return (
    <div>
      <div className={styles.controls}>
        <div>{action}</div>
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.button}
            aria-label="Previous"
            aria-disabled={edges.start}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={20} aria-hidden />
          </button>
          <button
            type="button"
            className={styles.button}
            aria-label="Next"
            aria-disabled={edges.end}
            onClick={() => move(1)}
          >
            <ArrowRight size={20} aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={trackRef} className={styles.track} tabIndex={0} aria-label={label}>
        {children}
      </ul>
    </div>
  );
}
