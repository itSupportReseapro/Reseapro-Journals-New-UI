"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Card } from "./Card";

/** Accordion behavior composed around the shared card shell. */
export default function AccordionItem({
  title,
  question,
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const generatedId = useId();
  const panelId = `accordion-panel-${generatedId}`;
  const expanded = controlledOpen ?? isOpen;

  const handleToggle = () => {
    const nextOpen = !expanded;
    if (controlledOpen === undefined) setIsOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  return (
    <Card as="section" className={`ui-card-faqCard ${expanded ? "is-open" : ""} ${className}`.trim()}>
      <h3 className="ui-card-faqHeading">
        <button
          className="ui-card-faqQuestion"
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={handleToggle}
        >
          <span>{title ?? question}</span>
          <span className="ui-card-faqToggle" aria-hidden="true">
            <Image src="/cards/faq-toggle.svg" width={24} height={24} alt="" />
          </span>
        </button>
      </h3>
      <div className="ui-card-faqPanel" id={panelId} aria-hidden={!expanded} inert={!expanded}>
        <div className="ui-card-faqPanelInner">
          <div className="ui-card-faqAnswer">{children}</div>
        </div>
      </div>
    </Card>
  );
}
