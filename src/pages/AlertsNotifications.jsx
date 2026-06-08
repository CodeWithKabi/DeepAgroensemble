import { useState } from "react";
import { notifications } from "../data/notifications";
import EmptyState from "../components/EmptyState";
import { useApp } from "../context/AppContext";
export default function AlertsNotifications() {
const {
  notifications,
  setNotifications
} = useApp();
const addNotification = () => {

  const newNotification = {
    id: Date.now(),
    title: "New Alert Created",
    status: "Info",
    time: "Just now"
  };

  setNotifications([
    newNotification,
    ...notifications
  ]);
};
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  const filteredNotifications = notifications.filter(
    (item) => {

      const matchesFilter =
        filter === "All"
          ? true
          : item.status === filter;

      const matchesSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    }
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedNotifications =
    filteredNotifications.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  return (
    <>
      <div className="page-header">

        <h1>
          Alerts & Notifications
        </h1>

        <p>
          Monitor important system events
        </p>

      </div>

      {/* FILTERS */}

      <div
        className="panel"
        style={{
          marginBottom: "20px"
        }}
      >

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >

          <input
            type="text"
            placeholder="Search Notifications"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >
            <option>All</option>
            <option>High</option>
            <option>Success</option>
            <option>Info</option>
          </select>

        </div>

      </div>

      {/* NOTIFICATIONS */}

      {filteredNotifications.length === 0 ? (

        <EmptyState
          title="No Notifications"
          message="No matching alerts found."
        />

      ) : (

        <>
          {paginatedNotifications.map((alert) => (

            <div
              key={alert.id}
              className="panel"
              style={{
                marginBottom: "15px"
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >

                <div>

                  <h3>
                    {alert.title}
                  </h3>

                  <p>
                    {alert.time}
                  </p>

                </div>

                <span
                  className={`status-badge ${alert.status.toLowerCase()}`}
                >
                  {alert.status}
                </span>

              </div>

            </div>

          ))}

          {/* Pagination */}

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "20px"
            }}
          >

            <button
              className="upload-btn"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
            >
              Previous
            </button>

            <button
              className="upload-btn"
              disabled={
                startIndex + itemsPerPage >=
                filteredNotifications.length
              }
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
            >
              Next
            </button>
<button
 className="upload-btn"
 onClick={addNotification}
>
 Add Alert
</button>
          </div>

        </>
      )}

    </>
  );
}