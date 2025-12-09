import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sidebarOpen: true,
  darkMode: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false;
    },
    openSidebar: (state) => {
      state.sidebarOpen = true;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
});

export const { toggleSidebar, closeSidebar, openSidebar, toggleDarkMode } =
  uiSlice.actions;
export default uiSlice.reducer;
