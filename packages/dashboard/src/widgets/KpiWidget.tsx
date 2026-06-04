type KpiWidgetProps = {
  label: string;
  value: string;
  trend: string;
};

const cardStyle: React.CSSProperties = {
  padding: 18,
  borderRadius: 18,
  border: "1px solid rgba(16, 32, 51, 0.12)",
  background: "rgba(255, 255, 255, 0.88)"
};

export function KpiWidget({ label, value, trend }: KpiWidgetProps) {
  return (
    <article style={cardStyle}>
      <div style={{ color: "#556579", fontSize: 14 }}>{label}</div>
      <div style={{ marginTop: 10, fontSize: 34, fontWeight: 700, color: "#102033" }}>{value}</div>
      <div style={{ marginTop: 8, color: "#0f766e", fontSize: 14 }}>{trend}</div>
    </article>
  );
}