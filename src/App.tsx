import React, { useState } from "react";
import {
  LayoutDashboard,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  Database,
  BarChart3,
} from "lucide-react";

// Mock tokens for the three tabs
const TAB_TOKENS: Record<string, string> = {
  Overview: "6d69b525-bf68-4399-980a-638b88bd7680",
  Sales: "6d69b525-bf68-4399-980a-638b88bd7680",
  Operations: "6d69b525-bf68-4399-980a-638b88bd7680",
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");

  const tabs = Object.keys(TAB_TOKENS);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarCollapsed ? "slim" : ""}`}>
        <div className="sidebar-header">
          {!isSidebarCollapsed && (
            <h2
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "var(--primary)",
              }}
            >
              DataBrain
            </h2>
          )}
          <button
            className="collapse-btn"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          >
            {isSidebarCollapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            active={activeNav === "Dashboard"}
            onClick={() => setActiveNav("Dashboard")}
          />
          <NavItem
            icon={<BarChart3 size={20} />}
            label="Analytics"
            active={activeNav === "Analytics"}
            onClick={() => setActiveNav("Analytics")}
          />
          <NavItem
            icon={<Database size={20} />}
            label="Data Sources"
            active={activeNav === "Data Sources"}
            onClick={() => setActiveNav("Data Sources")}
          />
          <div
            style={{
              margin: "20px 0",
              borderTop: "1px solid var(--border-color)",
            }}
          />
          <NavItem
            icon={<Settings size={20} />}
            label="Settings"
            active={activeNav === "Settings"}
            onClick={() => setActiveNav("Settings")}
          />
          <NavItem
            icon={<User size={20} />}
            label="Profile"
            active={activeNav === "Profile"}
            onClick={() => setActiveNav("Profile")}
          />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Navbar with Tabs */}
        <header className="navbar">
          <div className="tabs">
            {tabs.map((tab) => (
              <div
                key={tab}
                className={`tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "0.875rem", fontWeight: 600 }}>Demo User</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                Admin
              </p>
            </div>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: "#e2e8f0",
                display: "flex",
                alignItems: "center",
                justifyItems: "center",
                overflow: "hidden",
              }}
            >
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                alt="avatar"
              />
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="dashboard-container">
          <div style={{ marginBottom: "24px" }}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
              {activeTab} Analytics
            </h1>
            <p style={{ color: "var(--text-muted)" }}>
              Viewing real-time data for {activeTab.toLowerCase()} department.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "var(--bg-card)",
              borderRadius: "12px",
              border: "1px solid var(--border-color)",
              minHeight: "600px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              overflow: "hidden",
            }}
          >
            <dbn-dashboard
              token={TAB_TOKENS[activeTab]}
              dashboard-id={"testtt"}
              options={JSON.stringify({
                hideDashboardName: true,
                isModifyUrl: false,
                shouldFitFullScreen: true,
              })}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => {
  return (
    <div className={`nav-item ${active ? "active" : ""}`} onClick={onClick}>
      <span className="nav-icon">{icon}</span>
      <span className="nav-label">{label}</span>
    </div>
  );
};

export default App;

// TypeScript declaration for the web component
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "dbn-dashboard": any;
    }
  }
}
