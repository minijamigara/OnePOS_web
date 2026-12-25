import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { policies, policiesUpdated } from "@/data/policies";
import styles from "./Policies.module.css";

export function Policies() {
  return (
    <section className={styles.section} aria-labelledby="policies-title">
      <div className="container container-wide">
        <SectionHeading
          id="policies-title"
          eyebrow="Our policies"
          title="The important details"
          description={`Last updated ${policiesUpdated}.`}
        />
        {policies.map(({ id, title, summary, clauses }) => (
          <section key={id} className={styles.policy} aria-labelledby={id}>
            <div className={styles.intro}>
              <h3 id={id} className={styles.title}>
                {title}
              </h3>
              <p>{summary}</p>
              <Link href="/contact" className={styles.contact}>
                Ask our team
              </Link>
            </div>
            <dl className={styles.clauses}>
              {clauses.map((clause) => (
                <div key={clause.title}>
                  <dt className={styles.clauseTitle}>{clause.title}</dt>
                  <dd className={styles.clauseText}>{clause.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  );
}
