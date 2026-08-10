// src/store/index.js
import { configureStore } from "@reduxjs/toolkit";
import heroReducer from "./heroSlice";
import aboutReducer from "./aboutSlice";
import contactReducer from "./contactSlice";
import projectsReducer from "./projectsSlice";
import authReducer from "./authSlice";
import teamReducer from "./teamSlice";
import clientSlice from "./clientsSlice";
import contractorSlice from "./contractorsSlice";
import certificationsSlice from "./certificationsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    hero: heroReducer,
    about: aboutReducer,
    contact: contactReducer,
    projects: projectsReducer,
    team: teamReducer,
    clients: clientSlice,
    contractors: contractorSlice,
    certifications: certificationsSlice,
  },
});
