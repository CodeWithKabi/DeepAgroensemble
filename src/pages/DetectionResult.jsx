import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function DetectionResult() {
  const { uploadedImage } = useApp();

  if (!uploadedImage) {
    return (
      <div className="panel">

        <div className="page-header">
          <h1>Detection Result</h1>
          <p>No image uploaded yet</p>
        </div>

        <div
          style={{
            textAlign: "center",
            padding: "60px 20px"
          }}
        >
          <h2>No Image Uploaded</h2>

          <p
            style={{
              marginTop: "10px",
              opacity: "0.7"
            }}
          >
            Upload an image to perform weed detection.
          </p>

          <Link
            to="/upload-image"
            className="upload-btn"
            style={{
              marginTop: "20px",
              display: "inline-block",
              width: "250px"
            }}
          >
            Go To Upload Page
          </Link>
        </div>

      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <h1>Detection Result</h1>
        <p>AI Weed Detection Output</p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px"
        }}
      >

        {/* IMAGE PANEL */}

        <div className="panel">

          <div className="panel-header">
            <span className="panel-title">
              Detection Preview
            </span>
          </div>

          <div
            style={{
              position: "relative"
            }}
          >
            <img
              src={uploadedImage}
              alt="Detection Result"
              style={{
                width: "100%",
                borderRadius: "12px"
              }}
            />

            {/* Fake Detection Boxes */}

            <div
              style={{
                position: "absolute",
                top: "20%",
                left: "15%",
                width: "120px",
                height: "100px",
                border: "3px solid #ef4444",
                borderRadius: "6px"
              }}
            ></div>

            <div
              style={{
                position: "absolute",
                top: "45%",
                left: "50%",
                width: "130px",
                height: "110px",
                border: "3px solid #22c55e",
                borderRadius: "6px"
              }}
            ></div>

          </div>

        </div>

        {/* RESULT PANEL */}

        <div className="panel">

          <div className="panel-header">
            <span className="panel-title">
              Prediction Result
            </span>
          </div>

          <div className="pred-result">

            <div className="pred-circle">
              🌿
            </div>

            <div className="pred-status">
              Weed Detected
            </div>

            <div className="pred-label">
              Confidence Score
            </div>

            <div className="pred-score">
              94.62%
            </div>

          </div>

          <div
            style={{
              marginTop: "20px"
            }}
          >

            <div className="metric-row">
              <span>Crabgrass</span>
              <strong>87.3%</strong>
            </div>

            <div className="metric-row">
              <span>Pigweed</span>
              <strong>79.1%</strong>
            </div>

            <div className="metric-row">
              <span>Nutsedge</span>
              <strong>62.5%</strong>
            </div>

          </div>

          <button
            className="upload-btn"
            style={{
              marginTop: "20px"
            }}
          >
            Download Result
          </button>

          <button
            className="pred-view-btn"
            style={{
              marginTop: "10px"
            }}
          >
            Share Result
          </button>

        </div>

      </div>
    </>
  );
}