import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import Charts from "./components/Charts";
import ServiceTable from "./components/ServiceTable";
import Alerts from "./components/Alerts";

import {
  getUsage,
  getSummary,
  getServices,
  getAlerts,
} from "./services/api";

import "./App.css";

function App() {
  const [usage, setUsage] = useState([]);
  const [summary, setSummary] = useState({});
  const [services, setServices] = useState([]);
  const [alerts, setAlerts] = useState([]);

  const [selectedService, setSelectedService] = useState("");

  // Search input and debounced search
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Date range filters
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [availableServices, setAvailableServices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Debounce search to avoid API calls on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch all available services once
  useEffect(() => {
    const fetchAvailableServices = async () => {
      try {
        const response = await getServices();

        const names = response.data.data
          .map((item) => item.service)
          .sort();

        setAvailableServices(names);
      } catch (error) {
        console.error("Failed to load service options:", error);
      }
    };

    fetchAvailableServices();
  }, []);

  // Fetch dashboard data whenever filters change
  useEffect(() => {
    let cancelled = false;

    const fetchDashboard = async () => {
      try {
        setError("");

        const params = {};

        if (selectedService) {
          params.service = selectedService;
        }

        if (debouncedSearch) {
          params.search = debouncedSearch;
        }

        if (startDate) {
          params.startDate = startDate;
        }

        if (endDate) {
          params.endDate = endDate;
        }

        if (loading) {
          // Initial page load
        } else {
          setRefreshing(true);
        }

        const [
          usageRes,
          summaryRes,
          servicesRes,
          alertsRes,
        ] = await Promise.all([
          getUsage(params),
          getSummary(params),
          getServices(params),
          getAlerts(),
        ]);

        if (cancelled) return;

        setUsage(usageRes.data.data);
        setSummary(summaryRes.data.data);
        setServices(servicesRes.data.data);
        setAlerts(alertsRes.data.data);

      } catch (err) {
        if (!cancelled) {
          console.error("Dashboard loading error:", err);

          setError(
            "Unable to load dashboard data. Please check your backend connection."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      cancelled = true;
    };

  }, [selectedService, debouncedSearch, startDate, endDate]);

  // Initial loading state only
  if (loading) {
    return (
      <div className="loading">
        Loading PulseOps dashboard...
      </div>
    );
  }

  if (error && usage.length === 0) {
    return (
      <div className="error-message">
        {error}
      </div>
    );
  }

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <Header
          services={availableServices}
          selectedService={selectedService}
          setSelectedService={setSelectedService}
          search={search}
          setSearch={setSearch}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
        />

        <div className="dashboard-content">

          <div className="welcome-banner">
            <div>
              <span>INFRASTRUCTURE MONITORING</span>

              <h2>
                Your infrastructure, at a glance.
              </h2>

              <p>
                Here's how your services are performing across the
                reporting period.
              </p>
            </div>

            <div className="banner-badge">
              ● 30-DAY DATASET
            </div>
          </div>

          {refreshing && (
            <div className="refresh-indicator">
              Updating dashboard...
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="section-heading overview-heading">
            <div>
              <h3>Performance Overview</h3>
              <p>Aggregated infrastructure metrics</p>
            </div>
          </div>

          <div className="stats-grid">

            <StatCard
              title="Total Requests"
              value={`${((summary.totalRequests || 0) / 1000000).toFixed(2)}M`}
              subtitle="Requests processed"
              type="requests"
              color="purple"
            />

            <StatCard
              title="Total Errors"
              value={(summary.totalErrors || 0).toLocaleString("en-US")}
              subtitle="Failed requests"
              type="errors"
              color="red"
            />

            <StatCard
              title="Error Rate"
              value={`${summary.errorRate ?? 0}%`}
              subtitle="Errors / Total requests"
              type="rate"
              color="orange"
            />

            <StatCard
              title="Total Cost"
              value={`$${(summary.totalCost || 0).toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`}
              subtitle="Total infrastructure spend"
              type="cost"
              color="green"
            />

          </div>

          <div className="section-heading">
            <div>
              <h3>Usage Analytics</h3>
              <p>Understand traffic and infrastructure spending</p>
            </div>
          </div>

          <Charts
            usage={usage}
            services={services}
          />

          <div className="lower-grid">

            <div>
              <ServiceTable services={services} />
            </div>

            <div>
              <Alerts alerts={alerts} />
            </div>

          </div>

          <footer>
            PulseOps © 2026 | Infrastructure Operations Dashboard
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;