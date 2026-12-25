import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/common/ButtonLink";
import { exampleOrders, highlights, laundryServices } from "@/data/home";
import { laundryPos } from "@/data/products";
import styles from "./Hero.module.css";
import { HeroReceipt } from "./HeroReceipt";
import { HeroStatus } from "./HeroStatus";

const productHref = `/products/${laundryPos.slug}`;
const readyOrders = exampleOrders.find(({ label }) => label === "Ready")?.value;

export function Hero() {
  return (
    <section className={`on-navy ${styles.hero}`} aria-labelledby="hero-title">
      <div className="container container-wide">
        <div className={styles.grid}>
          <div className={`${styles.tile} ${styles.main}`}>
            <Link href={productHref} className={styles.announcement}>
              Introducing <span className={styles.badge}>{laundryPos.name}</span>
            </Link>
            <p className={styles.eyebrow}>Software for everyday businesses</p>
            <h1 id="hero-title" className={styles.title}>
              <span>Serve faster. </span>
              <span className={styles.outlined}>Work simpler. </span>
              <span>
                Grow with <span className={styles.highlight}>OnePOS</span>.
              </span>
            </h1>
            <p className={styles.description}>
              OnePOS builds business software one industry at a time, so you can spend less time on
              admin and more time with customers.
            </p>
            <div className={styles.actions}>
              <ButtonLink href="/products">
                Explore products <ArrowRight size={18} aria-hidden />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact us
              </ButtonLink>
            </div>
          </div>

          <div className={`${styles.tile} ${styles.status}`}>
            <HeroStatus />
          </div>

          <div className={`${styles.tile} ${styles.ready}`}>
            <p className={styles.readyTitle}>Ready for pickup</p>
            <div className={styles.readyBody}>
              <p className={styles.number}>{readyOrders}</p>
              <p className={styles.readyTitle}>example orders</p>
              <Link href={productHref} className={styles.readyLink}>
                {laundryPos.name} <ChevronRight size={16} aria-hidden />
              </Link>
            </div>
          </div>

          <div className={`${styles.tile} ${styles.receipt}`}>
            <HeroReceipt />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.tile}>
            <p className={styles.rowText}>Software that fits into your day from the start.</p>
            <ul className={styles.checks}>
              {highlights.map((item) => (
                <li key={item}>
                  <Check size={18} className={styles.check} aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.tile}>
            <p className={styles.number}>1</p>
            <p className={styles.rowText}>brand behind every product</p>
          </div>
          <div className={styles.tile}>
            <p className={styles.rowText}>{laundryPos.name} is made for laundry services</p>
            <ul className={styles.tags}>
              {laundryServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
