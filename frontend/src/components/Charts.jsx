import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ReferenceLine,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line
} from "recharts";

const DONUT_COLORS = ["#2563eb", "#f59e0b", "#8b5cf6", "#10b981"];

function Charts({ type, data, threshold = 0.25, darkMode = false, modelFilter = "ALL" }) {
  const tooltipStyle = {
    backgroundColor: darkMode ? "#1e293b" : "#ffffff",
    border: darkMode ? "1px solid #334155" : "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.16)",
    fontSize: "12px",
    color: darkMode ? "#f8fafc" : "#0f172a"
  };

  const gridProps = {
    strokeDasharray: "3 3",
    stroke: darkMode ? "#334155" : "#e2e8f0",
    vertical: false
  };

  const axisStyle = {
    fill: darkMode ? "#94a3b8" : "#64748b",
    fontSize: 11.5,
    fontFamily: "Inter, sans-serif"
  };

  if (type === "multi-performance") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="date" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]} tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: darkMode ? "#cbd5e1" : "#475569" }}
          />
          {(modelFilter === "ALL" || modelFilter === "RF") && (
            <Line
              type="monotone"
              dataKey="rf_v5"
              name="random-forest-v5"
              stroke="#3b82f6"
              strokeWidth={2.2}
              dot={{ fill: "#3b82f6", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          )}
          {(modelFilter === "ALL" || modelFilter === "GB") && (
            <Line
              type="monotone"
              dataKey="gb_v3"
              name="gradient-boosting-v3"
              stroke="#10b981"
              strokeWidth={2.2}
              dot={{ fill: "#10b981", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          )}
          {modelFilter === "ALL" && (
            <Line
              type="monotone"
              dataKey="ridge_v4"
              name="ridge-regressor-v4"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: "#f59e0b", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          )}
          {modelFilter === "ALL" && (
            <Line
              type="monotone"
              dataKey="dt_v2"
              name="decision-tree-v2"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{ fill: "#8b5cf6", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (type === "drift-bars") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }} barSize={24}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="feature" tick={{ ...axisStyle, fontSize: 10.5 }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 0.45]} ticks={[0, 0.1, 0.2, 0.3, 0.4]} tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <ReferenceLine
            y={threshold}
            stroke="#ef4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
          />
          <Bar
            dataKey="score"
            name="Drift Score"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === "prediction-donut") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={72}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={entry.color || DONUT_COLORS[idx % DONUT_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <text
            x="50%"
            y="47%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontSize: "12px", fontWeight: 600, fill: darkMode ? "#f8fafc" : "#0f172a" }}
          >
            Current
          </text>
          <text
            x="50%"
            y="57%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontSize: "11px", fontWeight: 500, fill: darkMode ? "#94a3b8" : "#64748b" }}
          >
            Data
          </text>
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === "overview") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid {...gridProps} />
          <XAxis dataKey="day" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis domain={[70, 100]} tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />

          <Area
            type="monotone"
            dataKey="score"
            name="Score"
            stroke="#3b82f6"
            fill="url(#blueGrad)"
            strokeWidth={2.5}
            dot={{ fill: "#3b82f6", r: 3 }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  if (type === "classification") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="f1Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid {...gridProps} />
          <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12 }} />

          <Area
            type="monotone"
            dataKey="accuracy"
            name="Accuracy (%)"
            stroke="#3b82f6"
            fill="url(#accGrad)"
            strokeWidth={2.5}
            dot={{ fill: "#3b82f6", r: 3 }}
          />
          <Area
            type="monotone"
            dataKey="f1"
            name="F1 Score (%)"
            stroke="#10b981"
            fill="url(#f1Grad)"
            strokeWidth={2.5}
            dot={{ fill: "#10b981", r: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  if (type === "regression") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="maeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="rmseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid {...gridProps} />
          <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12 }} />

          <Area
            type="monotone"
            dataKey="mae"
            name="MAE"
            stroke="#f59e0b"
            fill="url(#maeGrad)"
            strokeWidth={2.5}
            dot={{ fill: "#f59e0b", r: 3 }}
          />
          <Area
            type="monotone"
            dataKey="rmse"
            name="RMSE"
            stroke="#ef4444"
            fill="url(#rmseGrad)"
            strokeWidth={2.5}
            dot={{ fill: "#ef4444", r: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  if (type === "drift-trend") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid {...gridProps} />
          <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12 }} />

          <Line
            type="monotone"
            dataKey="drifted_features"
            name="Drifted Features"
            stroke="#ef4444"
            strokeWidth={2.5}
            dot={{ fill: "#ef4444", r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="total_features"
            name="Total Features"
            stroke="#3b82f6"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={{ fill: "#3b82f6", r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return null;
}

export default Charts;
