import { fields } from "../data/fields";

export default function FieldMonitoring() {
  return (
    <>
      <div className="page-header">
        <h1>Field Monitoring</h1>
        <p>
          Real-time monitoring of agricultural fields
        </p>
      </div>

      {/* Statistics */}

      <div className="stats-row">

        <div className="stat-card">
          <div className="stat-label">
            Total Fields
          </div>

          <div className="stat-value">
            28
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Active Fields
          </div>

          <div className="stat-value">
            22
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            High Risk Fields
          </div>

          <div className="stat-value">
            4
          </div>
        </div>

      </div>

      {/* Map Placeholder */}

      <div className="panel">

        <div className="panel-header">
          <span className="panel-title">
            Field Map
          </span>
        </div>

        <div
          style={{
            height: "300px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            border: "1px dashed rgba(255,255,255,.2)"
          }}
        >
          Map Placeholder
        </div>

      </div>

      {/* Health Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >

        {fields.map((field) => (

          <div
            key={field.id}
            className="panel"
          >

            <h3>{field.name}</h3>

            <p>
              Status:
              {" "}
              {field.status}
            </p>

            <p>
              Health:
              {" "}
              {field.health}%
            </p>

            <p>
              Risk:
              {" "}
              {field.risk}
            </p>

          </div>

        ))}

      </div>

    </>
  );
}