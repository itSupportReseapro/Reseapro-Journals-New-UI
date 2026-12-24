import styles from "./card.module.css";
import type { CardElement, CardProps, CardPadding, CardRadius, CardVariant } from "./types";

const variantClasses: Record<CardVariant, string> = {
  plain: styles.plain,
  outlined: styles.outlined,
  elevated: styles.elevated,
};

const paddingClasses: Record<CardPadding, string> = {
  none: styles.paddingNone,
  sm: styles.paddingSm,
  md: styles.paddingMd,
  lg: styles.paddingLg,
};

const radiusClasses: Record<CardRadius, string> = {
  sm: styles.radiusSm,
  md: styles.radiusMd,
  lg: styles.radiusLg,
};

export default function Card({
  as = "div",
  children,
  className = "",
  variant = "outlined",
  padding = "md",
  radius = "md",
  ...elementProps
}: CardProps) {
  const Element: CardElement = as;

  return (
    <Element
      {...elementProps}
      className={`${styles.card} ${variantClasses[variant]} ${paddingClasses[padding]} ${radiusClasses[radius]} ${className}`.trim()}
    >
      {children}
    </Element>
  );
}
