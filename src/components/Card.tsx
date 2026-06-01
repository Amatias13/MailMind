import styles from "../styles/components/card.module.css";

export function Card({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className={styles.card} style={style}>
      {children}
    </div>
  );
}
