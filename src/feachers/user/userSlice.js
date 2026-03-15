import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = "http://localhost:3000/users";

// Async Thunks
export const addUser = createAsyncThunk(
  "users/addUser",
  async (userData) => {
    const response = await axios.post(url, userData);
    return response.data;
  }
);

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await axios.get(url);
    return response.data;
  }
);

export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id) => {
    await axios.delete(`${url}/${id}`);
    return id;
  }
);

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (user) => {
    const response = await axios.put(`${url}/${user.id}`, user);
    return response.data; // updated user
  }
);

// Slice
const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    name: "",
    email: "",
    editingUserId: null,
    status: "idle",
    error: null,
  },
  reducers: {
  updateName: (state, action) => { state.name = action.payload; },
  updateEmail: (state, action) => { state.email = action.payload; },
  setEditingUserId: (state, action) => { state.editingUserId = action.payload; },
  resetStatus: (state) => {
    state.status = "idle";
    state.error = null;
  },
},
  extraReducers: (builder) => {
    builder
      // Add user
      .addCase(addUser.pending, (state) => { state.status = "loading"; })
      .addCase(addUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users.push(action.payload);
        state.name = "";
        state.email = "";
      })
      .addCase(addUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Fetch users
      .addCase(fetchUsers.pending, (state) => { state.status = "loading"; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Delete user
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(user => user.id !== action.payload);
      })

      // Update user
      .addCase(updateUser.pending, (state) => { state.status = "loading"; })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.users.findIndex(u => u.id === action.payload.id);
        if (index !== -1) state.users[index] = action.payload;
        state.name = "";
        state.email = "";
        state.editingUserId = null;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { updateName, updateEmail, setEditingUserId, resetStatus } = userSlice.actions;
export default userSlice.reducer;