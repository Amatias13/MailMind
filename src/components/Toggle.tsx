import { useState } from "react";
import { ToggleLeft, ToggleRight } from "lucide-react";
import styles from "../styles/components/toggle.module.css";

export function Toggle({ on }: { on: boolean }) {
  const [val, setVal] = useState(on);
  return (
    <button className={styles.btn} onClick={() => setVal(!val)}>
      {val ? <ToggleRight size={22} className={styles.on} /> : <ToggleLeft size={22} className={styles.off} />}
    </button>
  );
}
