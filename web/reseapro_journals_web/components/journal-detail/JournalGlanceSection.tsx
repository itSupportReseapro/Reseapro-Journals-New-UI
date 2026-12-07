import Image from "next/image";
import Card from "@/assets/cards/Card";
import InfoIcon from "@/assets/icons/journal-icon/info.svg";
import type { JournalMetric } from "@/lib/journals/types";
import JournalMetricIcon from "./JournalMetricIcon";
import styles from "./journal-detail.module.css";

export default function JournalGlanceSection({
  metrics,
}: {
  metrics?: JournalMetric[];
}) {
  return (
    <section className={styles.dataSection} id="journal-glance">
      <h2 className={styles.sectionTitle}>Journal Glance</h2>
      <Card className={styles.glanceCard} padding="md" radius="lg" variant="outlined">
        {metrics?.length ? (
          <div className={styles.metricsGrid}>
            {metrics.map((metric) => (
              <Card
                as="article"
                className={styles.metricCard}
                key={metric.id}
                padding="sm"
                radius="sm"
                title={metric.description}
                variant="outlined"
              >
                <span aria-hidden="true" className={styles.metricIconWrap}>
                  <JournalMetricIcon icon={metric.icon} />
                </span>
                <span className={styles.metricCopy}>
                  <span className={styles.metricLabel}>{metric.label}</span>
                  {metric.value ? <strong className={styles.metricValue}>{metric.value}</strong> : null}
                </span>
                <Image
                  alt={metric.description ? `${metric.label}: ${metric.description}` : `About ${metric.label}`}
                  className={styles.metricInfo}
                  height={20}
                  src={InfoIcon}
                  title={metric.description || metric.label}
                  width={20}
                />
              </Card>
            ))}
          </div>
        ) : (
          <p className={styles.mutedCopy}>Journal metrics are not available yet.</p>
        )}
      </Card>
    </section>
  );
}

