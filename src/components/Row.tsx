import styles from "../styles/components/row.module.css";

interface RowProps {
  text: string;
  sub?: string;
  badge?: string;
  action?: string;
  onAction?: () => void;
}

export function Row({ text, sub, badge, action, onAction }: RowProps) {
  return (
    <div className={styles.row}>
      <div className={styles.left}>
        <span className={styles.text}>{text}</span>
        {sub && <span className={styles.sub}>{sub}</span>}
      </div>
      <div className={styles.right}>
        {badge && <span className={styles.badge}>{badge}</span>}
        {action && (
          <button className={styles.action} onClick={onAction}>
            {action}
          </button>
        )}
      </div>
    </div>
  );
}
