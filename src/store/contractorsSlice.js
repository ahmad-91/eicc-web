// src/store/contractorsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { contractorsApi } from "api/siteApi";
import { createContractorModel } from "../types/contractor";

/** @typedef {import("../types/contractor").Contractor} Contractor */
/** @typedef {import("../types/contractor").ContractorState} ContractorState */

export const fetchContractors = createAsyncThunk(
  "contractors/fetchAll",
  contractorsApi.getAll,
  {
    condition: (_, { getState }) => {
      const { status } = getState().contractors;
      if (status === "loading" || status === "succeeded") {
        return false;
      }
    },
  }
);
export const createContractor = createAsyncThunk(
  "contractors/create",
  contractorsApi.create,
);
export const updateContractor = createAsyncThunk(
  "contractors/update",
  ({ id, data }) => contractorsApi.update(id, data),
);
export const deleteContractor = createAsyncThunk(
  "contractors/delete",
  contractorsApi.delete,
);

const contractorsSlice = createSlice({
  name: "contractors",
  /** @type {ContractorState} */
  initialState: { items: [], loading: false, error: null, status: "idle" },
  reducers: {
    resetContractorsStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContractors.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchContractors.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.items = (Array.isArray(a.payload) ? a.payload : []).map((raw) =>
          createContractorModel(raw ?? {})
        );
      })
      .addCase(fetchContractors.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      .addCase(createContractor.fulfilled, (s, a) => {
        s.items.push(createContractorModel(a.payload ?? {}));
      })
      .addCase(updateContractor.fulfilled, (s, a) => {
        const updated = createContractorModel(a.payload ?? {});
        const idx = s.items.findIndex((i) => i.id === updated.id);
        if (idx !== -1) s.items[idx] = updated;
      })
      .addCase(deleteContractor.fulfilled, (s, a) => {
        s.items = s.items.filter((i) => i.id !== a.meta.arg);
      });
  },
});

export default contractorsSlice.reducer;
export const { resetContractorsStatus } = contractorsSlice.actions;

export const selectContractors = (s) => s.contractors.items;
export const selectContractorsLoading = (s) => s.contractors.loading;
export const selectContractorsError = (s) => s.contractors.error;
export const selectContractorsStatus = (s) => s.contractors.status;