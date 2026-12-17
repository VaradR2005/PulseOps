const express = require("express");

const router = express.Router();

const {
  getUsage,
  getUsageSummary,
  getServices,
  getUsageAlerts,
} = require("../controllers/usageController");

router.get("/", getUsage);
router.get("/summary", getUsageSummary);
router.get("/services", getServices);
router.get("/alerts", getUsageAlerts);

module.exports = router;