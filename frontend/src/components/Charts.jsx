import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

function Charts({ usage, services }) {
  const dailyData = Object.values(
    usage.reduce((acc, item) => {
      if (!acc[item.date]) {
        acc[item.date] = {
          date: item.date.slice(5),
          requests: 0,
          errors: 0,
        };
      }

      acc[item.date].requests += item.requests;
      acc[item.date].errors += item.errors;

      return acc;
    }, {})
  );

  const costData = services.map((item) => ({
    service: item.service,
    cost: item.cost,
  }));

  return (
    <div className="charts-grid">
      <div className="chart-card">
        <div className="chart-heading">
          <div>
            <h3>Traffic Overview</h3>
            <p>Daily request volume</p>
          </div>
          <span className="chart-label">REQUESTS</span>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(value) =>
                `${(value / 1000).toFixed(0)}K`
              }
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="requests"
              stroke="#7655e8"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <div className="chart-heading">
          <div>
            <h3>Service Cost Distribution</h3>
            <p>Cost by service</p>
          </div>
          <span className="chart-label">USD</span>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={costData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="service"
              tick={{ fontSize: 10 }}
              angle={-25}
              textAnchor="end"
              height={65}
            />

            <YAxis tick={{ fontSize: 11 }} />

            <Tooltip />

            <Bar
              dataKey="cost"
              fill="#7655e8"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;