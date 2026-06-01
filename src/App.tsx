import { useState } from "react";
import { LayoutDashboard, Mail, Sparkles, FolderOpen, BarChart2, Settings, ChevronLeft, ChevronRight, Sun, Moon, RefreshCw, Plus, Trash2, Archive, Tag, ToggleLeft, ToggleRight, Bell, Shield, Cpu, Palette, TrendingUp, Inbox, Filter } from "lucide-react";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inbox", label: "Inbox", icon: Mail, badge: 342 },
  { id: "assistant", label: "AI Assistant", icon: Sparkles },
  { id: "folders", label: "Folders", icon: FolderOpen },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "settings", label: "Settings", icon: Settings },
];

function useTheme(dark: boolean) {
  return dark
    ? {
        bg: "#09090b",
        sbBg: "#0c0c0e",
        sbBorder: "#18181b",
        cardBg: "#18181b",
        cardBorder: "#27272a",
        rowBorder: "#27272a",
        text: "#FAFAFA",
        subtext: "#71717A",
        muted: "#3f3f46",
        activeNav: "#18181b",
        badge: "#27272a",
        badgeText: "#a1a1aa",
        btnBg: "#FAFAFA",
        btnText: "#18181B",
        topBorder: "#18181b",
        inputBg: "#18181b",
        dangerBg: "transparent",
        danger: "#ef4444",
        green: "#4ade80",
        greenBg: "rgba(74,222,128,0.1)",
      }
    : {
        bg: "#FAFAFA",
        sbBg: "#f4f4f5",
        sbBorder: "#e4e4e7",
        cardBg: "#ffffff",
        cardBorder: "#e4e4e7",
        rowBorder: "#f4f4f5",
        text: "#18181B",
        subtext: "#71717A",
        muted: "#a1a1aa",
        activeNav: "#ffffff",
        badge: "#f4f4f5",
        badgeText: "#71717A",
        btnBg: "#18181B",
        btnText: "#FAFAFA",
        topBorder: "#e4e4e7",
        inputBg: "#ffffff",
        dangerBg: "transparent",
        danger: "#ef4444",
        green: "#16a34a",
        greenBg: "rgba(22,163,74,0.1)",
      };
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const t = useTheme(dark);

  return (
    <div style={{ display: "flex", height: "100vh", background: t.bg, color: t.text, fontFamily: "Inter,system-ui,sans-serif", overflow: "hidden" }}>
      {/* Sidebar */}
      <aside style={{ width: collapsed ? 52 : 210, flexShrink: 0, background: t.sbBg, borderRight: `0.5px solid ${t.sbBorder}`, display: "flex", flexDirection: "column", transition: "width 0.18s ease", overflow: "hidden" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 12px 14px", borderBottom: `0.5px solid ${t.sbBorder}`, whiteSpace: "nowrap" }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: t.text, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Mail size={13} color={t.bg} />
          </div>
          {!collapsed && <span style={{ fontSize: 14, fontWeight: 500, color: t.text }}>MailMind</span>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 6px", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV.map(({ id, label, icon: Icon, badge }) => {
            const on = active === id;
            return (
              <button
                key={id}
                onClick={() => setActive(id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 8px",
                  borderRadius: 7,
                  border: "none",
                  cursor: "pointer",
                  background: on ? t.activeNav : "transparent",
                  color: on ? t.text : t.muted,
                  fontWeight: on ? 500 : 400,
                  fontSize: 12,
                  whiteSpace: "nowrap",
                  width: "100%",
                  textAlign: "left",
                  boxShadow: on && !dark ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                }}
              >
                <Icon size={14} style={{ flexShrink: 0 }} />
                {!collapsed && <span style={{ flex: 1 }}>{label}</span>}
                {!collapsed && badge && <span style={{ fontSize: 10, padding: "1px 6px", borderRadius: 99, background: t.text, color: t.bg }}>{badge}</span>}
              </button>
            );
          })}
        </nav>

        {/* User profile */}
        {!collapsed && (
          <div style={{ padding: "10px 10px 0", borderTop: `0.5px solid ${t.sbBorder}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 6px" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: t.cardBorder, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: t.text, flexShrink: 0 }}>JM</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>João Matos</div>
                <div style={{ fontSize: 10, color: t.subtext, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>joao@mailmind.app</div>
              </div>
            </div>
          </div>
        )}

        {/* Theme + collapse */}
        <div style={{ padding: "8px 6px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          <button onClick={() => setDark(!dark)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 8px", borderRadius: 7, border: "none", cursor: "pointer", background: "transparent", color: t.muted, fontSize: 12, whiteSpace: "nowrap", width: "100%" }}>
            {dark ? <Sun size={14} /> : <Moon size={14} />}
            {!collapsed && <span>{dark ? "Light mode" : "Dark mode"}</span>}
          </button>
          <button onClick={() => setCollapsed(!collapsed)} style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: 8, padding: "7px 8px", borderRadius: 7, border: "none", cursor: "pointer", background: "transparent", color: t.muted, width: "100%" }}>
            {collapsed ? (
              <ChevronRight size={14} />
            ) : (
              <>
                <ChevronLeft size={14} />
                <span style={{ fontSize: 12 }}>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "14px 24px", borderBottom: `0.5px solid ${t.topBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 500, color: t.text }}>{NAV.find((n) => n.id === active)?.label}</div>
            <div style={{ fontSize: 11, color: t.subtext, marginTop: 2 }}>Sunday, 1 June 2026</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, padding: "6px 14px", borderRadius: 7, border: `0.5px solid ${t.cardBorder}`, background: "transparent", color: t.subtext, cursor: "pointer" }}>
              <RefreshCw size={12} /> Sync
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, padding: "6px 14px", borderRadius: 7, border: "none", background: t.btnBg, color: t.btnText, cursor: "pointer", fontWeight: 500 }}>
              <Sparkles size={12} /> Run cleanup
            </button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: "auto" }}>
          {active === "dashboard" && <Dashboard t={t} />}
          {active === "inbox" && <InboxView t={t} />}
          {active === "assistant" && <Assistant t={t} />}
          {active === "folders" && <Folders t={t} />}
          {active === "analytics" && <Analytics t={t} />}
          {active === "settings" && <SettingsView t={t} />}
        </div>
      </main>
    </div>
  );
}

