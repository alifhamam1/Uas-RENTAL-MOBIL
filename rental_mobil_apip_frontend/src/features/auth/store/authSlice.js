import { createSlice } from "@reduxjs/toolkit";

const hasWindow = typeof window !== "undefined";
const getLS = (k, fallback = null) => {
  try {
    if (!hasWindow) return fallback;
    const v = localStorage.getItem(k);
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

const initialState = {
  user: (() => {
    const raw = getLS("user");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })(),
  token: getLS("token"), // access_token saja
  tokenType: getLS("tokenType"),
  abilities: (() => {
    const raw = getLS("abilities", "[]");
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  })(),
  isAuthenticated: !!getLS("token"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const {
        user,
        token,
        tokenType = "Bearer",
        abilities = [],
      } = action.payload || {};
      state.user = user;
      state.token = token;
      state.tokenType = tokenType;
      state.abilities = abilities;
      state.isAuthenticated = Boolean(token);

      if (hasWindow) {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token || "");
        localStorage.setItem("tokenType", tokenType);
        localStorage.setItem("abilities", JSON.stringify(abilities));
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.tokenType = null;
      state.abilities = [];
      state.isAuthenticated = false;

      if (hasWindow) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("tokenType");
        localStorage.removeItem("abilities");
      }
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
