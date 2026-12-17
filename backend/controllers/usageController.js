const {
  getCleanData,
  filterData,
  getSummary,
  getServiceStats,
  getAlerts,
} = require("../services/usageService");

// GET /api/usage
const getUsage = (req, res) => {
  try {
    const data = getCleanData();
    const filteredData = filterData(data, req.query);

    res.json({
      success: true,
      count: filteredData.length,
      data: filteredData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve usage data",
    });
  }
};

// GET /api/usage/summary
const getUsageSummary = (req, res) => {
  try {
    const data = filterData(getCleanData(), req.query);

    res.json({
      success: true,
      data: getSummary(data),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to calculate summary",
    });
  }
};

// GET /api/usage/services
const getServices = (req, res) => {
  try {
    const data = filterData(getCleanData(), req.query);

    res.json({
      success: true,
      data: getServiceStats(data),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve service statistics",
    });
  }
};

// GET /api/usage/alerts
const getUsageAlerts = (req, res) => {
  try {
    const data = getCleanData();

    res.json({
      success: true,
      data: getAlerts(data),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to generate alerts",
    });
  }
};

module.exports = {
  getUsage,
  getUsageSummary,
  getServices,
  getUsageAlerts,
};