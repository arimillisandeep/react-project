function UserForm({
  showForm,
  setShowForm,
  newUser,
  setNewUser,
  handleAddUser,
  isEditing,
}) {
  if (!showForm) return null;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        marginBottom: "20px",
        background: "#f5f5f5",
      }}
    >
      <h2>{isEditing ? "Edit User" : "Add User"}</h2>

      <input
        type="text"
        placeholder="First Name"
        value={newUser.firstName}
        onChange={(e) =>
          setNewUser({ ...newUser, firstName: e.target.value })
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Last Name"
        value={newUser.lastName}
        onChange={(e) =>
          setNewUser({ ...newUser, lastName: e.target.value })
        }
      />

      <br />
      <br />

      <input
        type="email"
        placeholder="Email"
        value={newUser.email}
        onChange={(e) =>
          setNewUser({ ...newUser, email: e.target.value })
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Department"
        value={newUser.department}
        onChange={(e) =>
          setNewUser({ ...newUser, department: e.target.value })
        }
      />

      <br />
      <br />

      <button onClick={handleAddUser}>
        {isEditing ? "Update" : "Save"}
      </button>

      <button
        onClick={() => setShowForm(false)}
        style={{ marginLeft: "10px" }}
      >
        Cancel
      </button>
    </div>
  );
}

export default UserForm;