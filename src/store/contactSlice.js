// src/features/contact/contactSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { contactApi } from "../api/siteApi";
import { createContactModel } from "../types/contact";

/** @typedef {import("../types/contact").Contact} Contact */
/** @typedef {import("../types/contact").ContactState} ContactState */

export const fetchContact = createAsyncThunk(
  "contact/fetch",
  contactApi.get,
  {
    condition: (_, { getState }) => {
      const { status } = getState().contact;
      if (status === "loading" || status === "succeeded") {
        return false;
      }
    },
  }
);
export const updateContact = createAsyncThunk(
  "contact/update",
  contactApi.update,
);

const contactSlice = createSlice({
  name: "contact",
  /** @type {ContactState} */
  initialState: { data: createContactModel(), loading: false, error: null, status: "idle" },
  reducers: {
    resetContactStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContact.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchContact.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.data = createContactModel(a.payload ?? {});
      })
      .addCase(fetchContact.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      .addCase(updateContact.pending, (s) => {
        s.loading = true;
      })
      .addCase(updateContact.fulfilled, (s, a) => {
        s.loading = false;
        s.data = createContactModel(a.payload ?? {});
      })
      .addCase(updateContact.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      });
  },
});

export default contactSlice.reducer;
export const { resetContactStatus } = contactSlice.actions;

export const selectContact = (s) => s.contact.data;
export const selectContactLoading = (s) => s.contact.loading;
export const selectContactError = (s) => s.contact.error;
export const selectContactStatus = (s) => s.contact.status;