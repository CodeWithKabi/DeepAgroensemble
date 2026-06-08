import {
  modelMetrics,
  modelComparison
} from "../data/metrics";

export default function ModelPerformance() {

  return (
    <>
      <div className="page-header">

        <h1>Model Performance</h1>

        <p>
          Deep Learning Model Evaluation Metrics
        </p>

      </div>

      {/* METRIC CARDS */}

      <div className="stats-row">

        <div className="stat-card">
          <div className="stat-label">
            Accuracy
          </div>

          <div className="stat-value">
            {modelMetrics.accuracy}%
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Precision
          </div>

          <div className="stat-value">
            {modelMetrics.precision}%
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Recall
          </div>

          <div className="stat-value">
            {modelMetrics.recall}%
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            F1 Score
          </div>

          <div className="stat-value">
            {modelMetrics.f1}%
          </div>
        </div>

      </div>

      {/* CONFUSION MATRIX */}

      <div className="panel">

        <div className="panel-header">

          <span className="panel-title">
            Confusion Matrix
          </span>

        </div>

        <div
          style={{
            height: "300px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            border: "1px dashed rgba(255,255,255,.15)"
          }}
        >
          Confusion Matrix Placeholder
        </div>

      </div>

      {/* MODEL COMPARISON */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        <div className="panel-header">

          <span className="panel-title">
            Model Comparison
          </span>

        </div>

        <table>

          <thead>

            <tr>

              <th>Model</th>

              <th>Accuracy</th>

              <th>Precision</th>

              <th>Recall</th>

              <th>F1 Score</th>

            </tr>

          </thead>

          <tbody>

            {modelComparison.map(
              (item, index) => (

                <tr key={index}>

                  <td>{item.model}</td>

                  <td>{item.accuracy}</td>

                  <td>{item.precision}</td>

                  <td>{item.recall}</td>

                  <td>{item.f1}</td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </>
  );
}