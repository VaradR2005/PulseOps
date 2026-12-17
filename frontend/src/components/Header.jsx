import {
  Search,
  RefreshCw,
  CalendarDays,
  X,
} from "lucide-react";

function Header({
  services,
  selectedService,
  setSelectedService,
  search,
  setSearch,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) {

  const clearDates = () => {
    setStartDate("");
    setEndDate("");
  };

  return (
    <header className="top-header">

      <div>
        <p className="breadcrumb">
          Monitoring / Overview
        </p>

        <h1>Operations Overview</h1>

        <p className="header-subtitle">
          Monitor your infrastructure performance and service health.
        </p>
      </div>

      <div className="header-actions">

        {/* Search */}
        <div className="search-box">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
              title="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Service Filter */}
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
        >
          <option value="">All Services</option>

          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>

        {/* Date Range */}
        <div className="date-filters">

          <div className="date-input">
            <CalendarDays size={15} />

            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
              title="Start date"
            />
          </div>

          <span className="date-separator">to</span>

          <div className="date-input">
            <CalendarDays size={15} />

            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              title="End date"
            />
          </div>

          {(startDate || endDate) && (
            <button
              className="clear-dates"
              onClick={clearDates}
              title="Clear date filters"
            >
              <X size={15} />
            </button>
          )}

        </div>

        {/* Refresh */}
        <button
          className="refresh-button"
          onClick={() => window.location.reload()}
          title="Refresh dashboard"
        >
          <RefreshCw size={17} />
        </button>

      </div>

    </header>
  );
}

export default Header;