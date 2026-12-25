import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import styles from "./ProductComparison.module.css";

interface ProductComparisonProps {
  title: string;
  description: string;
  /** Heading of the first column, such as "What a laundry needs". */
  needsLabel: string;
  /** Three options. The last one is the OnePOS product and is highlighted. */
  options: { icon: LucideIcon; name: string }[];
  /** One value per option, in the same order. */
  rows: { icon: LucideIcon; need: string; values: string[] }[];
}

/**
 * Compares a product with the usual alternatives, shared by product pages.
 * The explicit roles keep the table readable by screen readers when the
 * phone layout changes its display type.
 */
export function ProductComparison({
  title,
  description,
  needsLabel,
  options,
  rows,
}: ProductComparisonProps) {
  return (
    <section className={styles.section} aria-labelledby="versus-title">
      <div className="container container-wide">
        <div className={styles.heading}>
          <h2 id="versus-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </div>
        <table role="table" aria-labelledby="versus-title" className={styles.table}>
          <thead role="rowgroup" className={styles.head}>
            <tr role="row">
              <th role="columnheader" scope="col" className={styles.needsLabel}>
                {needsLabel}
              </th>
              {options.map(({ icon: Icon, name }, index) => (
                <th key={name} role="columnheader" scope="col" className={styles.option}>
                  {index > 0 && (
                    <span className={styles.arrow} aria-hidden>
                      <ArrowRight size={16} />
                    </span>
                  )}
                  <span className={styles.optionIcon} aria-hidden>
                    <Icon size={24} />
                  </span>
                  <span className={styles.number} aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.optionName}>{name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map(({ icon: Icon, need, values }) => (
              <tr key={need} role="row" className={styles.row}>
                <th role="rowheader" scope="row" className={styles.need}>
                  <span className={styles.needInner}>
                    <span className={styles.needIcon} aria-hidden>
                      <Icon size={18} />
                    </span>
                    {need}
                  </span>
                </th>
                {values.map((value, index) => (
                  <td key={options[index].name} role="cell" className={styles.value}>
                    <span className={styles.valueLabel} aria-hidden>
                      {options[index].name}
                    </span>
                    <span className={styles.valueText}>
                      {index === options.length - 1 && (
                        <span className={styles.check} aria-hidden>
                          <Check size={14} strokeWidth={3} />
                        </span>
                      )}
                      {value}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
