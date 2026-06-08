import AnalyticsChart from "../components/AnalyticsChart";

import {
  weeklyReport,
  monthlyReport,
  yearlyReport
} from "../data/reports";

export default function ReportsAnalytics() {

  return (
    <>
      <div className="page-header">

        <h1>
          Reports & Analytics
        </h1>

        <p>
          Performance and detection reports
        </p>

      </div>

      {/* REPORT CARDS */}

      <div className="stats-row">

        <div className="stat-card">

          <div className="stat-label">
            Weekly Report
          </div>

          <div className="stat-value">
            {weeklyReport.detections}
          </div>

        </div>

        <div className="stat-card">

          <div className="stat-label">
            Monthly Report
          </div>

          <div className="stat-value">
            {monthlyReport.detections}
          </div>

        </div>

        <div className="stat-card">

          <div className="stat-label">
            Yearly Report
          </div>

          <div className="stat-value">
            {yearlyReport.detections}
          </div>

        </div>

      </div>

      {/* CHART */}

      <div className="panel">

        <div className="panel-header">

          <span className="panel-title">
            Detection Trends
          </span>

        </div>

        <AnalyticsChart />

      </div>

      {/* BUTTONS */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "20px"
        }}
      >

        <button className="upload-btn">
          Export PDF
        </button>

        <button className="pred-view-btn">
          Export CSV
        </button>

      </div>

    </>
  );
}