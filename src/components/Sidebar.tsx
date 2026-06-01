import { Mail, ChevronLeft, ChevronRight, Sun, Moon, LayoutDashboard, Sparkles, FolderOpen, BarChart2, Settings } from "lucide-react";
import styles from "../styles/sidebar.module.css";
import clsx from "clsx";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inbox", label: "Inbox", icon: Mail, badge: 342 },
  { id: "assistant", label: "AI Assistant", icon: Sparkles },
  { id: "folders", label: "Folders", icon: FolderOpen },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  active: string;
  collapsed: boolean;
  dark: boolean;
  onNav: (id: string) => void;
  onToggleDark: () => void;
  onToggleCollapse: () => void;
}

export function Sidebar({ active, collapsed, dark, onNav, onToggleDark, onToggleCollapse }: SidebarProps) {
  return (
    <aside className={styles.sidebar} style={{ width: collapsed ? 52 : 210 }}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Mail size={13} />
        </div>
        {!collapsed && <span className={styles.logoName}>MailMind</span>}
      </div>

      <nav className={styles.nav}>
        {NAV.map(({ id, label, icon: Icon, badge }) => (
          <button key={id} onClick={() => onNav(id)} className={clsx(styles.navItem, active === id && styles.navItemActive)}>
            <Icon size={14} style={{ flexShrink: 0 }} />
            {!collapsed && <span style={{ flex: 1 }}>{label}</span>}
            {!collapsed && badge && <span className={styles.navBadge}>{badge}</span>}
          </button>
        ))}
      </nav>

      {!collapsed && (
        <div className={styles.user}>
          <div className={styles.userInner}>
            <div className={styles.avatar}>JM</div>
            <div style={{ minWidth: 0 }}>
              <div className={styles.userName}>João Matos</div>
              <div className={styles.userEmail}>joao@mailmind.app</div>
            </div>
          </div>
        </div>
      )}

      <div className={styles.bottom}>
        <button className={styles.bottomBtn} onClick={onToggleDark}>
          {dark ? <Sun size={14} /> : <Moon size={14} />}
          {!collapsed && <span>{dark ? "Light mode" : "Dark mode"}</span>}
        </button>
        <button className={styles.bottomBtn} onClick={onToggleCollapse} style={{ justifyContent: collapsed ? "center" : "flex-start" }}>
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <>
              <ChevronLeft size={14} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
