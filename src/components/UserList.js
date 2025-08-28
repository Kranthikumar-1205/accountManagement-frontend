import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function UserList() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/users")
      .then(res => {
        const sortedUsers = res.data.sort((a, b) => a.id - b.id);
        setUsers(sortedUsers);
      })
      .catch((err) => console.error(err));
  }, []);

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      api.delete(`/users/${id}`)
        .then(() => {
          alert("User deleted successfully!");
          setUsers(users.filter((u) => u.id !== id));
        })
        .catch((err) => console.error(err));
    }
  };

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  return (
    <>
      {/* <div className="userlist-back-button">
      <button type="button" className="nav-button" onClick={() => navigate("/")}>
          Back
        </button>
    </div> */}
      <h2 className="list-title">User List</h2>
      <div className="list-container">

        <table className="user-table" border="1">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th>
              <th>Account Number</th><th>Phone</th>
              <th>Gender</th><th>Address</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.accountNumber}</td>
                <td>{u.phoneNumber}</td>
                <td>{u.gender}</td>
                <td>{u.address}</td>
                <td>
                  <button
                    className="action-button update"
                    onClick={() => navigate(`/update/${u.id}`)}
                  >
                    Update
                  </button>
                  <button
                    className="action-button delete"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span> Page {currentPage} of {totalPages} </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <div className="nav-buttons">
        <button type="button" className="nav-button" onClick={() => navigate("/")}>
          Back
        </button>
      </div>
    </>
  );
}

export default UserList;
