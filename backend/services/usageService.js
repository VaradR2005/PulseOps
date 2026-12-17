const fs = require("fs");
const path = require("path");

const dataPath = path.join(
  __dirname,
  "../data/service-usage.json"
);

// Read original dataset
const loadRawData = () => {
  const data = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(data);
};

// Clean and normalize dataset
const getCleanData = () => {
  const rawData = loadRawData();

  const seen = new Set();

  const cleanedData = rawData
    .map((record) => ({
      ...record,
      service: record.service.trim().toLowerCase(),
    }))
    .filter((record) => {
      // Remove duplicate records
      const uniqueKey = `${record.date}-${record.service}-${record.region}`;

      if (seen.has(uniqueKey)) return false;

      seen.add(uniqueKey);
      return true;
    })
    .map((record) => ({
      ...record,
      p95_ms:
        typeof record.p95_ms === "number" &&
        Number.isFinite(record.p95_ms) &&
        record.p95_ms >= 0
          ? record.p95_ms
          : null,

      cost_usd:
        typeof record.cost_usd === "number" &&
        Number.isFinite(record.cost_usd) &&
        record.cost_usd >= 0
          ? record.cost_usd
          : null,
    }))
    .filter(
      (record) =>
        Number.isFinite(record.requests) &&
        record.requests >= 0 &&
        Number.isFinite(record.errors) &&
        record.errors >= 0
    );

  return cleanedData;
};

// Filter records
const filterData = (data, filters = {}) => {
  const { service, startDate, endDate, search } = filters;

  return data.filter((record) => {

    // Filter by service
    if (
      service &&
      record.service !== service.trim().toLowerCase()
    ) {
      return false;
    }

    // Filter by start date
    if (startDate && record.date < startDate) {
      return false;
    }

    // Filter by end date
    if (endDate && record.date > endDate) {
      return false;
    }

    // Search by service name or region
    if (search && search.trim()) {

      const searchTerm = search.trim().toLowerCase();

      const serviceName = String(record.service || "").toLowerCase();

      const region = String(record.region || "").toLowerCase();

      const matchesService = serviceName.includes(searchTerm);

      const matchesRegion = region.includes(searchTerm);

      if (!matchesService && !matchesRegion) {
        return false;
      }
    }

    return true;
  });
};

// Calculate dashboard summary
const getSummary = (data) => {
  const totalRequests = data.reduce(
    (sum, item) => sum + item.requests,
    0
  );

  const totalErrors = data.reduce(
    (sum, item) => sum + item.errors,
    0
  );

  const totalCost = data.reduce(
    (sum, item) => sum + (item.cost_usd ?? 0),
    0
  );

  const validLatency = data.filter(
    (item) => item.p95_ms !== null
  );

  const avgLatency = validLatency.length
    ? validLatency.reduce(
        (sum, item) => sum + item.p95_ms,
        0
      ) / validLatency.length
    : 0;

  const errorRate = totalRequests
    ? (totalErrors / totalRequests) * 100
    : 0;

  return {
    totalRequests,
    totalErrors,
    errorRate: Number(errorRate.toFixed(2)),
    totalCost: Number(totalCost.toFixed(2)),
    avgLatency: Number(avgLatency.toFixed(2)),
    totalRecords: data.length,
  };
};

// Calculate service-wise statistics
const getServiceStats = (data) => {
  const grouped = {};

  data.forEach((item) => {
    const service = item.service;

    if (!grouped[service]) {
      grouped[service] = {
        service,
        requests: 0,
        errors: 0,
        cost: 0,
        latencyTotal: 0,
        latencyCount: 0,
      };
    }

    const current = grouped[service];

    current.requests += item.requests;
    current.errors += item.errors;
    current.cost += item.cost_usd ?? 0;

    if (item.p95_ms !== null) {
      current.latencyTotal += item.p95_ms;
      current.latencyCount++;
    }
  });

  return Object.values(grouped).map((item) => ({
    service: item.service,
    requests: item.requests,
    errors: item.errors,
    errorRate: item.requests
      ? Number(((item.errors / item.requests) * 100).toFixed(2))
      : 0,
    cost: Number(item.cost.toFixed(2)),
    avgLatency: item.latencyCount
      ? Number((item.latencyTotal / item.latencyCount).toFixed(2))
      : null,
  }));
};

// Generate alerts by comparing recent performance
const getAlerts = (data) => {
  const dates = [...new Set(data.map((item) => item.date))].sort();

  if (dates.length < 14) return [];

  const previousDates = dates.slice(-14, -7);
  const recentDates = dates.slice(-7);

  const services = [...new Set(data.map((item) => item.service))];

  const alerts = [];

  services.forEach((service) => {
    const previous = data.filter(
      (item) =>
        item.service === service &&
        previousDates.includes(item.date)
    );

    const recent = data.filter(
      (item) =>
        item.service === service &&
        recentDates.includes(item.date)
    );

    if (!previous.length || !recent.length) return;

    const calculateMetrics = (records) => {
      const requests = records.reduce(
        (sum, item) => sum + item.requests,
        0
      );

      const errors = records.reduce(
        (sum, item) => sum + item.errors,
        0
      );

      const latencyRecords = records.filter(
        (item) => item.p95_ms !== null
      );

      return {
        errorRate: requests ? (errors / requests) * 100 : 0,

        latency: latencyRecords.length
          ? latencyRecords.reduce(
              (sum, item) => sum + item.p95_ms,
              0
            ) / latencyRecords.length
          : null,
      };
    };

    const oldMetrics = calculateMetrics(previous);
    const newMetrics = calculateMetrics(recent);

    const latencyWorsened =
      oldMetrics.latency !== null &&
      newMetrics.latency !== null &&
      newMetrics.latency > oldMetrics.latency * 1.5;

    const errorsWorsened =
      newMetrics.errorRate > oldMetrics.errorRate * 1.5 &&
      newMetrics.errorRate - oldMetrics.errorRate > 0.1;

    if (latencyWorsened || errorsWorsened) {
      alerts.push({
        service,
        severity: "high",
        message: latencyWorsened
          ? `Response time increased from ${oldMetrics.latency.toFixed(0)} ms to ${newMetrics.latency.toFixed(0)} ms.`
          : `Error rate increased from ${oldMetrics.errorRate.toFixed(2)}% to ${newMetrics.errorRate.toFixed(2)}%.`,
      });
    }
  });

  return alerts;
};

module.exports = {
  getCleanData,
  filterData,
  getSummary,
  getServiceStats,
  getAlerts,
};