import type { JournalTimelineMetric } from "@/lib/journals/types";
import styles from "./journal-detail.module.css";

export default function PublicationTimelineSection({ metrics }: { metrics: JournalTimelineMetric[] }) {
  if (!metrics.length) return null;

  return (
    <section className={styles.timelineSection} id="publication-timeline" aria-labelledby="publication-timeline-title">
      <h2 className={styles.sectionTitle} id="publication-timeline-title">Publication Timeline</h2>
      <ol className={styles.timelineList}>
        {metrics.map((metric) => (
          <li className={styles.timelineItem} key={metric.id}>
            <div className={styles.timelineContent}>
              <h3>{metric.label}</h3>
              <p>{metric.days} days</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
