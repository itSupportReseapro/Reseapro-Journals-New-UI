import styles from "./divider.module.css";

export type VerticalDividerProps = {
  className?: string;
  height?: number;
};

export default function VerticalDivider({
  className = "",
  height = 22,
}: VerticalDividerProps) {
  return (
    <span
      className={`${styles.divider} ${className}`.trim()}
      aria-hidden="true"
      style={{ height }}
    />
  );
}
