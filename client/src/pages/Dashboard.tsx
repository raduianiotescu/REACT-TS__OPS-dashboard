import { DashboardGrid } from "../components/DashboardGrid.tsx";

export default function Dashboard() {
  return (
    <div style={{ padding: "24px" }}>
      <h1>Welcome, User!</h1>

      <DashboardGrid />
    </div>
  );
}
