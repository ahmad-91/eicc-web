// src/features/projects/projectsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { projectsApi } from "api/siteApi";
import { createProjectModel } from "../types/project";

/** @typedef {import("../types/project").Project} Project */
/** @typedef {import("../types/project").ProjectsState} ProjectsState */

export const fetchProjects = createAsyncThunk(
  "projects/fetchAll",
  projectsApi.getAll,
  {
    condition: (_, { getState }) => {
      const { status } = getState().projects;
      return status !== "loading" && status !== "succeeded";
    },
  }
);

export const fetchProjectBySlug = createAsyncThunk(
  "projects/fetchBySlug",
  async (slug, { rejectWithValue }) => {
    try {
      const data = await projectsApi.getOne(slug);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "تعذر جلب المشروع");
    }
  }
);

export const createProject = createAsyncThunk(
  "projects/create",
  projectsApi.create,
);
export const updateProject = createAsyncThunk(
  "projects/update",
  ({ id, data }) => projectsApi.update(id, data),
);
export const deleteProject = createAsyncThunk(
  "projects/delete",
  projectsApi.delete,
);

const projectsSlice = createSlice({
  name: "projects",
  /** @type {ProjectsState} */
  initialState: {
    items: [],
    loading: false,
    error: null,
    status: "idle",
    // ── حالة المشروع المفرد ──
    current: null,
    currentLoading: false,
    currentError: null,
  },
  reducers: {
    resetProjectsStatus: (s) => { s.status = "idle"; },
    resetCurrentProject: (s) => {
      s.current = null;
      s.currentLoading = false;
      s.currentError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (s) => {
        s.loading = true;
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchProjects.fulfilled, (s, a) => {
        s.loading = false;
        s.status = "succeeded";
        s.items = (Array.isArray(a.payload) ? a.payload : []).map((raw) =>
          createProjectModel(raw ?? {})
        );
      })
      .addCase(fetchProjects.rejected, (s, a) => {
        s.loading = false;
        s.status = "failed";
        s.error = a.error.message;
      })

      // ── مشروع مفرد ──
      .addCase(fetchProjectBySlug.pending, (s) => {
        s.currentLoading = true;
        s.currentError = null;
      })
      .addCase(fetchProjectBySlug.fulfilled, (s, a) => {
        s.currentLoading = false;
        s.current = createProjectModel(a.payload ?? {});
      })
      .addCase(fetchProjectBySlug.rejected, (s, a) => {
        s.currentLoading = false;
        s.currentError = a.payload || a.error.message;
        s.current = null;
      })

      .addCase(createProject.fulfilled, (s, a) => {
        s.items.push(createProjectModel(a.payload ?? {}));
      })
      .addCase(updateProject.fulfilled, (s, a) => {
        const updated = createProjectModel(a.payload ?? {});
        const idx = s.items.findIndex((i) => i.id === updated.id);
        if (idx !== -1) s.items[idx] = updated;
      })
      .addCase(deleteProject.fulfilled, (s, a) => {
        s.items = s.items.filter((i) => i.id !== a.meta.arg);
      });
  },
});

export default projectsSlice.reducer;
export const { resetProjectsStatus, resetCurrentProject } = projectsSlice.actions;

export const selectProjects = (s) => s.projects.items;
export const selectProjectsByServiceId = (serviceId) => (s) =>
  s.projects.items.filter(
    (p) => p.serviceId != null && String(p.serviceId) === String(serviceId)
  );
export const selectProjectsLoading = (s) => s.projects.loading;
export const selectProjectsError = (s) => s.projects.error;
export const selectProjectsStatus = (s) => s.projects.status;

export const selectCurrentProject = (s) => s.projects.current;
export const selectCurrentProjectLoading = (s) => s.projects.currentLoading;
export const selectCurrentProjectError = (s) => s.projects.currentError;