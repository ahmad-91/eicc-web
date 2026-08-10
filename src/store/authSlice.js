import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../api/siteApi';

const stored = (() => {
  try {
    return {
      token: localStorage.getItem('zha_admin_token'),
      user: JSON.parse(localStorage.getItem('zha_admin_user') || 'null'),
    };
  } catch {
    return { token: null, user: null };
  }
})();

export const fetchAccount = createAsyncThunk(
  'auth/fetchAccount',
  authApi.getProfile,
  {
    condition: (_, { getState }) => {
      const { status } = getState().auth;
      if (status === 'loading') return false;
    },
  }
);

export const updateAccount = createAsyncThunk(
  'auth/updateAccount',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authApi.updateProfile(payload);
      return res;
    } catch (err) {
      return rejectWithValue(err.message || 'صار خطأ، حاول مرة تانية');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token:           stored.token  ?? null,
    user:            stored.user   ?? null,
    isAuthenticated: !!stored.token,
    status:          'idle',
    error:           null,
  },
  reducers: {
    setAuth(state, { payload }) {
      state.token           = payload.token;
      state.user            = payload.user;
      state.isAuthenticated = true;
      localStorage.setItem('zha_admin_token', payload.token);
      localStorage.setItem('zha_admin_user',  JSON.stringify(payload.user));
    },
    clearAuth(state) {
      state.token           = null;
      state.user            = null;
      state.isAuthenticated = false;
      state.status          = 'idle';
      state.error           = null;
      localStorage.removeItem('zha_admin_token');
      localStorage.removeItem('zha_admin_user');
    },
    resetAuthStatus(state) {
      state.status = 'idle';
      state.error  = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccount.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(fetchAccount.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.user   = payload;
        localStorage.setItem('zha_admin_user', JSON.stringify(payload));
      })
      .addCase(fetchAccount.rejected, (state, { error }) => {
        state.status          = 'failed';
        state.error           = error.message;
        state.token           = null;
        state.user            = null;
        state.isAuthenticated = false;
        localStorage.removeItem('zha_admin_token');
        localStorage.removeItem('zha_admin_user');
      })

      .addCase(updateAccount.pending, (state) => {
        state.status = 'loading';
        state.error  = null;
      })
      .addCase(updateAccount.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        if (payload?.user) {
          state.user = payload.user;
          localStorage.setItem('zha_admin_user', JSON.stringify(payload.user));
        } else if (payload?.recovery_email) {
          state.user = { ...state.user, recovery_email: payload.recovery_email };
          localStorage.setItem('zha_admin_user', JSON.stringify(state.user));
        }
      })
      .addCase(updateAccount.rejected, (state, { payload, error }) => {
        state.status = 'failed';
        state.error  = payload || error.message;
      });
  },
});

export const { setAuth, clearAuth, resetAuthStatus } = authSlice.actions;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthUser        = (state) => state.auth.user;
export const selectAuthToken       = (state) => state.auth.token;
export const selectAuthStatus      = (state) => state.auth.status;
export const selectAuthError       = (state) => state.auth.error;

export default authSlice.reducer;