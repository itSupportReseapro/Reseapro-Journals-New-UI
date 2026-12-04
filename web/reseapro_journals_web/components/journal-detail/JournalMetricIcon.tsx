import Image from "next/image";
import CalendarIcon from "@/assets/icons/journal-icon/calendar.svg";
import DecisionIcon from "@/assets/icons/journal-icon/decision.svg";
import FinalDecisionIcon from "@/assets/icons/journal-icon/final-decision.svg";
import FormatIcon from "@/assets/icons/journal-icon/format.svg";
import LanguageIcon from "@/assets/icons/journal-icon/language.svg";
import PublicationIcon from "@/assets/icons/journal-icon/publication.svg";
import ReviewIcon from "@/assets/icons/journal-icon/review.svg";
import SubjectIcon from "@/assets/icons/journal-icon/subject.svg";
import type { JournalMetricIcon as JournalMetricIconName } from "@/lib/journals/types";

const metricIcons = {
  calendar: CalendarIcon,
  format: FormatIcon,
  subject: SubjectIcon,
  language: LanguageIcon,
  decision: DecisionIcon,
  review: ReviewIcon,
  "final-decision": FinalDecisionIcon,
  publication: PublicationIcon,
} satisfies Record<JournalMetricIconName, typeof CalendarIcon>;

export default function JournalMetricIcon({
  icon,
}: {
  icon: JournalMetricIconName;
}) {
  return <Image alt="" aria-hidden="true" height={24} src={metricIcons[icon]} width={24} />;
}

