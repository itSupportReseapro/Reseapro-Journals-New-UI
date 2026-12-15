import Image from "next/image";
import CalendarIcon from "@/assets/icons/journal-icon/calendar.svg";
import DecisionIcon from "@/assets/icons/journal-icon/decision.svg";
import FinalDecisionIcon from "@/assets/icons/journal-icon/final-decision.svg";
import FirstDecisionTimelineIcon from "@/assets/icons/journal-icon/first-decision.svg";
import FormatIcon from "@/assets/icons/journal-icon/format.svg";
import LanguageIcon from "@/assets/icons/journal-icon/language.svg";
import PublicationIcon from "@/assets/icons/journal-icon/publication.svg";
import PublicationFrequencyIcon from "@/assets/icons/journal-icon/publication-frequency.svg";
import AcceptanceToPublicationIcon from "@/assets/icons/journal-icon/acceptance-to-publication.svg";
import ReviewIcon from "@/assets/icons/journal-icon/review.svg";
import ReviewTimeIcon from "@/assets/icons/journal-icon/review-time.svg";
import SubmissionToFinalIcon from "@/assets/icons/journal-icon/submission-to-final.svg";
import SubjectIcon from "@/assets/icons/journal-icon/subject.svg";
import type { JournalMetricIcon as JournalMetricIconName } from "@/lib/journals/types";

const metricIcons = {
  calendar: CalendarIcon,
  "publication-frequency": PublicationFrequencyIcon,
  format: FormatIcon,
  subject: SubjectIcon,
  language: LanguageIcon,
  decision: DecisionIcon,
  review: ReviewIcon,
  "final-decision": FinalDecisionIcon,
  publication: PublicationIcon,
  "first-decision": FirstDecisionTimelineIcon,
  "review-time": ReviewTimeIcon,
  "submission-to-final": SubmissionToFinalIcon,
  "acceptance-to-publication": AcceptanceToPublicationIcon,
} satisfies Record<JournalMetricIconName, typeof CalendarIcon>;

export default function JournalMetricIcon({
  icon,
}: {
  icon: JournalMetricIconName;
}) {
  const size = 20;

  return <Image alt="" aria-hidden="true" height={size} src={metricIcons[icon]} width={size} />;
}

