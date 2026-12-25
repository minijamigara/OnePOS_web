import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/common/Carousel";
import { workflow } from "@/data/home";
import { laundryPos } from "@/data/products";
import styles from "./Workflow.module.css";

export function Workflow() {
  return (
    <section className={styles.section} aria-labelledby="workflow-title">
      <div className="container container-wide">
        <div className={styles.heading}>
          <h2 id="workflow-title" className={styles.title}>
            Software workflow
          </h2>
          <p className={styles.description}>
            See how {laundryPos.name} supports an order at each stage, from the moment it arrives to
            the moment it is collected.
          </p>
        </div>
        <Carousel
          label="Laundry order stages"
          action={
            <Link href={`/products/${laundryPos.slug}`} className={styles.link}>
              See {laundryPos.name}
            </Link>
          }
        >
          {workflow.map(({ title, text, image }) => (
            <li key={title} className={styles.card}>
              <Image src={image} alt="" fill sizes="400px" className={styles.image} />
              <div className={styles.panel}>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
