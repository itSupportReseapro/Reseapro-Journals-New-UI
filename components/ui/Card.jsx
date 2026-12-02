/** Shared card shell. Pages own their card content and layout. */
export function Card({ as: Element = "article", variant = "outlined", className = "", children, ...props }) {
  const variantClass = variant === "shadow" ? "ui-card-baseCardShadow" : variant === "none" ? "" : "ui-card-baseCardOutlined";

  return (
    <Element className={`ui-card-baseCard ${variantClass} ${className}`.trim()} {...props}>
      {children}
    </Element>
  );
}
