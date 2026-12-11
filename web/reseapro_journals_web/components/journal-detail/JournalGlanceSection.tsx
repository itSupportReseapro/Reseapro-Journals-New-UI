import Card from "@/assets/cards/Card";
import type { JournalMetric } from "@/lib/journals/types";
import type { JournalTimelineMetric } from "@/lib/journals/types";
import Image from "next/image";
import InfoIcon from "@/assets/icons/journal-icon/info.svg";
import JournalMetricIcon from "./JournalMetricIcon";
import styles from "./journal-detail.module.css";

export default function JournalGlanceSection({
  metrics,
  publicationTimeline,
}: {
  metrics?: JournalMetric[];
  publicationTimeline?: JournalTimelineMetric[];
}) {
  const timelineIcons = ["decision", "review", "final-decision", "publication"] as const;
  const combinedMetrics = [
    ...(metrics ?? []),
    ...(publicationTimeline ?? []).map((metric, index) => ({
      id: `timeline-${metric.id}`,
      label: metric.label,
      value: `${metric.days} days`,
      description: `${metric.label}: ${metric.days} days`,
      icon: timelineIcons[index % timelineIcons.length],
    })),
  ];
  return (
    <section className={styles.dataSection} id="journal-glance">
      <h2 className={styles.sectionTitle}>Journal Glance</h2>
      <Card className={styles.glanceCard} padding="md" radius="lg" variant="outlined">
        {combinedMetrics.length ? (
          <div className={styles.metricsGrid}>
            {combinedMetrics.map((metric) => (
              <Card
                as="article"
                className={`${styles.metricCard} ${metric.label.trim().toLowerCase() === "submission to final decision" ? styles.metricCardSingleLine : ""}`}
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
                  <span className={`${styles.metricLabel} ${metric.label.trim().toLowerCase() === "submission to final decision" ? styles.metricLabelSingleLine : ""}`}>{metric.label}</span>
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

