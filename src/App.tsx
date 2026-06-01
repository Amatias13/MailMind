import { useState, useEffect } from "react";
import { applyTheme } from "./lib/theme";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { Dashboard } from "./pages/Dashboard";
import { Inbox } from "./pages/Inbox";
import { Assistant } from "./pages/Assistant";
import { Folders } from "./pages/Folders";
import { Analytics } from "./pages/Analytics";
import { Settings } from "./pages/Settings";

export default function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    applyTheme(dark);
  }, [dark]);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar active={active} collapsed={collapsed} dark={dark} onNav={setActive} onToggleDark={() => setDark(!dark)} onToggleCollapse={() => setCollapsed(!collapsed)} />
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--color-bg)", color: "var(--color-text)", fontFamily: "Inter,system-ui,sans-serif" }}>
        <TopBar active={active} />
        <div style={{ flex: 1, overflow: "auto" }}>
          {active === "dashboard" && <Dashboard />}
          {active === "inbox" && <Inbox />}
          {active === "assistant" && <Assistant />}
          {active === "folders" && <Folders />}
          {active === "analytics" && <Analytics />}
          {active === "settings" && <Settings />}
        </div>
      </main>
    </div>
  );
}