function Card({ t, children, style = {} }: any) {
  return <div style={{ background: t.cardBg, border: `0.5px solid ${t.cardBorder}`, borderRadius: 10, padding: 16, ...style }}>{children}</div>;
}
function SecTitle({ t, icon: Icon, label }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 500, color: t.text, marginBottom: 12 }}>
      <Icon size={13} style={{ color: t.subtext }} />
      {label}
    </div>
  );
}
function Row({ t, text, badge, action, sub }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderTop: `0.5px solid ${t.rowBorder}`, fontSize: 12, color: t.subtext }}>
      <div>
        <div style={{ color: t.text, fontSize: 12 }}>{text}</div>
        {sub && <div style={{ fontSize: 10, marginTop: 2, color: t.muted }}>{sub}</div>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginLeft: 12 }}>
        {badge && <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 99, background: t.badge, color: t.badgeText }}>{badge}</span>}
        {action && <span style={{ fontSize: 11, color: t.text, cursor: "pointer", fontWeight: 500 }}>{action}</span>}
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ t }: any) {
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
        {[
          { label: "Total emails", value: "12,847", color: t.text },
          { label: "Unread", value: "342", color: t.text },
          { label: "Newsletters", value: "1,204", color: t.text },
          { label: "Need action", value: "18", color: "#ef4444" },
        ].map((s) => (
          <Card key={s.label} t={t}>
            <div style={{ fontSize: 22, fontWeight: 500, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: t.subtext, marginTop: 4 }}>{s.label}</div>
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <Card t={t}>
          <SecTitle t={t} icon={Sparkles} label="AI Suggestions" />
          <Row t={t} text="Archive 847 old newsletters" badge="Cleanup" action="Run" />
          <Row t={t} text="Move 203 invoices to Finance" badge="Organize" action="Run" />
          <Row t={t} text="18 emails need your reply" badge="Action" action="View" />
          <Row t={t} text="Unsubscribe from 12 senders" badge="Cleanup" action="Run" />
        </Card>
        <Card t={t}>
          <SecTitle t={t} icon={BarChart2} label="Inbox Health — 74/100" />
          {[
            { label: "Organisation", 68: 68 },
            { label: "Spam-free", 68: 82 },
            { label: "Response rate", 68: 55 },
            { label: "Clutter", 68: 40 },
          ].map((b: any, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: t.subtext, marginBottom: 4 }}>
                <span>{b.label}</span>
                <span>{b[68]}%</span>
              </div>
              <div style={{ height: 4, borderRadius: 99, background: t.cardBorder }}>
                <div style={{ height: 4, borderRadius: 99, width: `${b[68]}%`, background: t.text, opacity: 0.6 }} />
              </div>
            </div>
          ))}
        </Card>
      </div>
      <Card t={t}>
        <SecTitle t={t} icon={RefreshCw} label="Recent Activity" />
        <Row t={t} text="203 emails moved → Finance/Invoices" badge="Done" />
        <Row t={t} text="Gmail synced · 12,847 emails indexed" badge="Done" />
        <Row t={t} text="AI classified 340 new emails" badge="AI" />
      </Card>
    </div>
  );
}

