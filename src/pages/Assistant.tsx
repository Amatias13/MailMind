import { useState } from "react";
import styles from "../styles/pages/assistant.module.css";
import clsx from "clsx";

const CHIPS = ["Archive emails older than 2 years", "Find newsletters I never read", "Move invoices to Finance", "Show emails needing my reply"];

export function Assistant() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ role: "assistant", text: "Hi! I'm your MailMind AI. Tell me what to do with your inbox." }]);

  function send(text: string) {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }, { role: "assistant", text: `Running: "${text}" — I'll process that now.` }]);
    setInput("");
  }

  return (
    <div className={styles.layout}>
      <div className={styles.chips}>
        {CHIPS.map((c) => (
          <button key={c} className={styles.chip} onClick={() => send(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className={styles.messages}>
        {msgs.map((m, i) => (
          <div key={i} className={clsx(styles.msgWrap, m.role === "user" && styles.msgWrapUser)}>
            <div className={clsx(styles.bubble, m.role === "user" && styles.bubbleUser)}>{m.text}</div>
          </div>
        ))}
      </div>
      <div className={styles.inputRow}>
        <input className={styles.input} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="e.g. Archive all newsletters older than 6 months…" />
        <button className={styles.sendBtn} onClick={() => send(input)}>
          Send
        </button>
      </div>
    </div>
  );
}
