import { useEffect, useState } from "react";
import axios from "axios";
import UserTable from "./components/UserTable";
import UserForm from "./components/UserForm";
import Pagination from "./components/Pagination";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10);

  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = response.data.map((user) => {
        const names = user.name.split(" ");

        return {
          id: user.id,
          firstName: names[0],
          lastName: names.slice(1).join(" "),
          email: user.email,
          department: "IT",
        };
      });

      setUsers(data);
    } catch (error) {
      alert("Failed to load users");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.firstName.toLowerCase().includes(search.toLowerCase()) ||
      user.lastName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const handleAddUser = async () => {
    if (
      !newUser.firstName ||
      !newUser.lastName ||
      !newUser.email ||
      !newUser.department
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(
          `https://jsonplaceholder.typicode.com/users/${editId}`,
          newUser
        );

        setUsers(
          users.map((user) =>
            user.id === editId ? { ...user, ...newUser } : user
          )
        );

        setIsEditing(false);
        setEditId(null);
      } else {
        const response = await axios.post(
          "https://jsonplaceholder.typicode.com/users",
          newUser
        );

        const addedUser = {
          id: users.length + 1,
          ...response.data,
        };

        setUsers([addedUser, ...users]);
      }

      setNewUser({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
      });

      setShowForm(false);
    } catch (error) {
      alert("Operation Failed");
    }
  };

  const handleEdit = (user) => {
    setShowForm(true);
    setIsEditing(true);
    setEditId(user.id);

    setNewUser({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      department: user.department,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
      alert("Delete Failed");
    }
  };
    return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>User Management Dashboard</h1>

        <button
          onClick={() => {
            setShowForm(true);
            setIsEditing(false);
            setNewUser({
              firstName: "",
              lastName: "",
              email: "",
              department: "",
            });
          }}
        >
          Add User
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search by Name or Email"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          style={{
            padding: "10px",
            width: "300px",
          }}
        />
      </div>

      <UserForm
        showForm={showForm}
        setShowForm={setShowForm}
        newUser={newUser}
        setNewUser={setNewUser}
        handleAddUser={handleAddUser}
        isEditing={isEditing}
      />

      <UserTable
        users={currentUsers}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        usersPerPage={usersPerPage}
        setUsersPerPage={setUsersPerPage}
        totalUsers={filteredUsers.length}
      />
    </div>
  );
}

export default App;