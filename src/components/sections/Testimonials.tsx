import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  placeholderRating,
  placeholderTestimonials,
  rating,
  testimonials,
} from "@/data/testimonials";
import type { Rating } from "@/types/testimonial";
import styles from "./Testimonials.module.css";

const STARS = [1, 2, 3, 4, 5];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

function RatingSummary({ value, count, source }: Rating) {
  return (
    <div className={styles.rating}>
      <p className={styles.score}>
        {value.toFixed(1)} <span className={styles.outOf}>out of 5</span>
      </p>
      <div>
        <div className={styles.stars} aria-hidden>
          {STARS.map((star) => (
            <Star
              key={star}
              size={18}
              className={star <= Math.round(value) ? styles.starFilled : undefined}
            />
          ))}
        </div>
        <p className={styles.ratingSource}>
          {source}, {count} reviews
        </p>
      </div>
    </div>
  );
}

export function Testimonials() {
  const isPreview = testimonials.length === 0 && process.env.NODE_ENV === "development";
  const items = isPreview ? placeholderTestimonials : testimonials;
  const summary = isPreview ? placeholderRating : rating;

  if (items.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="container container-wide">
        <div className={styles.top}>
          <SectionHeading
            id="testimonials-title"
            eyebrow="Customer stories"
            title="What our customers say"
            description="Business owners on how their working day has changed with OnePOS."
          />
          {summary && <RatingSummary {...summary} />}
        </div>
        <ul className={styles.grid}>
          {items.map(({ quote, name, role, category }, index) => (
            <li key={index} className={styles.card}>
              <figure className={styles.figure}>
                <div className={styles.cardTop}>
                  <Quote className={styles.quoteIcon} aria-hidden />
                  <span className={styles.category}>{category}</span>
                </div>
                <blockquote className={styles.quote}>{quote}</blockquote>
                <figcaption className={styles.person}>
                  <span className={styles.avatar} aria-hidden>
                    {initials(name)}
                  </span>
                  <span>
                    <span className={styles.name}>{name}</span>
                    <span className={styles.role}>{role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
