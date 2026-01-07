import { scaleBand, scaleLinear } from "d3-scale";
import { max, ticks } from "d3-array";
import { timeParse, timeFormat } from "d3-time-format";
import { useMemo, useState } from "react";

type Point = {
  date: string;
  count: number;
};

type ProcessedPoint = Point & {
  parsedDate: Date;
};

type Props = {
  data: Point[];
};

const parseDate = timeParse("%Y-%m-%d");
const formatDay = timeFormat("%b %d");

export function LogsChart({ data }: Props) {
  const [hover, setHover] = useState<{
    point: ProcessedPoint;
    x: number;
    y: number;
  } | null>(null);

  const width = 800;
  const height = 320;

  const margin = {
    top: 24,
    right: 24,
    bottom: 48,
    left: 56,
  };

  const processed = useMemo<ProcessedPoint[]>(
    () =>
      data.map((d) => ({
        ...d,
        parsedDate: parseDate(d.date) ?? new Date(d.date),
      })),
    [data]
  );

  const x = useMemo(
    () =>
      scaleBand<string>()
        .domain(processed.map((d) => d.date))
        .range([margin.left, width - margin.right])
        .padding(0.25),
    [processed]
  );

  const yMax = max(processed, (d) => d.count) ?? 0;

  const y = useMemo(
    () =>
      scaleLinear()
        .domain([0, yMax])
        .nice()
        .range([height - margin.bottom, margin.top]),
    [yMax]
  );

  const yTicks = ticks(0, yMax, 5);

  return (
    <div style={{ position: "relative" }}>
      <svg width={width} height={height}>
        <g>
          {yTicks.map((t) => (
            <g key={t} transform={`translate(0, ${y(t)})`}>
              <line
                x1={margin.left}
                x2={width - margin.right}
                stroke="#e5e7eb"
              />
              <text
                x={margin.left - 8}
                dy="0.32em"
                textAnchor="end"
                fontSize={11}
                fill="#6b7280"
              >
                {t}
              </text>
            </g>
          ))}
        </g>

        {processed.map((d) => {
          const barHeight = height - margin.bottom - y(d.count);
          return (
            <rect
              key={d.date}
              x={x(d.date)}
              y={y(d.count)}
              width={x.bandwidth()}
              height={barHeight}
              rx={4}
              fill="#4f46e5"
              onMouseEnter={() => {
                const bx = x(d.date)!; 
                const by = y(d.count); 

                setHover({
                  point: d,
                  x: bx + x.bandwidth() / 2,
                  y: by, 
                });
              }}
              onMouseLeave={() => setHover(null)}
            />
          );
        })}

        {processed.map(
          (d) =>
            d.count === 0 && (
              <rect
                x={x(d.date)}
                y={margin.top}
                width={x.bandwidth()}
                height={height - margin.top - margin.bottom}
                fill="#f3f4f6"
              />
            )
        )}

        <g transform={`translate(0, ${height - margin.bottom})`}>
          {processed.map((d, i) => {
            if (i % 4 !== 0) return null; 
            const cx = x(d.date)! + x.bandwidth() / 2;
            return (
              <g key={d.date} transform={`translate(${cx}, 0)`}>
                <text y={16} textAnchor="middle" fontSize={11} fill="#6b7280">
                  {formatDay(d.parsedDate)}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {hover && (
        <div
          style={{
            position: "absolute",
            left: hover.x,
            top: hover.y,
            transform: "translate(-50%, -110%)", 
            padding: "8px 12px",
            background: "white",
            borderRadius: 8,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            fontSize: 15,
            pointerEvents: "none", 
            whiteSpace: "nowrap",
          }}
        >
          <div>{formatDay(hover.point.parsedDate)}</div>
          <strong>{hover.point.count.toLocaleString()} users</strong>
        </div>
      )}
    </div>
  );
}
