import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function Dashboard({ stats }) {
  if (!stats) return null;

  const chartData = [
    { name: "Pendientes", value: stats.pending },
    { name: "En progreso", value: stats.in_progress },
    { name: "Completadas", value: stats.done },
  ];

  return (
    <section className="dashboard">
      <div className="stat-cards">
        <StatCard label="Total" value={stats.total} accent="#4f46e5" />
        <StatCard label="Pendientes" value={stats.pending} accent="#f59e0b" />
        <StatCard label="En progreso" value={stats.in_progress} accent="#0ea5e9" />
        <StatCard label="Completadas" value={stats.done} accent="#16a34a" />
        <StatCard label="Vencidas" value={stats.overdue} accent="#dc2626" />
        <StatCard label="% Completado" value={`${stats.completion_rate}%`} accent="#7c3aed" />
      </div>

      <div className="chart-card">
        <h3>Tareas por estado</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className="stat-card" style={{ borderTopColor: accent }}>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
