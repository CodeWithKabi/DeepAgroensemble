import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import ErrorMessage
from "../components/ErrorMessage";
export default function UploadImage() {

  const navigate = useNavigate();

  const { setUploadedImage } = useApp();

  const [preview, setPreview] = useState(null);

  const [error, setError] = useState("");

  const handleFile = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const allowed = [
      "image/jpeg",
      "image/png"
    ];

    if (!allowed.includes(file.type)) {
      setError("Only JPG, JPEG and PNG allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Maximum file size is 5MB");
      return;
    }

    setError("");

    const reader = new FileReader();

    reader.onload = (event) => {

      setPreview(event.target.result);

      setUploadedImage(event.target.result);

    };

    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className="page-header">
        <h1>Upload Image</h1>
        <p>
          Upload field image for weed detection
        </p>
      </div>

      <div className="panel">

        <div className="panel-header">
          <span className="panel-title">
            Upload Field Image
          </span>
        </div>

       <label
  htmlFor="uploadInput"
  className="upload-zone"
>
  {!preview ? (
    <>
      <i className="fa-solid fa-cloud-arrow-up"></i>

      <p>
        Drag & Drop your image here
        <br />
        or click to browse
      </p>
    </>
  ) : (
    <img
      src={preview}
      alt="Preview"
      className="preview-image"
    />
  )}
</label>

        <input
          id="uploadInput"
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleFile}
          style={{ display: "none" }}
        />

        {error && (
  <ErrorMessage
    message={error}
  />
)}

       {preview && (
  <button
    className="upload-btn detect-btn"
    onClick={() =>
      navigate("/detection-result")
    }
  >
    Detect Weeds
  </button>
)}

        <p className="upload-hint">
          Supported Formats:
          JPG, JPEG, PNG
          <br />
          Max Size: 5MB
        </p>

      </div>
    </>
  );
}