export default function Settings() {
  return (
    <>
      <div className="page-header">

        <h1>Settings</h1>

        <p>
          Configure DeepAgroEnsemble system preferences
        </p>

      </div>

      {/* PROFILE SETTINGS */}

      <div className="panel">

        <div className="panel-header">
          <span className="panel-title">
            Profile Settings
          </span>
        </div>

        <div className="settings-group">

          <label>Full Name</label>

          <input
            type="text"
            defaultValue="Admin User"
          />

          <label>Email</label>

          <input
            type="email"
            defaultValue="admin@deepagro.com"
          />

        </div>

      </div>

      {/* SYSTEM SETTINGS */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        <div className="panel-header">
          <span className="panel-title">
            System Settings
          </span>
        </div>

        <div className="settings-group">

          <label>Detection Threshold</label>

          <input
            type="number"
            defaultValue="90"
          />

          <label>Model Version</label>

          <input
            type="text"
            defaultValue="DeepAgroEnsemble v1.0"
          />

        </div>

      </div>

      {/* NOTIFICATION SETTINGS */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        <div className="panel-header">
          <span className="panel-title">
            Notification Settings
          </span>
        </div>

        <div className="settings-group">

          <label>
            Email Notifications
          </label>

          <input
            type="checkbox"
            defaultChecked
          />

          <label>
            System Alerts
          </label>

          <input
            type="checkbox"
            defaultChecked
          />

        </div>

      </div>

      {/* ACCOUNT SETTINGS */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        <div className="panel-header">
          <span className="panel-title">
            Account Settings
          </span>
        </div>

        <div className="settings-group">

          <button className="upload-btn">
            Change Password
          </button>

          <button
            className="pred-view-btn"
            style={{
              marginLeft: "10px"
            }}
          >
            Delete Account
          </button>

        </div>

      </div>

      {/* THEME */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        <div className="panel-header">
          <span className="panel-title">
            Theme Settings
          </span>
        </div>

        <div className="settings-group">

          <label>
            Fixed DeepAgroEnsemble Theme
          </label>

          <input
            type="checkbox"
            checked
            disabled
          />

          <small>
            Theme switching is disabled to preserve branding consistency.
          </small>

        </div>

      </div>

    </>
  );
}