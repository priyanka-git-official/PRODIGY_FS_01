import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { logout } = useAuth();
const navigate = useNavigate();
const handleLogout = async () => {
  await logout();
  navigate("/login");
};
  const [adminData, setAdminData] = useState(null);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingUser, setEditingUser] = useState(null);
const [editName, setEditName] = useState("");
const [editEmail, setEditEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const response = await API.get("/admin/dashboard");
        setAdminData(response.data);
        const usersResponse = await API.get("/admin/users");
setUsers(usersResponse.data.users);
      } catch (error) {
        setError("Unable to load admin dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleDeleteUser = async (userId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`/admin/users/${userId}`);

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user._id !== userId)
    );
  } catch (error) {
    setError(
      error.response?.data?.message || "Failed to delete user."
    );
  }
};

const handleEditUser = (user) => {
  setEditingUser(user._id);
  setEditName(user.name);
  setEditEmail(user.email);
};

const handleUpdateUser = async (userId) => {
  try {
    const response = await API.put(`/admin/users/${userId}`, {
      name: editName,
      email: editEmail,
    });

    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user._id === userId ? response.data.user : user
      )
    );

    setEditingUser(null);
    setEditName("");
    setEditEmail("");
  } catch (error) {
    setError(
      error.response?.data?.message || "Failed to update user."
    );
  }
};

  const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.email.toLowerCase().includes(searchTerm.toLowerCase())
);

  if (loading) {
    return <h2>Loading Admin Dashboard...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="admin-dashboard">
      <button className="logout-button" onClick={handleLogout}>
  Logout
</button>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {adminData?.user?.role}!</p>
      <h2>{adminData.message}</h2>
      <p>Logged-in Admin ID: {adminData.user.id}</p>
      <p>Role: {adminData.user.role}</p>
      <h2>Registered Users</h2>
      <input
  type="text"
  placeholder="Search by name or email..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
      <div className="stats-card">
  <h3>Total Registered Users</h3>
  <p>{users.length}</p>
</div>

{users.length === 0 ? (
  <p>No users found.</p>
) : (
  filteredUsers.map((user) => (
    <div className="user-card" key={user._id}>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>
  Role: <span className={`role-badge ${user.role}`}>
    {user.role}
  </span>
</p>

<button
  className="edit-button"
  onClick={() => handleEditUser(user)}
>
  Edit User
</button>

<button
  className="delete-button"
  onClick={() => handleDeleteUser(user._id)}
>
  Delete User
</button>


{editingUser === user._id && (
  <div className="edit-form">
    <h3>Edit User Details</h3>

    <input
      type="text"
      value={editName}
      onChange={(e) => setEditName(e.target.value)}
      placeholder="Enter new name"
    />

    <input
      type="email"
      value={editEmail}
      onChange={(e) => setEditEmail(e.target.value)}
      placeholder="Enter new email"
    />

    <button onClick={() => handleUpdateUser(user._id)}>
      Save Changes
    </button>

    <button onClick={() => setEditingUser(null)}>
      Cancel
    </button>
  </div>
)}

      <hr />
    </div>
  ))
)}
    </div>
  );
};

export default AdminDashboard;