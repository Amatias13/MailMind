import { TrendingUp, Filter, Archive } from "lucide-react";
import { Card } from "../components/Card";
import { SecTitle } from "../components/SecTitle";
import { Row } from "../components/Row";
import styles from "../styles/pages/analytics.module.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const VOLUMES = [48, 72, 61, 89, 54, 23, 41];
const MAX_V = Math.max(...VOLUMES);
const CATS = [
  { label: "Work", pct: 34, color: "var(--color-text)" },
  { label: "Newsletter", pct: 28, color: "var(--color-subtext)" },
  { label: "Finance", pct: 18, color: "var(--color-muted)" },
  { label: "Shopping", pct: 12, color: "var(--color-card-border)" },
  { label: "Other", pct: 8, color: "var(--color-badge-bg)" },
];

export function Analytics() {
  return (
    <div className={styles.page}>
      <div className={styles.stats}>
        {[
          { label: "Emails this week", value: "387", sub: "+12% vs last week" },
          { label: "Avg per day", value: "55", sub: "Down from 68" },
          { label: "Cleaned up", value: "1,047", sub: "This month" },
          { label: "Time saved", value: "4.2h", sub: "Est. this month" },
        ].map((s) => (
          <Card key={s.label}>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statSub}>{s.sub}</div>
          </Card>
        ))}
      </div>
      <div className={styles.grid}>
        <Card>
          <SecTitle icon={TrendingUp} label="Email Volume — Last 7 Days" />
          <div className={styles.bars}>
            {DAYS.map((d, i) => (
              <div key={d} className={styles.barCol}>
                <div className={styles.barBlock} style={{ height: `${(VOLUMES[i] / MAX_V) * 100}px` }} />
                <span className={styles.barDay}>{d}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SecTitle icon={Filter} label="By Category" />
          {CATS.map((c) => (
            <div key={c.label} className={styles.catRow}>
              <div className={styles.catHeader}>
                <span>{c.label}</span>
                <span>{c.pct}%</span>
              </div>
              <div className={styles.catBg}>
                <div className={styles.catFill} style={{ width: `${c.pct}%`, background: c.color }} />
              </div>
            </div>
          ))}
        </Card>
      </div>
      <Card>
        <SecTitle icon={Archive} label="Cleanup History" />
        <Row text="Archived 847 newsletters" sub="Jun 1, 2026" badge="847 emails" action="Undo" />
        <Row text="Moved 203 invoices → Finance" sub="May 30, 2026" badge="203 emails" />
        <Row text="Deleted 312 promotional emails" sub="May 28, 2026" badge="312 emails" action="Review" />
      </Card>
    </div>
  );
}
