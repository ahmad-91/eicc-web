import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { teamApi } from "../api/siteApi";

export const fetchTeam = createAsyncThunk(
  "team/fetch",
  () => teamApi.get(),
  {
    condition: (_, { getState }) => {
      const { status } = getState().team;
      if (status === "loading" || status === "succeeded") return false;
    },
  }
);

export const updateTeamGroups = createAsyncThunk(
  "team/updateGroups",
  (data) => teamApi.updateGroups(data)
);

export const storeOrUpdateMember = createAsyncThunk(
  "team/storeOrUpdateMember",
  ({ id, data }) => teamApi.storeOrUpdateMember(id, data)
);

export const destroyMember = createAsyncThunk(
  "team/destroyMember",
  (id) => teamApi.destroyMember(id)
);const teamSlice = createSlice({
  name: "team",
  initialState: { data: { groups: [], members: [] }, loading: false, error: null, status: "idle" },
  reducers: {
    resetTeamStatus: (s) => { s.status = "idle"; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeam.pending, (s) => { s.loading = true; s.status = "loading"; s.error = null; })
      .addCase(fetchTeam.fulfilled, (s, a) => { s.loading = false; s.status = "succeeded"; s.data = a.payload ?? { groups: [], members: [] }; })
      .addCase(fetchTeam.rejected, (s, a) => { s.loading = false; s.status = "failed"; s.error = a.error.message; })

      .addCase(updateTeamGroups.pending, (s) => { s.loading = true; })
      .addCase(updateTeamGroups.fulfilled, (s, a) => { s.loading = false; s.data = a.payload ?? s.data; })
      .addCase(updateTeamGroups.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      .addCase(storeOrUpdateMember.pending, (s) => { s.loading = true; })
      .addCase(storeOrUpdateMember.fulfilled, (s) => { s.loading = false; s.status = "idle"; })
      .addCase(storeOrUpdateMember.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      .addCase(destroyMember.pending, (s) => { s.loading = true; })
      .addCase(destroyMember.fulfilled, (s) => { s.loading = false; s.status = "idle"; })
      .addCase(destroyMember.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  },
});

export default teamSlice.reducer;
export const { resetTeamStatus } = teamSlice.actions;

export const selectTeam = (s) => s.team.data;
export const selectTeamGroups = (s) => s.team.data.groups;
export const selectTeamMembers = (s) => s.team.data.members;
export const selectTeamLoading = (s) => s.team.loading;
export const selectTeamError = (s) => s.team.error;
export const selectTeamStatus = (s) => s.team.status;







