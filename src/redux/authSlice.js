import { createSlice } from "@reduxjs/toolkit";
const token = localStorage.getItem("token");
const email = localStorage.getItem("email");

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: email,
    userToken: token,
    isAuthenticated: false,
  },
  reducers: {
    setAuthUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    setUserToken: (state, action) => {
      state.userToken = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.userToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
  },
});

export const { setAuthUser, setUserToken, logout } = authSlice.actions;
export default authSlice.reducer;
