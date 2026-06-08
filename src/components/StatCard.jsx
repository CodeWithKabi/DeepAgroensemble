export default function StatCard({
  title,
  value,
  icon,
  trend
}) {

  return (
    <div className="stat-card">

      <div className="stat-icon">
        {icon}
      </div>

      <div className="stat-label">
        {title}
      </div>

      <div className="stat-value">
        {value}
      </div>

      <div className="stat-trend">
        {trend}
      </div>

    </div>
  );
}