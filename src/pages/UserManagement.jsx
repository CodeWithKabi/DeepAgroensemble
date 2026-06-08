import { useState } from "react";
import EmptyState from "../components/EmptyState";
import { useApp } from "../context/AppContext";
export default function UserManagement() {
const { users, setUsers } = useApp();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const filteredUsers = users.filter((user) => {

    const searchMatch =
      user.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const roleMatch =
      role === "All"
        ? true
        : user.role === role;

    return searchMatch && roleMatch;
  });

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedUsers =
    filteredUsers.slice(
      startIndex,
      startIndex + itemsPerPage
    );
const addUser = () => {

  const count = users.length + 1;

  const newUser = {
    id: Date.now(),
    name: `User ${count}`,
    email: `user${count}@deepagro.com`,
    role: "Researcher"
  };

  setUsers([
    ...users,
    newUser
  ]);
};
const deleteUser = (id) => {

  setUsers(
    users.filter(
      user => user.id !== id
    )
  );

};
const editUser = (id) => {

  const updatedUsers = users.map((user) => {

    if (user.id === id) {

      return {
        ...user,
        name: user.name + " (Edited)"
      };

    }

    return user;

  });

  setUsers(updatedUsers);
};
  return (
    <>
      <div className="page-header">

        <h1>User Management</h1>

        <p>
          Manage system users and roles
        </p>

      </div>

      {/* USER STATS */}

      <div className="stats-row">

        <div className="stat-card">

          <div className="stat-label">
            Total Users
          </div>

          <div className="stat-value">
            {users.length}
          </div>

        </div>

        <div className="stat-card">

          <div className="stat-label">
            Administrators
          </div>

          <div className="stat-value">
            {
              users.filter(
                user => user.role === "Admin"
              ).length
            }
          </div>

        </div>

        <div className="stat-card">

          <div className="stat-label">
            Researchers
          </div>

          <div className="stat-value">
            {
              users.filter(
                user => user.role === "Researcher"
              ).length
            }
          </div>

        </div>

      </div>

      {/* CONTROLS */}

      <div className="panel">

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >

          <input
            type="text"
            placeholder="Search User"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
          >

            <option>All</option>
            <option>Admin</option>
            <option>Researcher</option>
            <option>Field Staff</option>
            <option>Analyst</option>

          </select>

          <button
  className="upload-btn"
  onClick={addUser}
>
  Add User
</button>

        </div>

      </div>

      {/* TABLE */}

      <div
        className="panel"
        style={{
          marginTop: "20px"
        }}
      >

        {filteredUsers.length === 0 ? (

          <EmptyState
            title="No Users"
            message="No matching users found."
          />

        ) : (

          <>
            <table>

              <thead>

                <tr>

                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {paginatedUsers.map((user) => (

                  <tr key={user.id}>

                    <td>{user.id}</td>

                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>{user.role}</td>

                    <td>

                      <button
  className="upload-btn"
  style={{
    marginRight: "10px"
  }}
  onClick={() =>
    editUser(user.id)
  }
>
  Edit
</button>

                     <button
 className="pred-view-btn"
 onClick={() =>
   deleteUser(user.id)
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
                  filteredUsers.length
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