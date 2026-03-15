import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser, updateName, updateEmail, setEditingUserId } from "../feachers/user/userSlice";

const UserList = () => {
  const dispatch = useDispatch();
  const { users, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    if (status === "idle") dispatch(fetchUsers());
  }, [status, dispatch]);

  const handleDelete = (id) => dispatch(deleteUser(id));
  const handleEdit = (user) => {
    dispatch(updateName(user.name));
    dispatch(updateEmail(user.email));
    dispatch(setEditingUserId(user.id));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>User List</h2>

      {status === "loading" && <p style={styles.loading}>Loading users...</p>}
      {status === "failed" && <p style={styles.error}>Error: {error}</p>}
      {status === "succeeded" && users.length === 0 && <p>No users found</p>}

      <ul style={styles.list}>
        {Array.isArray(users) && users.map(user => (
          <li key={user.id} style={styles.listItem}>
            <div>
              <strong>{user.name}</strong> - {user.email}
            </div>
            <div>
              <button style={{...styles.button, backgroundColor:"#f57c00"}} onClick={() => handleEdit(user)}>Edit</button>
              <button style={{...styles.button, backgroundColor:"#c62828"}} onClick={() => handleDelete(user.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: { color: "#00796b", marginBottom: "20px", textAlign:"center" },
  list: { listStyle: "none", padding: 0, display:"flex", flexDirection:"column", gap:"15px" },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },
  button: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    marginLeft: "10px",
    transition: "0.3s",
  },
  loading: { color: "#00796b", textAlign:"center" },
  error: { color: "#c62828", textAlign:"center", fontWeight:"bold" },
};

export default UserList;