// ─── INBOX ───────────────────────────────────────────────────────────────────
const EMAILS = [
  { id: 1, from: "GitHub", subject: "Your PR was merged", preview: "mailmind/core: feat: add IMAP sync engine", tag: "Work", time: "09:14", read: false },
  { id: 2, from: "Stripe", subject: "Invoice #1042 — $49.00", preview: "Your monthly invoice is ready to view.", tag: "Finance", time: "08:30", read: false },
  { id: 3, from: "Substack", subject: "This week in AI", preview: "GPT-5 rumors, Claude updates, and more…", tag: "Newsletter", time: "07:00", read: true },
  { id: 4, from: "Linear", subject: "[MailMind] Bug: OAuth flow", preview: "Assigned to you by João", tag: "Work", time: "Yesterday", read: true },
  { id: 5, from: "Amazon", subject: "Your order has shipped", preview: "Estimated delivery: Thursday, June 5", tag: "Shopping", time: "Yesterday", read: true },
];
function InboxView({ t }: any) {
  const [sel, setSel] = useState(1);
  const email = EMAILS.find((e) => e.id === sel);
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <div style={{ width: 260, borderRight: `0.5px solid ${t.cardBorder}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "12px 16px", borderBottom: `0.5px solid ${t.cardBorder}` }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>Inbox</div>
          <div style={{ fontSize: 11, color: t.subtext }}>342 unread</div>
        </div>
        {EMAILS.map((e) => (
          <button
            key={e.id}
            onClick={() => setSel(e.id)}
            style={{ textAlign: "left", padding: "12px 16px", borderBottom: `0.5px solid ${t.rowBorder}`, background: sel === e.id ? t.cardBg : "transparent", borderLeft: sel === e.id ? `2px solid ${t.text}` : "2px solid transparent", cursor: "pointer", color: t.text, width: "100%" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
              <span style={{ fontSize: 12, fontWeight: e.read ? 400 : 600, color: t.text }}>{e.from}</span>
              <span style={{ fontSize: 10, color: t.muted }}>{e.time}</span>
            </div>
            <div style={{ fontSize: 11, color: e.read ? t.subtext : t.text, marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.subject}</div>
            <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 99, background: t.badge, color: t.badgeText }}>{e.tag}</span>
          </button>
        ))}
      </div>
      <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
        {email && (
          <>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 500, color: t.text, marginBottom: 4 }}>{email.subject}</div>
              <div style={{ fontSize: 12, color: t.subtext }}>
                From: <span style={{ color: t.text }}>{email.from}</span> · {email.time}
              </div>
            </div>
            <Card t={t} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, fontSize: 11, color: t.subtext }}>
                <Sparkles size={11} /> AI Summary
              </div>
              <div style={{ fontSize: 13, color: t.text }}>{email.preview}</div>
            </Card>
            <div style={{ display: "flex", gap: 8 }}>
              {["Reply", "Archive", "Move"].map((a) => (
                <button key={a} style={{ fontSize: 12, padding: "6px 14px", borderRadius: 7, border: `0.5px solid ${t.cardBorder}`, background: t.cardBg, color: t.text, cursor: "pointer" }}>
                  {a}
                </button>
              ))}
              <button style={{ fontSize: 12, padding: "6px 14px", borderRadius: 7, border: "0.5px solid #ef444430", background: "transparent", color: "#ef4444", cursor: "pointer" }}>Delete</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── ASSISTANT ───────────────────────────────────────────────────────────────
const CHIPS = ["Archive emails older than 2 years", "Find newsletters I never read", "Move invoices to Finance", "Show emails needing my reply"];
function Assistant({ t }: any) {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ role: "assistant", text: "Hi! I'm your MailMind AI. Tell me what to do with your inbox." }]);
  function send(text: string) {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }, { role: "assistant", text: `Running: "${text}" — I'll process that now.` }]);
    setInput("");
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", gap: 8, padding: "12px 24px", borderBottom: `0.5px solid ${t.cardBorder}`, flexWrap: "wrap" }}>
        {CHIPS.map((c) => (
          <button key={c} onClick={() => send(c)} style={{ fontSize: 11, padding: "5px 12px", borderRadius: 99, border: `0.5px solid ${t.cardBorder}`, background: t.cardBg, color: t.subtext, cursor: "pointer" }}>
            {c}
          </button>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: 480, fontSize: 13, padding: "10px 14px", borderRadius: 12, background: m.role === "user" ? t.text : t.cardBg, color: m.role === "user" ? t.bg : t.text, border: m.role === "user" ? "none" : `0.5px solid ${t.cardBorder}` }}>{m.text}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: "12px 24px", borderTop: `0.5px solid ${t.cardBorder}`, display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          placeholder="e.g. Archive all newsletters older than 6 months…"
          style={{ flex: 1, background: t.inputBg, border: `0.5px solid ${t.cardBorder}`, borderRadius: 8, padding: "9px 14px", fontSize: 13, color: t.text, outline: "none" }}
        />
        <button onClick={() => send(input)} style={{ padding: "9px 18px", borderRadius: 8, border: "none", background: t.btnBg, color: t.btnText, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
          Send
        </button>
      </div>
    </div>
  );
}

// ─── FOLDERS ─────────────────────────────────────────────────────────────────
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
function Folders({ t }: any) {
  const [sel, setSel] = useState("Inbox");
  return (
    <div style={{ display: "flex", height: "100%" }}>
      {/* Folder tree */}
      <div style={{ width: 220, borderRight: `0.5px solid ${t.cardBorder}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "12px 16px", borderBottom: `0.5px solid ${t.cardBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: t.text }}>Folders</span>
          <button style={{ border: "none", background: "transparent", cursor: "pointer", color: t.subtext }}>
            <Plus size={14} />
          </button>
        </div>
        {FOLDERS.map((f) => (
          <button
            key={f.name}
            onClick={() => setSel(f.name)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "9px 16px",
              border: "none",
              borderLeft: sel === f.name ? `2px solid ${t.text}` : "2px solid transparent",
              background: sel === f.name ? t.cardBg : "transparent",
              cursor: "pointer",
              color: t.text,
              fontSize: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: sel === f.name ? t.text : t.subtext }}>
              <f.icon size={13} />
              {f.name}
            </div>
            <span style={{ fontSize: 10, padding: "1px 6px", borderRadius: 99, background: t.badge, color: t.badgeText }}>{f.count}</span>
          </button>
        ))}
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 500, color: t.text, marginBottom: 4 }}>{sel}</div>
          <div style={{ fontSize: 12, color: t.subtext }}>{FOLDERS.find((f) => f.name === sel)?.count} emails</div>
        </div>

        <Card t={t} style={{ marginBottom: 12 }}>
          <SecTitle t={t} icon={Filter} label="Active Rules" />
          <Row t={t} text={`Move all ${sel} emails on arrival`} sub="AI-generated rule" badge="Active" action="Edit" />
          <Row t={t} text="Archive if unread for 90 days" sub="AI-generated rule" badge="Active" action="Edit" />
        </Card>

        <Card t={t}>
          <SecTitle t={t} icon={Sparkles} label="AI Suggested Folders" />
          {AI_SUGGESTIONS.map((s) => (
            <div key={s.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderTop: `0.5px solid ${t.rowBorder}` }}>
              <div>
                <div style={{ fontSize: 12, color: t.text, fontWeight: 500 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: t.subtext, marginTop: 2 }}>{s.reason}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ fontSize: 11, padding: "4px 10px", borderRadius: 6, border: `0.5px solid ${t.cardBorder}`, background: "transparent", color: t.text, cursor: "pointer" }}>Accept</button>
                <button style={{ fontSize: 11, padding: "4px 10px", borderRadius: 6, border: "none", background: "transparent", color: t.muted, cursor: "pointer" }}>Reject</button>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ─── ANALYTICS ───────────────────────────────────────────────────────────────
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const VOLUMES = [48, 72, 61, 89, 54, 23, 41];
const MAX_V = Math.max(...VOLUMES);
const CATS = [
  { label: "Work", pct: 34, color: "#FAFAFA" },
  { label: "Newsletter", pct: 28, color: "#71717A" },
  { label: "Finance", pct: 18, color: "#a1a1aa" },
  { label: "Shopping", pct: 12, color: "#3f3f46" },
  { label: "Other", pct: 8, color: "#27272a" },
];
function Analytics({ t }: any) {
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
        {[
          { label: "Emails this week", value: "387", sub: "+12% vs last week" },
          { label: "Avg per day", value: "55", sub: "Down from 68" },
          { label: "Cleaned up", value: "1,047", sub: "This month" },
          { label: "Time saved", value: "4.2h", sub: "Est. this month" },
        ].map((s) => (
          <Card key={s.label} t={t}>
            <div style={{ fontSize: 20, fontWeight: 500, color: t.text }}>{s.value}</div>
            <div style={{ fontSize: 11, color: t.subtext, marginTop: 3 }}>{s.label}</div>
            <div style={{ fontSize: 10, color: t.muted, marginTop: 2 }}>{s.sub}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
        {/* Bar chart */}
        <Card t={t}>
          <SecTitle t={t} icon={TrendingUp} label="Email Volume — Last 7 Days" />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
            {DAYS.map((d, i) => (
              <div key={d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", background: t.text, opacity: 0.7, borderRadius: 4, height: `${(VOLUMES[i] / MAX_V) * 100}px`, minHeight: 4 }} />
                <span style={{ fontSize: 10, color: t.muted }}>{d}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Category breakdown */}
        <Card t={t}>
          <SecTitle t={t} icon={Filter} label="By Category" />
          {CATS.map((c) => (
            <div key={c.label} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: t.subtext, marginBottom: 3 }}>
                <span>{c.label}</span>
                <span>{c.pct}%</span>
              </div>
              <div style={{ height: 4, borderRadius: 99, background: t.cardBorder }}>
                <div style={{ height: 4, borderRadius: 99, width: `${c.pct}%`, background: c.color }} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      <Card t={t}>
        <SecTitle t={t} icon={Archive} label="Cleanup History" />
        <Row t={t} text="Archived 847 newsletters" sub="Jun 1, 2026" badge="847 emails" action="Undo" />
        <Row t={t} text="Moved 203 invoices → Finance" sub="May 30, 2026" badge="203 emails" />
        <Row t={t} text="Deleted 312 promotional emails" sub="May 28, 2026" badge="312 emails" action="Review" />
      </Card>
    </div>
  );
}

// ─── SETTINGS ────────────────────────────────────────────────────────────────
function Toggle({ t, on }: any) {
  const [val, setVal] = useState(on);
  return (
    <button onClick={() => setVal(!val)} style={{ border: "none", background: "transparent", cursor: "pointer", color: val ? t.text : t.muted, padding: 0 }}>
      {val ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
    </button>
  );
}
function SettingRow({ t, label, sub, children }: any) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderTop: `0.5px solid ${t.rowBorder}` }}>
      <div>
        <div style={{ fontSize: 13, color: t.text }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>{sub}</div>}
      </div>
      {children}
    </div>
  );
}
function SettingsView({ t }: any) {
  const [tab, setTab] = useState("accounts");
  const tabs = [
    { id: "accounts", label: "Accounts", icon: Mail },
    { id: "ai", label: "AI Model", icon: Cpu },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "notifs", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];
  return (
    <div style={{ display: "flex", height: "100%" }}>
      {/* Settings sidebar */}
      <div style={{ width: 180, borderRight: `0.5px solid ${t.cardBorder}`, padding: "12px 8px", flexShrink: 0 }}>
        {tabs.map((tb) => (
          <button
            key={tb.id}
            onClick={() => setTab(tb.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              width: "100%",
              padding: "8px 10px",
              borderRadius: 7,
              border: "none",
              background: tab === tb.id ? t.cardBg : "transparent",
              color: tab === tb.id ? t.text : t.muted,
              fontSize: 12,
              cursor: "pointer",
              textAlign: "left",
              fontWeight: tab === tb.id ? 500 : 400,
              boxShadow: tab === tb.id && t.cardBg !== "transparent" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
            }}
          >
            <tb.icon size={13} />
            {tb.label}
          </button>
        ))}
      </div>

      {/* Settings content */}
      <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
        {tab === "accounts" && (
          <>
            <Card t={t} style={{ marginBottom: 12 }}>
              <SecTitle t={t} icon={Mail} label="Connected Accounts" />
              <SettingRow t={t} label="joao@gmail.com" sub="Gmail · Last sync 2 min ago">
                <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 99, background: t.greenBg, color: t.green }}>Connected</span>
              </SettingRow>
              <SettingRow t={t} label="Add email account" sub="Gmail, Outlook, IMAP…">
                <button style={{ fontSize: 11, padding: "4px 12px", borderRadius: 6, border: `0.5px solid ${t.cardBorder}`, background: "transparent", color: t.text, cursor: "pointer" }}>+ Add</button>
              </SettingRow>
            </Card>
          </>
        )}
        {tab === "ai" && (
          <Card t={t}>
            <SecTitle t={t} icon={Cpu} label="AI Model Configuration" />
            <SettingRow t={t} label="AI Mode" sub="Choose between local, cloud, or hybrid">
              <select style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6, border: `0.5px solid ${t.cardBorder}`, background: t.inputBg, color: t.text, cursor: "pointer" }}>
                <option>Local only (Ollama)</option>
                <option>Cloud (GPT-4o-mini)</option>
                <option>Hybrid</option>
              </select>
            </SettingRow>
            <SettingRow t={t} label="Local model" sub="Runs on your machine, no data sent">
              <select style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6, border: `0.5px solid ${t.cardBorder}`, background: t.inputBg, color: t.text, cursor: "pointer" }}>
                <option>Phi-3 Mini (3.8B)</option>
                <option>Mistral 7B</option>
                <option>Llama 3.1 8B</option>
              </select>
            </SettingRow>
            <SettingRow t={t} label="Auto-classify new emails" sub="Run AI on every incoming email">
              <Toggle t={t} on={true} />
            </SettingRow>
            <SettingRow t={t} label="Cloud summarization" sub="Use Claude Haiku for thread summaries">
              <Toggle t={t} on={false} />
            </SettingRow>
          </Card>
        )}
        {tab === "privacy" && (
          <Card t={t}>
            <SecTitle t={t} icon={Shield} label="Privacy & Security" />
            <SettingRow t={t} label="Local-only mode" sub="No email data ever leaves your device">
              <Toggle t={t} on={true} />
            </SettingRow>
            <SettingRow t={t} label="Encrypt local database" sub="SQLCipher AES-256 encryption">
              <Toggle t={t} on={true} />
            </SettingRow>
            <SettingRow t={t} label="PII redaction before cloud calls" sub="Strip names/emails before sending to AI">
              <Toggle t={t} on={true} />
            </SettingRow>
            <SettingRow t={t} label="Analytics & crash reports" sub="Anonymous usage data to improve MailMind">
              <Toggle t={t} on={false} />
            </SettingRow>
            <SettingRow t={t} label="Delete all local data" sub="Wipes database and revokes OAuth tokens">
              <button style={{ fontSize: 11, padding: "4px 12px", borderRadius: 6, border: "0.5px solid #ef444440", background: "transparent", color: "#ef4444", cursor: "pointer" }}>Delete</button>
            </SettingRow>
          </Card>
        )}
        {tab === "notifs" && (
          <Card t={t}>
            <SecTitle t={t} icon={Bell} label="Notifications" />
            <SettingRow t={t} label="Important email alerts" sub="Notify when high-priority email arrives">
              <Toggle t={t} on={true} />
            </SettingRow>
            <SettingRow t={t} label="AI suggestion ready" sub="Notify when AI has new cleanup suggestions">
              <Toggle t={t} on={true} />
            </SettingRow>
            <SettingRow t={t} label="Weekly digest" sub="Summary of inbox activity every Monday">
              <Toggle t={t} on={false} />
            </SettingRow>
            <SettingRow t={t} label="Sync errors" sub="Alert on connection or sync failures">
              <Toggle t={t} on={true} />
            </SettingRow>
          </Card>
        )}
        {tab === "appearance" && (
          <Card t={t}>
            <SecTitle t={t} icon={Palette} label="Appearance" />
            <SettingRow t={t} label="Theme" sub="Light or dark interface">
              <select style={{ fontSize: 12, padding: "4px 10px", borderRadius: 6, border: `0.5px solid ${t.cardBorder}`, background: t.inputBg, color: t.text, cursor: "pointer" }}>
                <option>Dark</option>
                <option>Light</option>
                <option>System</option>
              </select>
            </SettingRow>
            <SettingRow t={t} label="Sidebar collapsed by default" sub="Start with sidebar in compact mode">
              <Toggle t={t} on={false} />
            </SettingRow>
            <SettingRow t={t} label="Compact email list" sub="Smaller row height in inbox">
              <Toggle t={t} on={false} />
            </SettingRow>
            <SettingRow t={t} label="Show AI badges in inbox" sub="Category pills on each email row">
              <Toggle t={t} on={true} />
            </SettingRow>
          </Card>
        )}
      </div>
    </div>
  );
}
