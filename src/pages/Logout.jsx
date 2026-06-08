import { useNavigate } from "react-router-dom";

export default function Logout() {

  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">

        <h1>Logout</h1>

        <p>
          Confirm logout action
        </p>

      </div>

      <div
        className="panel"
        style={{
          textAlign: "center",
          padding: "50px"
        }}
      >

        <h2>
          Are you sure you want to logout?
        </h2>

        <div
          style={{
            marginTop: "25px"
          }}
        >

          <button
            className="upload-btn"
            onClick={() =>
              navigate("/")
            }
          >
            Confirm Logout
          </button>

          <button
            className="pred-view-btn"
            style={{
              marginLeft: "10px"
            }}
            onClick={() =>
              navigate(-1)
            }
          >
            Cancel
          </button>

        </div>

      </div>

    </>
  );
}