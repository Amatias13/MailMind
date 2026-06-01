import { LucideIcon } from "lucide-react";
import styles from "../styles/components/sectitle.module.css";

export function SecTitle({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className={styles.title}>
      <Icon size={13} className={styles.icon} />
      {label}
    </div>
  );
}
