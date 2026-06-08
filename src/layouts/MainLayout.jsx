import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <>
      <Sidebar />

      <div className="main">

        <Topbar />

        <div className="main-content">
          <Outlet />
        </div>

        <Footer />

      </div>
    </>
  );
}