import { ArrowUpRight } from "lucide-react";

function ServiceTable({ services }) {
  return (
    <div className="table-card">
      <div className="section-heading">
        <div>
          <h3>Service Performance</h3>
          <p>Detailed overview of monitored services</p>
        </div>

        <span className="service-count">
          {services.length} Services
        </span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Requests</th>
              <th>Errors</th>
              <th>Error Rate</th>
              <th>Avg. P95 Latency</th>
              <th>Total Cost</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {services.map((service) => {
              const status =
                service.errorRate > 1 || service.avgLatency > 800
                  ? "Critical"
                  : service.errorRate > 0.5 ||
                    service.avgLatency > 400
                  ? "Warning"
                  : "Healthy";

              return (
                <tr key={service.service}>
                  <td className="service-name">
                    <span className="service-dot"></span>
                    {service.service}
                  </td>

                  <td>{service.requests.toLocaleString("en-US")}</td>

                  <td>{service.errors.toLocaleString("en-US")}</td>

                  <td>{service.errorRate}%</td>

                  <td>
                    {service.avgLatency === null
                      ? "N/A"
                      : `${service.avgLatency} ms`}
                  </td>

                  <td>${service.cost.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}</td>

                  <td>
                    <span className={`status ${status.toLowerCase()}`}>
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ServiceTable;