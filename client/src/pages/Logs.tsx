import { useMemo, useState } from "react";
import { LogsChart } from "../components/LogsChart";
import { MOCK_ENDPOINT_SERIES, type EndpointSeries } from "../mocks/logSeries"; 

export default function Logs() {
  const [selectedId, setSelectedId] = useState<string>(MOCK_ENDPOINT_SERIES[0].id);

  const series = useMemo<EndpointSeries>(() => {
    return (
      MOCK_ENDPOINT_SERIES.find((s) => s.id === selectedId) ??
      MOCK_ENDPOINT_SERIES[0]
    );
  }, [selectedId]);

  return (
    <>
      <h1>Logs</h1>

      <div style={{ margin: "12px 0" }}>
        <label style={{ marginRight: 8 }}>Endpoint:</label>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          {MOCK_ENDPOINT_SERIES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.id}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 8, opacity: 0.8 }}>
        <strong>{series.name}</strong>
      </div>

      <LogsChart data={series.data} />
    </>
  );
}
