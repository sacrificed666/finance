import styles from "./ChartLegend.module.scss";

export interface LegendItem {
  label: string;
  color: string;
  kind?: "line" | "rect" | "dash";
}

// The series of a chart, each with a line, a dashed line or a dot in its colour
const ChartLegend = ({ items }: { items: LegendItem[] }) => (
  <div className={styles.legend}>
    {items.map((item) => (
      <span key={item.label} className={styles.item}>
        <span
          aria-hidden
          className={styles[item.kind ?? "rect"]}
          style={item.kind === "dash" ? { color: item.color } : { background: item.color }}
        />
        {item.label}
      </span>
    ))}
  </div>
);

export default ChartLegend;
