const test = require("node:test");
const assert = require("node:assert/strict");

const {
  getSummary,
  filterData,
} = require("../services/usageService");

test("calculates dashboard summary correctly", () => {
  const data = [
    {
      service: "auth-api",
      requests: 1000,
      errors: 10,
      cost_usd: 20,
      p95_ms: 100,
    },
    {
      service: "search",
      requests: 2000,
      errors: 40,
      cost_usd: 30,
      p95_ms: 200,
    },
  ];

  const result = getSummary(data);

  assert.equal(result.totalRequests, 3000);
  assert.equal(result.totalErrors, 50);
  assert.equal(result.errorRate, 1.67);
  assert.equal(result.totalCost, 50);
  assert.equal(result.totalRecords, 2);
});

test("filters records by service", () => {
  const data = [
    { service: "auth-api", requests: 100 },
    { service: "search", requests: 200 },
  ];

  const result = filterData(data, {
    service: "search",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].service, "search");
});

test("filters records by date range", () => {
  const data = [
    { service: "auth-api", date: "2026-10-01" },
    { service: "auth-api", date: "2026-10-15" },
    { service: "auth-api", date: "2026-10-30" },
  ];

  const result = filterData(data, {
    startDate: "2026-10-10",
    endDate: "2026-10-20",
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].date, "2026-10-15");
});