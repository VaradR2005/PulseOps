# PulseOps – Service Usage & Operations Dashboard

PulseOps is a full-stack service monitoring dashboard designed to help operations teams understand infrastructure usage, identify performance issues, and make informed operational decisions.

It processes 30 days of historical usage data across eight services and presents actionable insights through an interactive dashboard.

## Features

### 1. Operational Overview
- Total requests processed
- Total errors
- Overall error rate
- Total infrastructure cost

### 2. Service Filtering and Search
- Filter metrics by individual service.
- Search services by name or region.
- Combine search with other filters.

### 3. Date Range Filtering
- Select a custom start date and end date.
- Dynamically update dashboard metrics and charts.

### 4. Usage Analytics
- Daily request volume visualization.
- Service-wise cost distribution.
- Service performance comparison.

### 5. Automatic Performance Alerts
- Compares the latest seven days against the preceding seven days.
- Detects significant increases in response latency.
- Detects increases in error rates.
- Highlights services requiring investigation.

### 6. Data Quality Handling
The supplied dataset contained several inconsistencies.

The following handling decisions were implemented:

- Normalized service names to lowercase.
- Removed duplicate records using date, service and region as the deduplication key.
- Treated missing or invalid latency values as unavailable rather than zero.
- Excluded negative or invalid costs from cost calculations.
- Excluded records with invalid request or error counts.
- Avoided inventing missing daily records.

The original dataset remains unchanged.

## Technology Stack

### Frontend
- React
- Vite
- Axios
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- REST API
- JSON-based data source
- Node.js built-in test runner

## Project Structure

```text
PulseOps/
│
├── backend/
│   ├── controllers/
│   │   └── usageController.js
│   │
│   ├── data/
│   │   └── service-usage.json
│   │
│   ├── routes/
│   │   └── usageRoutes.js
│   │
│   ├── services/
│   │   └── usageService.js
│   │
│   ├── test/
│   │   └── usageService.test.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   └── package.json
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd PulseOps
```

Install dependencies:

```bash
npm install
npm run setup
```

### Run the application

Start both frontend and backend with one command:

```bash
npm run dev
```

Frontend:

http://localhost:5174

Backend:

http://localhost:5000

### Run tests

```bash
npm test
```

The backend tests cover:
- Dashboard summary calculations.
- Service filtering.
- Date range filtering.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/usage` | Retrieve usage records |
| GET | `/api/usage/summary` | Retrieve aggregated metrics |
| GET | `/api/usage/services` | Retrieve service-wise statistics |
| GET | `/api/usage/alerts` | Retrieve detected performance issues |

### Supported Query Parameters

| Parameter | Description |
|---|---|
| `service` | Filter by service name |
| `search` | Search service names and regions |
| `startDate` | Filter records from a date |
| `endDate` | Filter records until a date |

Example:

```text
/api/usage?service=search&startDate=2026-10-10&endDate=2026-10-20
```

## Alert Detection Logic

PulseOps compares two seven-day periods:

- Previous period: The seven days preceding the latest seven days.
- Recent period: The latest seven days.

An alert is generated when:
- Average response latency increases by more than 50%, or
- Error rate increases by more than 50% and by more than 0.1 percentage points.

These are configurable-style demonstration heuristics, not production service-level objectives.

## Design Decisions

The application uses the supplied JSON dataset directly instead of introducing a database.

This keeps the implementation lightweight and avoids unnecessary infrastructure for a fixed historical dataset.

Data processing and business logic are separated from API controllers to improve maintainability and testability.

The frontend fetches processed data through REST endpoints rather than independently calculating the underlying metrics.

## Future Improvements

If I had more time, I would:

1. Replace the static JSON data source with a persistent database and continuous metric ingestion.
2. Introduce configurable, service-specific alert thresholds.
3. Add more comprehensive tests for data validation and alert detection.
4. Implement historical comparisons and more detailed performance analytics.

---

**PulseOps** – Turning service usage data into actionable operational insights.
