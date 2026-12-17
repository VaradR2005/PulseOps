import {
  Activity,
  AlertTriangle,
  DollarSign,
  Zap,
} from "lucide-react";

const icons = {
  requests: Zap,
  errors: AlertTriangle,
  rate: Activity,
  cost: DollarSign,
};

function StatCard({ title, value, subtitle, type, color }) {
  const Icon = icons[type];

  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2>{value}</h2>

      <p>{subtitle}</p>
    </div>
  );
}

export default StatCard;