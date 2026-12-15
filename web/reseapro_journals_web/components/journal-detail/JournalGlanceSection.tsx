import Card from "@/assets/cards/Card";
import type { JournalMetricIcon as JournalMetricIconName, JournalTimelineMetric } from "@/lib/journals/types";
import JournalMetricIcon from "./JournalMetricIcon";
import styles from "./journal-detail.module.css";

function timelineDetails(metric: JournalTimelineMetric) {
  const id = metric.id.toLowerCase();
  const normalizedLabel = metric.label.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const label = id.includes("first_decision") ? "Time to make first decision"
    : id.includes("review") ? "Review time"
      : id.includes("submission_to_final") ? "Submission to Final Decision"
        : id.includes("acceptance_to_publication") ? "Acceptance to Publication"
          : metric.label;
  const description = id.includes("first_decision")
    ? "Time from manuscript submission to the initial editorial decision after preliminary quality check."
    : id.includes("review")
      ? "The period needed to evaluate a submitted manuscript and share the editorial decision."
      : id.includes("submission_to_final")
        ? "The total time from manuscript submission to the final editorial decision."
        : id.includes("acceptance_to_publication")
          ? "The period where an accepted manuscript is finalized, prepared, and scheduled for journal publication."
          : `${label}: ${metric.days} days`;

  return { label, description, icon: timelineIconForLabel(normalizedLabel) };
}

function timelineIconForLabel(normalizedLabel: string): JournalMetricIconName {
  if (normalizedLabel.includes("acceptance to publication")) return "acceptance-to-publication";
  if (normalizedLabel.includes("submission to final decision")) return "submission-to-final";
  if (normalizedLabel.includes("review")) return "review-time";
  if (normalizedLabel.includes("first decision")) return "first-decision";
  return "publication";
}

export default function JournalGlanceSection({
  publicationTimeline,
  publicationFrequency,
  subject,
}: {
  publicationTimeline?: JournalTimelineMetric[];
  publicationFrequency?: string;
  subject?: string;
}) {
  const journalMetrics = [
    publicationFrequency?.trim() ? {
      id: "publication-frequency",
      label: "Publication frequency",
      value: publicationFrequency.trim(),
      icon: "publication-frequency" as const,
    } : undefined,
    subject?.trim() ? {
      id: "subject",
      label: "Subject",
      value: subject.trim(),
      icon: "subject" as const,
    } : undefined,
  ].filter((metric) => metric !== undefined);
  const combinedMetrics = [...journalMetrics, ...(publicationTimeline ?? []).map((metric) => ({
    id: `timeline-${metric.id}`,
    ...timelineDetails(metric),
    value: `${metric.days} days`,
  }))];
  return (
    <section className={styles.dataSection} id="journal-glance">
      <h2 className={styles.sectionTitle}>Journal Glance</h2>
      <Card className={styles.glanceCard} padding="md" radius="lg" variant="outlined">
        {combinedMetrics.length ? (
          <div className={styles.metricsGrid}>
            {combinedMetrics.map((metric) => (
              <Card
                as="article"
                className={styles.metricCard}
                key={metric.id}
                padding="sm"
                radius="sm"
                variant="outlined"
              >
                <span aria-hidden="true" className={styles.metricIconWrap}>
                  <JournalMetricIcon icon={metric.icon} />
                </span>
                <span className={styles.metricCopy}>
                  <span className={styles.metricLabel}>{metric.label}</span>
                  {metric.value ? <strong className={styles.metricValue}>{metric.value}</strong> : null}
                </span>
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

