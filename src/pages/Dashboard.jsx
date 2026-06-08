import DetectionChart from "../components/DetectionChart";
import PerformanceChart from "../components/PerformanceChart";
import RecentDetections from "../components/RecentDetections";
export default function Dashboard() {
  return (
    <>
      <div className="page-header">
        <h1>Dashboard</h1>

        <p>
          Welcome to DeepAgroEnsemble Precision Weed Detection System
        </p>
      </div>

      {/* STAT CARDS */}

      <div className="stats-row">

        <div
          className="stat-card"
          style={{
            "--accent-glow":
              "rgba(52,201,122,0.15)"
          }}
        >
          <div
            className="stat-icon"
            style={{
              background:
                "rgba(52,201,122,0.12)",
              color: "#34c97a"
            }}
          >
            📡
          </div>

          <div className="stat-label">
            Total Detections
          </div>

          <div className="stat-value">
            1,248
          </div>

          <div className="stat-trend up">
            +12.5% this week
          </div>
        </div>

        <div
          className="stat-card"
          style={{
            "--accent-glow":
              "rgba(239,68,68,0.15)"
          }}
        >
          <div
            className="stat-icon"
            style={{
              background:
                "rgba(239,68,68,0.12)",
              color: "#ef4444"
            }}
          >
            🐛
          </div>

          <div className="stat-label">
            Weeds Detected
          </div>

          <div className="stat-value">
            842
          </div>

          <div className="stat-trend up">
            +8.3% this week
          </div>
        </div>

        <div
          className="stat-card"
          style={{
            "--accent-glow":
              "rgba(52,201,122,0.15)"
          }}
        >
          <div
            className="stat-icon"
            style={{
              background:
                "rgba(52,201,122,0.12)",
              color: "#34c97a"
            }}
          >
            🌾
          </div>

          <div className="stat-label">
            Crops Detected
          </div>

          <div className="stat-value">
            406
          </div>

          <div className="stat-trend up">
            +5.7% this week
          </div>
        </div>

        <div
          className="stat-card"
          style={{
            "--accent-glow":
              "rgba(245,158,11,0.15)"
          }}
        >
          <div
            className="stat-icon"
            style={{
              background:
                "rgba(245,158,11,0.12)",
              color: "#f59e0b"
            }}
          >
            🗺️
          </div>

          <div className="stat-label">
            Monitored Fields
          </div>

          <div className="stat-value">
            28
          </div>

          <div className="stat-trend up">
            +2 fields this week
          </div>
        </div>

      </div>

      {/* BOTTOM ROW */}

      <div className="bottom-row">

       <div className="panel">

  <div className="panel-header">
    <span className="panel-title">
      Detection Statistics
    </span>
  </div>

  <DetectionChart />

</div>
        <div className="panel">

  <div className="panel-header">
    <span className="panel-title">
      Model Performance
    </span>
  </div>

  <PerformanceChart />

</div>

       <div className="panel">

  <div className="panel-header">
    <span className="panel-title">
      Recent Detections
    </span>
  </div>

  <RecentDetections />

</div>

      </div>

    </>
  );
}