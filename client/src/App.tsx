import { Link, Routes, Route, Outlet } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Logs from "./pages/Logs.tsx";
import Alerts from "./pages/Alerts.tsx"

function AppShell() {
  const { theme, toggle } = useContext(ThemeContext);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "200px 1fr",
        minHeight: "100vh",
      }}
    >
      <aside
        style={{
          borderRight: "1px solid var(--border)",
          padding: 16,
          background: "var(--panel)",
        }}
      >
        <h1 style={{ fontSize: 18, marginBottom: 12 }}>Ops Dashboard</h1>
        <nav style={{ display: "grid", gap: 8 }}>
          <Link to="/">Dashboard</Link>
          <Link to="/logs">Logs</Link>
          <Link to="/alerts">Alerts</Link>
        </nav>
      </aside>
      <main style={{ padding: 16 }}>
        <header
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: 12,
          }}
        >
          <button
            onClick={toggle}
            style={{
              border: "1px solid var(--border)",
              background: "var(--panel)",
              padding: "6px 10px",
              borderRadius: 6,
            }}
            aria-label="Toggle theme"
            title={`Current: ${theme}`}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="logs" element={<Logs />} />
        <Route path="alerts" element={<Alerts />} />
      </Route>
    </Routes>
  );
}
