import { RefreshCw, Sparkles } from "lucide-react";
import styles from "../styles/topBar.module.css";

const LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  inbox: "Inbox",
  assistant: "AI Assistant",
  folders: "Folders",
  analytics: "Analytics",
  settings: "Settings",
};

export function TopBar({ active }: { active: string }) {
  return (
    <div className={styles.topBar}>
      <div>
        <div className={styles.title}>{LABELS[active]}</div>
        <div className={styles.sub}>Sunday, 1 June 2026</div>
      </div>
      <div className={styles.actions}>
        <button className={styles.btnSecondary}>
          <RefreshCw size={12} /> Sync
        </button>
        <button className={styles.btnPrimary}>
          <Sparkles size={12} /> Run cleanup
        </button>
      </div>
    </div>
  );
}
