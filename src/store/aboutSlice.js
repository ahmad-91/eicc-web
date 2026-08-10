// src/features/about/aboutSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { aboutApi } from "../api/siteApi";
import { createAboutModel } from "../types/about";

/** @typedef {import("../types/about").About} About */
/** @typedef {import("../types/about").AboutState} AboutState */

export const fetchAbout = createAsyncThunk(
  "about/fetch",
  aboutApi.get,
  {
    condition: (_, { getState }) => {
      const { status } = getState().about;
      if (status === "loading" || status === "succeeded") {
        return false;
      }
    },
  }
);
export const updateAbout = createAsyncThunk("about/update", aboutApi.update);

const aboutSlice = createSlice({
  name: "about",
  /** @type {AboutState} */
  initialState: { data: createAboutModel(), loading: false, error: null, status: "idle" },
  reducers: {
    resetAboutStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAbout.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchAbout.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.data = createAboutModel(a.payload ?? {});
      })
      .addCase(fetchAbout.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      .addCase(updateAbout.pending, (s) => {
        s.loading = true;
      })
      .addCase(updateAbout.fulfilled, (s, a) => {
        s.loading = false;
        s.data = createAboutModel(a.payload ?? {});
      })
      .addCase(updateAbout.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      });
  },
});

export default aboutSlice.reducer;
export const { resetAboutStatus } = aboutSlice.actions;

export const selectAbout = (s) => s.about.data;
export const selectAboutLoading = (s) => s.about.loading;
export const selectAboutError = (s) => s.about.error;
export const selectAboutStatus = (s) => s.about.status;