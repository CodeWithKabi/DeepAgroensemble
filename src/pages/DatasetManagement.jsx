import { useState } from "react";
import EmptyState from "../components/EmptyState";
import { useApp }
from "../context/AppContext";
export default function DatasetManagement() {
const {
  datasets,
  setDatasets
} = useApp();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const filteredData = datasets.filter((item) => {

    const matchesSearch =
      item.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All"
        ? true
        : item.type === filter;

    return matchesSearch && matchesFilter;
  });

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedData =
    filteredData.slice(
      startIndex,
      startIndex + itemsPerPage
    );
const addDataset = () => {

  const count =
    datasets.length + 1;

  const newDataset = {

    id: Date.now(),

    name: `Dataset ${count}`,

    type: "Training",

    images: count * 100,

    status: "Active"

  };

  setDatasets([
    ...datasets,
    newDataset
  ]);

};
const deleteDataset = (id) => {

  setDatasets(

    datasets.filter(
      item => item.id !== id
    )

  );

};

  return (
    <>
      <div className="page-header">
        <h1>Dataset Management</h1>

        <p>
          Manage training, validation and testing datasets
        </p>
      </div>

      {/* Statistics */}

      <div className="stats-row">

        <div className="stat-card">
          <div className="stat-label">
            Training Images
          </div>

          <div className="stat-value">
            5700
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Validation Images
          </div>

          <div className="stat-value">
            600
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            Testing Images
          </div>

          <div className="stat-value">
            500
          </div>
        </div>

      </div>

      {/* Controls */}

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
            placeholder="Search Dataset"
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
            <option>Training</option>
            <option>Validation</option>
            <option>Testing</option>
          </select>

         <button
 className="upload-btn"
 onClick={addDataset}
>
 Upload Dataset
</button>

        </div>
      </div>

      {/* Table */}

      <div className="panel">

        {filteredData.length === 0 ? (

          <EmptyState
            title="No Datasets"
            message="No matching datasets found."
          />

        ) : (

          <>
            <table
              style={{
                width: "100%"
              }}
            >

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Images</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {paginatedData.map((dataset) => (

                  <tr key={dataset.id}>

                    <td>{dataset.id}</td>

                    <td>{dataset.name}</td>

                    <td>{dataset.type}</td>

                    <td>{dataset.images}</td>

                    <td>{dataset.status}</td>
                    <td>

  <button
    className="pred-view-btn"
    onClick={() =>
      deleteDataset(dataset.id)
    }
  >
    Delete
  </button>

</td>

                  </tr>

                ))}

              </tbody>

            </table>

            {/* Pagination */}

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "10px"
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
                  filteredData.length
                }
                onClick={() =>
                  setCurrentPage(currentPage + 1)
                }
              >
                Next
              </button>

            </div>

          </>

        )}

      </div>

    </>
  );
}