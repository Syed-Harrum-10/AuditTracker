
interface SidebarProps {
  role: "Admin" | "Member";
  activePage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const Sidebar = ({
  role,
  activePage,
  onNavigate,
  onLogout,
}: SidebarProps) => {
  const adminPages = ["Overview", "Tasks", "Members", "Audit Logs"];
  const memberPages = ["Overview", "My Tasks"];

  const pages = role === "Admin" ? adminPages : memberPages;

  return (
    <aside style={styles.sidebar}>
      <div style={styles.brand}>
        <div style={styles.logo}>A</div>
        <span>AuditTracker</span>
      </div>

      <div style={styles.section}>WORKSPACE</div>

      <nav>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onNavigate(page)}
            style={{
              ...styles.navItem,
              ...(activePage === page ? styles.active : {}),
            }}
          >
            <span>{icons[page] || "•"}</span>
            {page}
          </button>
        ))}
      </nav>

      <div style={styles.bottom}>
        <div style={styles.profile}>
          <div style={styles.avatar}>{role[0]}</div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600 }}>{role}</div>
            <div style={{ fontSize: "11px", color: "#94a3b8" }}>
              Workspace account
            </div>
          </div>
        </div>

        <button style={styles.logout} onClick={onLogout}>
          Sign out
        </button>
      </div>
    </aside>
  );
};

const icons: Record<string, string> = {
  Overview: "⌂",
  Tasks: "▤",
  Members: "♙",
  "Audit Logs": "◷",
  "My Tasks": "✓",
};

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: "245px",
    minHeight: "100vh",
    background: "#111827",
    borderRight: "1px solid #26344c",
    padding: "24px 16px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    color: "#e2e8f0",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "17px",
    fontWeight: 700,
    marginBottom: "48px",
  },
  logo: {
    width: "34px",
    height: "34px",
    borderRadius: "9px",
    background: "#6366f1",
    display: "grid",
    placeItems: "center",
    fontWeight: 700,
  },
  section: {
    fontSize: "10px",
    color: "#64748b",
    letterSpacing: "1.5px",
    fontWeight: 700,
    marginBottom: "14px",
    paddingLeft: "12px",
  },
  navItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    marginBottom: "5px",
    border: "none",
    borderRadius: "8px",
    background: "transparent",
    color: "#94a3b8",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "13px",
  },
  active: {
    background: "#252f49",
    color: "#a5b4fc",
  },
  bottom: {
    marginTop: "auto",
  },
  profile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 8px",
    borderTop: "1px solid #26344c",
  },
  avatar: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    background: "#334155",
    display: "grid",
    placeItems: "center",
    fontWeight: 700,
  },
  logout: {
    width: "100%",
    padding: "11px",
    background: "transparent",
    border: "1px solid #334155",
    borderRadius: "8px",
    color: "#cbd5e1",
    cursor: "pointer",
  },
};

export default Sidebar;
