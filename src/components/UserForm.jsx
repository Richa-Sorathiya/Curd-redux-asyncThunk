import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, updateUser, updateName, updateEmail, resetStatus } from "../feachers/user/userSlice";

const UserForm = () => {
  const dispatch = useDispatch();
  const { name, email, status, error, editingUserId } = useSelector((state) => state.users);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (editingUserId) {
      dispatch(updateUser({ id: editingUserId, name, email }));
    } else {
      dispatch(addUser({ name, email }));
    }
  };

  // Reset status after 3 seconds
//   useEffect(() => {
//     if (status === "succeeded" || status === "failed") {
//       const timer = setTimeout(() => {
//         dispatch(resetStatus());
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [status, dispatch]);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌟 User Management</h1>
      <form style={styles.form} onSubmit={handleFormSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => dispatch(updateName(e.target.value))}
          style={styles.input}
          required
        />
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => dispatch(updateEmail(e.target.value))}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>
          {editingUserId ? "Update User" : "Add User"}
        </button>
      </form>

      {/* <div style={styles.message}>
        {status === "loading" && <p style={styles.loading}>Loading...</p>}
        {status === "succeeded" && !editingUserId && <p style={styles.success}>User added successfully! 🎉</p>}
        {status === "succeeded" && editingUserId && <p style={styles.success}>User updated successfully! ✨</p>}
        {status === "failed" && <p style={styles.error}>Error: {error}</p>}
      </div> */}
    </div>
  );
};

// Fancy CSS
const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    background: "linear-gradient(135deg, #f9f9f9, #e0f7fa)",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: {
    marginBottom: "20px",
    color: "#00796b",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outline: "none",
    transition: "0.3s",
  },
  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#00796b",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },
  message: {
    marginTop: "20px",
    minHeight: "24px",
  },
  loading: { color: "#00796b" },
  success: { color: "#2e7d32", fontWeight: "bold" },
  error: { color: "#c62828", fontWeight: "bold" },
};

export default UserForm;