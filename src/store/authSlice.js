import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "../api/siteApi";

const TOKEN_KEY = "zha_admin_token";
const USER_KEY = "zha_admin_user";

function readStoredAuth() {
  if (typeof window === "undefined") return { token: null, user: null };
  try {
    return {
      token: localStorage.getItem(TOKEN_KEY),
      user: JSON.parse(localStorage.getItem(USER_KEY) || "null"),
    };
  } catch {
    return { token: null, user: null };
  }
}

export const fetchAccount = createAsyncThunk(
  "auth/fetchAccount",
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.getProfile();
    } catch (err) {
      return rejectWithValue({
        message: err.message || "تعذر جلب الحساب",
        status: err.status,
      });
    }
  },
  {
    condition: (_, { getState }) => {
      const { token, status } = getState().auth;
      if (!token) return false;
      if (status === "loading") return false;
    },
  }
);

export const updateAccount = createAsyncThunk(
  "auth/updateAccount",
  async (payload, { rejectWithValue }) => {
    try {
      const { new_password, new_password_confirmation, ...profile } = payload;
      const res = await authApi.updateProfile(profile);
      if (new_password) {
        await authApi.changePassword({
          current_password: payload.current_password,
          new_password,
        });
      }
      return res;
    } catch (err) {
      return rejectWithValue(err.message || "صار خطأ، حاول مرة تانية");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    user: null,
    isAuthenticated: false,
    hydrated: false,
    status: "idle",
    error: null,
  },
  reducers: {
    hydrateAuth(state) {
      const stored = readStoredAuth();
      state.token = stored.token ?? null;
      state.user = stored.user ?? null;
      state.isAuthenticated = !!stored.token;
      state.hydrated = true;
    },
    setAuth(state, { payload }) {
      state.token = payload.token;
      state.user = payload.user;
      state.isAuthenticated = true;
      state.hydrated = true;
      localStorage.setItem(TOKEN_KEY, payload.token);
      localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
    },
    clearAuth(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
      state.hydrated = true;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    },
    resetAuthStatus(state) {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccount.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAccount.fulfilled, (state, { payload }) => {
        state.status = "succeeded";
        state.user = payload;
        localStorage.setItem(USER_KEY, JSON.stringify(payload));
      })
      .addCase(fetchAccount.rejected, (state, { payload, error }) => {
        state.status = "failed";
        state.error = payload?.message || error.message;
        const status = payload?.status;
        if (status === 401 || status === 403) {
          state.token = null;
          state.user = null;
          state.isAuthenticated = false;
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
        }
      })

      .addCase(updateAccount.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateAccount.fulfilled, (state, { payload }) => {
        state.status = "succeeded";
        if (payload?.user) {
          state.user = payload.user;
          localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
        } else if (payload?.recovery_email) {
          state.user = { ...state.user, recovery_email: payload.recovery_email };
          localStorage.setItem(USER_KEY, JSON.stringify(state.user));
        }
      })
      .addCase(updateAccount.rejected, (state, { payload, error }) => {
        state.status = "failed";
        state.error = payload || error.message;
      });
  },
});

export const { hydrateAuth, setAuth, clearAuth, resetAuthStatus } = authSlice.actions;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthHydrated = (state) => state.auth.hydrated;
export const selectAuthUser = (state) => state.auth.user;
export const selectAuthToken = (state) => state.auth.token;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
