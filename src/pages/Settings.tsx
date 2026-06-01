import { useState } from "react";
import { Mail, Cpu, Shield, Bell, Palette } from "lucide-react";
import { Card } from "../components/Card";
import { SecTitle } from "../components/SecTitle";
import { Toggle } from "../components/Toggle";
import { startGmailOAuth, exchangeCodeForTokens, fetchUserProfile } from "../lib/oauth";
import { useAppStore } from "../lib/store";
import styles from "../styles/pages/settings.module.css";
import clsx from "clsx";

function SettingRow({ label, sub, children }: { label: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className={styles.settingRow}>
      <div>
        <div className={styles.settingLabel}>{label}</div>
        {sub && <div className={styles.settingSub}>{sub}</div>}
      </div>
      {children}
    </div>
  );
}

export function Settings() {
  const [tab, setTab] = useState("accounts");
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { account, setAccount } = useAppStore();

  const tabs = [
    { id: "accounts", label: "Accounts", icon: Mail },
    { id: "ai", label: "AI Model", icon: Cpu },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "notifs", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  async function connectGmail() {
    try {
      setConnecting(true);
      setError(null);
      const { code } = await startGmailOAuth();
      const tokens = await exchangeCodeForTokens(code);
      const profile = await fetchUserProfile(tokens.access_token);
      setAccount({
        email: profile.email,
        name: profile.name,
        picture: profile.picture,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiresAt: Date.now() + tokens.expires_in * 1000,
      });
    } catch (e: any) {
      setError(e.message);
    } finally {
      setConnecting(false);
    }
  }

  return (
    <div className={styles.layout}>
      <div className={styles.tabs}>
        {tabs.map((tb) => (
          <button key={tb.id} onClick={() => setTab(tb.id)} className={clsx(styles.tab, tab === tb.id && styles.tabActive)}>
            <tb.icon size={13} />
            {tb.label}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {tab === "accounts" && (
          <Card>
            <SecTitle icon={Mail} label="Connected Accounts" />
            {account ? (
              <SettingRow label={account.email} sub={`Signed in as ${account.name}`}>
                <span className={styles.connectedBadge}>Connected</span>
              </SettingRow>
            ) : (
              <SettingRow label="No accounts connected" sub="Connect your Gmail to get started">
                <button className={styles.connectBtn} onClick={connectGmail} disabled={connecting}>
                  {connecting ? "Connecting…" : "Connect Gmail"}
                </button>
              </SettingRow>
            )}
            {error && <div className={styles.error}>{error}</div>}
            <SettingRow label="Add another account" sub="Gmail, Outlook, IMAP…">
              <button className={styles.addBtn}>+ Add</button>
            </SettingRow>
          </Card>
        )}

        {tab === "ai" && (
          <Card>
            <SecTitle icon={Cpu} label="AI Model Configuration" />
            <SettingRow label="AI Mode" sub="Local, cloud, or hybrid">
              <select className={styles.select}>
                <option>Local only (Ollama)</option>
                <option>Cloud (GPT-4o-mini)</option>
                <option>Hybrid</option>
              </select>
            </SettingRow>
            <SettingRow label="Local model" sub="Runs on your machine">
              <select className={styles.select}>
                <option>Phi-3 Mini (3.8B)</option>
                <option>Mistral 7B</option>
                <option>Llama 3.1 8B</option>
              </select>
            </SettingRow>
            <SettingRow label="Auto-classify new emails" sub="Run AI on every incoming email">
              <Toggle on={true} />
            </SettingRow>
            <SettingRow label="Cloud summarization" sub="Use Claude Haiku for summaries">
              <Toggle on={false} />
            </SettingRow>
          </Card>
        )}

        {tab === "privacy" && (
          <Card>
            <SecTitle icon={Shield} label="Privacy & Security" />
            <SettingRow label="Local-only mode" sub="No data leaves your device">
              <Toggle on={true} />
            </SettingRow>
            <SettingRow label="Encrypt local database" sub="SQLCipher AES-256">
              <Toggle on={true} />
            </SettingRow>
            <SettingRow label="PII redaction before cloud calls" sub="Strip names/emails before AI">
              <Toggle on={true} />
            </SettingRow>
            <SettingRow label="Analytics & crash reports" sub="Anonymous usage data">
              <Toggle on={false} />
            </SettingRow>
            <SettingRow label="Delete all local data" sub="Wipes DB + revokes tokens">
              <button className={styles.deleteBtn}>Delete</button>
            </SettingRow>
          </Card>
        )}

        {tab === "notifs" && (
          <Card>
            <SecTitle icon={Bell} label="Notifications" />
            <SettingRow label="Important email alerts" sub="High-priority notifications">
              <Toggle on={true} />
            </SettingRow>
            <SettingRow label="AI suggestion ready" sub="New cleanup suggestions available">
              <Toggle on={true} />
            </SettingRow>
            <SettingRow label="Weekly digest" sub="Inbox summary every Monday">
              <Toggle on={false} />
            </SettingRow>
            <SettingRow label="Sync errors" sub="Alert on connection failures">
              <Toggle on={true} />
            </SettingRow>
          </Card>
        )}

        {tab === "appearance" && (
          <Card>
            <SecTitle icon={Palette} label="Appearance" />
            <SettingRow label="Sidebar collapsed by default">
              <Toggle on={false} />
            </SettingRow>
            <SettingRow label="Compact email list" sub="Smaller row height in inbox">
              <Toggle on={false} />
            </SettingRow>
            <SettingRow label="Show AI badges in inbox" sub="Category pills on each email">
              <Toggle on={true} />
            </SettingRow>
          </Card>
        )}
      </div>
    </div>
  );
}
