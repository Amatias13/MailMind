import { useState } from "react";
import { Plus, Tag, Archive, Filter, Sparkles, Inbox } from "lucide-react";
import { Card } from "../components/Card";
import { SecTitle } from "../components/SecTitle";
import { Row } from "../components/Row";
import styles from "../styles/pages/folders.module.css";
import clsx from "clsx";

const FOLDERS = [
  { name: "Inbox", count: 342, icon: Inbox },
  { name: "Finance", count: 203, icon: Tag },
  { name: "Work", count: 89, icon: Tag },
  { name: "Newsletter", count: 847, icon: Archive },
  { name: "Shopping", count: 124, icon: Tag },
  { name: "Travel", count: 56, icon: Tag },
];
const AI_SUGGESTIONS = [
  { name: "Receipts", reason: "43 emails from Amazon, Apple, Stripe" },
  { name: "GitHub", reason: "128 notifications from github.com" },
  { name: "HR & Legal", reason: "12 emails from hr@company.com" },
];

export function Folders() {
  const [sel, setSel] = useState("Inbox");
  return (
    <div className={styles.layout}>
      <div className={styles.tree}>
        <div className={styles.treeHeader}>
          <span className={styles.treeTitle}>Folders</span>
          <button className={styles.addBtn}>
            <Plus size={14} />
          </button>
        </div>
        {FOLDERS.map((f) => (
          <button key={f.name} onClick={() => setSel(f.name)} className={clsx(styles.folderBtn, sel === f.name && styles.folderBtnActive)}>
            <div className={clsx(styles.folderName, sel === f.name && styles.folderNameActive)}>
              <f.icon size={13} />
              {f.name}
            </div>
            <span className={styles.folderCount}>{f.count}</span>
          </button>
        ))}
      </div>
      <div className={styles.content}>
        <div className={styles.contentTitle}>{sel}</div>
        <div className={styles.contentSub}>{FOLDERS.find((f) => f.name === sel)?.count} emails</div>
        <Card style={{ marginBottom: 12 }}>
          <SecTitle icon={Filter} label="Active Rules" />
          <Row text={`Move all ${sel} emails on arrival`} sub="AI-generated rule" badge="Active" action="Edit" />
          <Row text="Archive if unread for 90 days" sub="AI-generated rule" badge="Active" action="Edit" />
        </Card>
        <Card>
          <SecTitle icon={Sparkles} label="AI Suggested Folders" />
          {AI_SUGGESTIONS.map((s) => (
            <div key={s.name} className={styles.suggestionRow}>
              <div>
                <div className={styles.suggestionName}>{s.name}</div>
                <div className={styles.suggestionReason}>{s.reason}</div>
              </div>
              <div className={styles.suggestionBtns}>
                <button className={styles.acceptBtn}>Accept</button>
                <button className={styles.rejectBtn}>Reject</button>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
