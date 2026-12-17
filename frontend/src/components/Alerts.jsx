import { AlertTriangle, ArrowUpRight } from "lucide-react";

function Alerts({ alerts }) {
  return (
    <div className="alerts-card">
      <div className="section-heading">
        <div>
          <h3>Attention Required</h3>
          <p>Automatically detected performance issues</p>
        </div>

        <span className="alert-count">
          {alerts.length} Alerts
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="no-alerts">
          No significant performance deterioration detected.
        </div>
      ) : (
        alerts.map((alert, index) => (
          <div className="alert-item" key={index}>
            <div className="alert-icon">
              <AlertTriangle size={20} />
            </div>

            <div className="alert-content">
              <strong>{alert.service}</strong>
              <p>{alert.message}</p>
            </div>

            <ArrowUpRight size={18} />
          </div>
        ))
      )}
    </div>
  );
}

export default Alerts;