import {
  LayoutDashboard,
  Activity,
  Server,
  Bell,
  Settings,
  Zap,
  ChartNoAxesCombined,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Zap size={22} />
        </div>
        <div>
          <h2>PulseOps</h2>
          <span>OPERATIONS CENTER</span>
        </div>
      </div>

      <div className="workspace">
        <span>WORKSPACE</span>
        <h4>Production Environment</h4>
        <small>● All systems monitored</small>
      </div>

      <p className="nav-heading">MONITORING</p>

      <nav>
        <a className="nav-item active">
          <LayoutDashboard size={19} />
          Overview
        </a>

        <a className="nav-item">
          <Server size={19} />
          Services
        </a>

        <a className="nav-item">
          <Activity size={19} />
          Performance
        </a>

        <a className="nav-item">
          <ChartNoAxesCombined size={19} />
          Analytics
        </a>

        <a className="nav-item">
          <Bell size={19} />
          Alerts
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-item">
          <Settings size={19} />
          Settings
        </a>

        <div className="profile">
          <div className="avatar">OP</div>
          <div>
            <strong>Operations Team</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;