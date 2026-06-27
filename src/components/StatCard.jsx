export default function StatCard({ label, value, color, bg, Icon }) {
  return (
    <div className="tf-stat-card">
      <div>
        <div className="tf-stat-label">{label}</div>
        <div className="tf-stat-value tf-mono">{value}</div>
      </div>
      <div className="tf-stat-icon" style={{ background: bg, color }}>
        <Icon size={17} />
      </div>
    </div>
  );
}
