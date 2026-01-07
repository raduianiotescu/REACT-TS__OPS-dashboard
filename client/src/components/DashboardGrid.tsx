import { useNavigate } from "react-router-dom";
import { DashboardCard } from "./DashboardCard.tsx";

export function DashboardGrid() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto auto auto",
        gap: "16px",
        marginTop: "24px",
      }}
    >
      <DashboardCard
        title="Logs"
        description="View system logs"
        onClick={() => navigate("/logs")}
      />

      <DashboardCard
        title="Alerts"
        description="Configure alerts"
        onClick={() => navigate("/alerts")}
      />
    </div>
  );
}
