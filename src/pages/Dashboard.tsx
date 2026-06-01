import { Sparkles, BarChart2, RefreshCw } from "lucide-react";
import { Card } from "../components/Card";
import { SecTitle } from "../components/SecTitle";
import { Row } from "../components/Row";
import styles from "../styles/pages/dashboard.module.css";
import clsx from "clsx";

export function Dashboard() {
  return (
    <div className={styles.page}>
      <div className={styles.stats}>
        {[
          { label: "Total emails", value: "12,847", danger: false },
          { label: "Unread", value: "342", danger: false },
          { label: "Newsletters", value: "1,204", danger: false },
          { label: "Need action", value: "18", danger: true },
        ].map((s) => (
          <Card key={s.label}>
            <div className={clsx(styles.statValue, s.danger && styles.danger)}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </Card>
        ))}
      </div>

      <div className={styles.grid2}>
        <Card>
          <SecTitle icon={Sparkles} label="AI Suggestions" />
          <Row text="Archive 847 old newsletters" badge="Cleanup" action="Run" />
          <Row text="Move 203 invoices to Finance" badge="Organize" action="Run" />
          <Row text="18 emails need your reply" badge="Action" action="View" />
          <Row text="Unsubscribe from 12 senders" badge="Cleanup" action="Run" />
        </Card>
        <Card>
          <SecTitle icon={BarChart2} label="Inbox Health — 74/100" />
          {[
            { label: "Organisation", pct: 68 },
            { label: "Spam-free", pct: 82 },
            { label: "Response rate", pct: 55 },
            { label: "Clutter", pct: 40 },
          ].map((b) => (
            <div key={b.label} className={styles.barWrap}>
              <div className={styles.barHeader}>
                <span>{b.label}</span>
                <span>{b.pct}%</span>
              </div>
              <div className={styles.barBg}>
                <div className={styles.barFill} style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <SecTitle icon={RefreshCw} label="Recent Activity" />
        <Row text="203 emails moved → Finance/Invoices" badge="Done" />
        <Row text="Gmail synced · 12,847 emails indexed" badge="Done" />
        <Row text="AI classified 340 new emails" badge="AI" />
      </Card>
    </div>
  );
}
