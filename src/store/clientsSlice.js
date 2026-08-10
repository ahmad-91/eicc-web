// src/store/clientsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { clientsApi } from "api/siteApi";
import { createClientModel } from "../types/client";

/** @typedef {import("../types/client").Client} Client */
/** @typedef {import("../types/client").ClientState} ClientState */

export const fetchClients = createAsyncThunk(
  "clients/fetchAll",
  clientsApi.getAll,
  {
    condition: (_, { getState }) => {
      const { status } = getState().clients;
      if (status === "loading" || status === "succeeded") {
        return false;
      }
    },
  }
);
export const createClient = createAsyncThunk(
  "clients/create",
  clientsApi.create,
);
export const updateClient = createAsyncThunk(
  "clients/update",
  ({ id, data }) => clientsApi.update(id, data),
);
export const deleteClient = createAsyncThunk(
  "clients/delete",
  clientsApi.delete,
);

const clientsSlice = createSlice({
  name: "clients",
  /** @type {ClientState} */
  initialState: { items: [], loading: false, error: null, status: "idle" },
  reducers: {
    resetClientsStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchClients.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.items = (Array.isArray(a.payload) ? a.payload : []).map((raw) =>
          createClientModel(raw ?? {})
        );
      })
      .addCase(fetchClients.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      .addCase(createClient.fulfilled, (s, a) => {
        s.items.push(createClientModel(a.payload ?? {}));
      })
      .addCase(updateClient.fulfilled, (s, a) => {
        const updated = createClientModel(a.payload ?? {});
        const idx = s.items.findIndex((i) => i.id === updated.id);
        if (idx !== -1) s.items[idx] = updated;
      })
      .addCase(deleteClient.fulfilled, (s, a) => {
        s.items = s.items.filter((i) => i.id !== a.meta.arg);
      });
  },
});

export default clientsSlice.reducer;
export const { resetClientsStatus } = clientsSlice.actions;

export const selectClients = (s) => s.clients.items;
export const selectClientsLoading = (s) => s.clients.loading;
export const selectClientsError = (s) => s.clients.error;
export const selectClientsStatus = (s) => s.clients.status;