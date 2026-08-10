// src/features/certifications/certificationsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { certificationsApi } from "api/siteApi";
import { createCertificationModel } from "../types/certification";

/** @typedef {import("../types/certification").Certification} Certification */
/** @typedef {import("../types/certification").CertificationState} CertificationState */

export const fetchCertifications = createAsyncThunk(
  "certifications/fetchAll",
  certificationsApi.getAll,
  {
    condition: (_, { getState }) => {
      const { status } = getState().certifications;
      return status !== "loading" && status !== "succeeded";
    },
  }
);

export const createCertification = createAsyncThunk(
  "certifications/create",
  certificationsApi.create,
);
export const updateCertification = createAsyncThunk(
  "certifications/update",
  ({ id, data }) => certificationsApi.update(id, data),
);
export const deleteCertification = createAsyncThunk(
  "certifications/delete",
  certificationsApi.delete,
);

const certificationsSlice = createSlice({
  name: "certifications",
  /** @type {CertificationState} */
  initialState: {
    items: [],
    loading: false,
    error: null,
    status: "idle",
  },
  reducers: {
    resetCertificationsStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCertifications.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchCertifications.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.items = (Array.isArray(a.payload) ? a.payload : []).map((raw) =>
          createCertificationModel(raw ?? {})
        );
      })
      .addCase(fetchCertifications.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      .addCase(createCertification.fulfilled, (s, a) => {
        s.items.push(createCertificationModel(a.payload ?? {}));
      })
      .addCase(updateCertification.fulfilled, (s, a) => {
        const updated = createCertificationModel(a.payload ?? {});
        const idx = s.items.findIndex((i) => i.id === updated.id);
        if (idx !== -1) s.items[idx] = updated;
      })
      .addCase(deleteCertification.fulfilled, (s, a) => {
        s.items = s.items.filter((i) => i.id !== a.meta.arg);
      });
  },
});

export default certificationsSlice.reducer;
export const { resetCertificationsStatus } = certificationsSlice.actions;

export const selectCertifications = (s) => s.certifications.items;
export const selectCertificationsLoading = (s) => s.certifications.loading;
export const selectCertificationsError = (s) => s.certifications.error;
export const selectCertificationsStatus = (s) => s.certifications.status;