import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import styles from "./ProductList.module.css";

export function ProductList() {
  return (
    <section className={styles.section} aria-labelledby="product-list-title">
      <div className="container">
        <h2 id="product-list-title">Our products</h2>
        <ul className={styles.grid}>
          {products.map(({ slug, name, summary }) => (
            <li key={slug} className={styles.card}>
              <h3 className={styles.name}>{name}</h3>
              <p>{summary}</p>
              <Link href={`/products/${slug}`} className={styles.link}>
                View {name} <ArrowRight size={16} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
