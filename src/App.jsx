import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import MainLayout from "./layouts/MainLayout";
import LoadingSpinner from "./components/LoadingSpinner";

const Dashboard = lazy(() =>
  import("./pages/Dashboard")
);

const UploadImage = lazy(() =>
  import("./pages/UploadImage")
);

const DetectionResult = lazy(() =>
  import("./pages/DetectionResult")
);

const FieldMonitoring = lazy(() =>
  import("./pages/FieldMonitoring")
);

const ReportsAnalytics = lazy(() =>
  import("./pages/ReportsAnalytics")
);

const DatasetManagement = lazy(() =>
  import("./pages/DatasetManagement")
);

const ModelPerformance = lazy(() =>
  import("./pages/ModelPerformance")
);

const AlertsNotifications = lazy(() =>
  import("./pages/AlertsNotifications")
);

const UserManagement = lazy(() =>
  import("./pages/UserManagement")
);

const Settings = lazy(() =>
  import("./pages/Settings")
);

const Login = lazy(() =>
  import("./pages/Login")
);

const Logout = lazy(() =>
  import("./pages/Logout")
);
function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>

      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/upload-image"
            element={<UploadImage />}
          />

          <Route
            path="/detection-result"
            element={<DetectionResult />}
          />

          <Route
            path="/field-monitoring"
            element={<FieldMonitoring />}
          />

          <Route
            path="/reports"
            element={<ReportsAnalytics />}
          />

          <Route
            path="/dataset"
            element={<DatasetManagement />}
          />

          <Route
            path="/performance"
            element={<ModelPerformance />}
          />

          <Route
            path="/alerts"
            element={<AlertsNotifications />}
          />

          <Route
            path="/users"
            element={<UserManagement />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/logout"
            element={<Logout />}
          />

        </Route>

        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

    </Suspense>
  );
}

export default App;