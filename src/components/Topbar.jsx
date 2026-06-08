import { useApp } from "../context/AppContext";

export default function Topbar() {

  const {
    sidebarOpen,
    setSidebarOpen
  } = useApp();

  return (
    <header className="topbar">

      <button
        className="hamburger"
        onClick={() =>
          setSidebarOpen(!sidebarOpen)
        }
      >
        ☰
      </button>

      <div className="topbar-title">
        DeepAgroEnsemble
      </div>

    </header>
  );
}