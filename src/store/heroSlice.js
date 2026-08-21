// src/features/hero/heroSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { heroApi } from "../api/siteApi";
import { createHeroModel } from "../types/hero";

/** @typedef {import("../types/hero").Hero} Hero */
/** @typedef {import("../types/hero").HeroState} HeroState */

export const fetchHero = createAsyncThunk(
  "hero/fetch",
  heroApi.get,
  {
    // ← الإضافة الوحيدة الجديدة
    condition: (_, { getState }) => {
      const { status } = getState().hero;
      // ما تنفذي الـ thunk إذا فيه طلب شغال أو خلص بنجاح
      if (status === "loading" || status === "succeeded") {
        return false;
      }
    },
  }
);

export const updateHero = createAsyncThunk("hero/update", heroApi.update);
// ⚠️ updateHero ما بدها condition — هاي عملية كتابة لازم تنفذ دايمًا لما تُستدعى

const heroSlice = createSlice({
  name: "hero",
  /** @type {HeroState} */
  initialState: {
    data: createHeroModel(),
    loading: false,
    error: null,
    status: "idle", // ← الحقل الجديد: 'idle' | 'loading' | 'succeeded' | 'failed'
  },
  reducers: {
    resetHeroStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHero.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchHero.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.data = createHeroModel(a.payload ?? {});
      })
      .addCase(fetchHero.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      .addCase(updateHero.pending, (s) => {
        s.loading = true;
      })
      .addCase(updateHero.fulfilled, (s, a) => {
        s.loading = false;
        s.data = createHeroModel(a.payload ?? {});
      })
      .addCase(updateHero.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      });
  },
});

export default heroSlice.reducer;
export const { resetHeroStatus } = heroSlice.actions;

// Selectors
export const selectHero = (s) => s.hero.data;
export const selectHeroLoading = (s) => s.hero.loading;
export const selectHeroError = (s) => s.hero.error;
export const selectHeroStatus = (s) => s.hero.status; // ← اختياري، بس مفيد لو بدك تتحكمي يدويًا