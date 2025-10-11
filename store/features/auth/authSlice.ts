import { RootState } from "@/store";
import axios from "@/store/utils/axiosInstance";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { useSelector } from "react-redux";

// -------------------
// Types
// -------------------
interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];
  authUserId: number;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

interface LoginCredentials {
  username: string;
  password: string;
}

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
};

// -------------------
// Helpers
// -------------------
const saveTokens = (accessToken: string, refreshToken: string) => {
  Cookies.set("accessToken", accessToken, {
    expires: 1 / 24, // 1 hour
    sameSite: "Strict",
    secure: process.env.NODE_ENV === "production",
  });
  Cookies.set("refreshToken", refreshToken, {
    expires: 7,
    sameSite: "Strict",
    secure: process.env.NODE_ENV === "production",
  });
};

const clearTokens = () => {
  Cookies.remove("accessToken");
  Cookies.remove("refreshToken");
};

// -------------------
// Async Thunks
// -------------------
export const loginUser = createAsyncThunk<LoginResponse, LoginCredentials>(
  "auth/loginUser",
  async (credentials) => {
    const { data } = await axios.post("/auth/login", credentials);
    saveTokens(data.accessToken, data.refreshToken);
    return data;
  }
);

// -------------------
// Slice
// -------------------
const initialState: AuthState = {
  user: null,
  accessToken: Cookies.get("accessToken") || null,
  refreshToken: Cookies.get("refreshToken") || null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      saveTokens(action.payload.accessToken, action.payload.refreshToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      clearTokens();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to login";
      });
  },
});

// -------------------
// Exports
// -------------------
export const { logout, setCredentials } = authSlice.actions;
export default authSlice.reducer;

// Hook
export const useIsLoggedIn = () =>
  useSelector((state: RootState) => Boolean(state.auth.accessToken));
