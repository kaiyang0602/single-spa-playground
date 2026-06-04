import { KpiWidget } from "./widgets/KpiWidget";

const shellStyle: React.CSSProperties = {
  display: "grid",
  gap: 16,
  minHeight: 180
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gap: 16,
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))"
};

const panelStyle: React.CSSProperties = {
  padding: 18,
  borderRadius: 20,
  border: "1px solid rgba(16, 32, 51, 0.12)",
  background: "linear-gradient(135deg, rgba(255,255,255,0.96), rgba(224,242,254,0.82))",
  boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)"
};

export function DashboardApp() {
  return (
    <div style={shellStyle}>
      <div style={panelStyle}>
        <div style={{ color: "#0f766e", fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase" }}>
          Dashboard Remote
        </div>
        <h3 style={{ marginBottom: 8 }}>Plugin-ready operations surface</h3>
        <p style={{ margin: 0, color: "#556579" }}>
          This remote is mounted through single-spa and exposes widgets through Module Federation for
          downstream composition.
        </p>
      </div>

      <div style={gridStyle}>
        <KpiWidget label="Live systems" value="24" trend="+3 today" />
        <KpiWidget label="Failed jobs" value="2" trend="-5 from yesterday" />
        <KpiWidget label="Plugin slots" value="8" trend="2 remotes connected" />
      </div>
    </div>
  );
}
