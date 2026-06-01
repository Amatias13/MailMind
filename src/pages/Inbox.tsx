import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Card } from "../components/Card";
import styles from "../styles/pages/inbox.module.css";
import clsx from "clsx";

const EMAILS = [
  { id: 1, from: "GitHub", subject: "Your PR was merged", preview: "mailmind/core: feat: add IMAP sync engine", tag: "Work", time: "09:14", read: false },
  { id: 2, from: "Stripe", subject: "Invoice #1042 — $49.00", preview: "Your monthly invoice is ready to view.", tag: "Finance", time: "08:30", read: false },
  { id: 3, from: "Substack", subject: "This week in AI", preview: "GPT-5 rumors, Claude updates, and more…", tag: "Newsletter", time: "07:00", read: true },
  { id: 4, from: "Linear", subject: "[MailMind] Bug: OAuth flow", preview: "Assigned to you by João", tag: "Work", time: "Yesterday", read: true },
  { id: 5, from: "Amazon", subject: "Your order has shipped", preview: "Estimated delivery: Thursday, June 5", tag: "Shopping", time: "Yesterday", read: true },
];

export function Inbox() {
  const [sel, setSel] = useState(1);
  const email = EMAILS.find((e) => e.id === sel);

  return (
    <div className={styles.layout}>
      <div className={styles.list}>
        <div className={styles.listHeader}>
          <div className={styles.listTitle}>Inbox</div>
          <div className={styles.listSub}>342 unread</div>
        </div>
        {EMAILS.map((e) => (
          <button key={e.id} onClick={() => setSel(e.id)} className={clsx(styles.emailRow, sel === e.id && styles.emailRowActive)}>
            <div className={styles.emailMeta}>
              <span className={clsx(styles.emailFrom, e.read && styles.emailFromRead)}>{e.from}</span>
              <span className={styles.emailTime}>{e.time}</span>
            </div>
            <div className={clsx(styles.emailSubject, e.read && styles.emailSubjectRead)}>{e.subject}</div>
            <span className={styles.emailTag}>{e.tag}</span>
          </button>
        ))}
      </div>

      <div className={styles.reader}>
        {email && (
          <>
            <div className={styles.readerSubject}>{email.subject}</div>
            <div className={styles.readerMeta}>
              From: <span className={styles.readerFrom}>{email.from}</span> · {email.time}
            </div>
            <Card style={{ marginBottom: 16 }}>
              <div className={styles.aiLabel}>
                <Sparkles size={11} /> AI Summary
              </div>
              <div className={styles.preview}>{email.preview}</div>
            </Card>
            <div className={styles.actions}>
              {["Reply", "Archive", "Move"].map((a) => (
                <button key={a} className={styles.actionBtn}>
                  {a}
                </button>
              ))}
              <button className={styles.deleteBtn}>Delete</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
