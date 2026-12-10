
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchTerm: "",
  department: "all",
  semester: "all",
  section: "all",
  subject: "all",
  date: new Date().toISOString().split("T")[0],
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setDepartment: (state, action) => {
      state.department = action.payload;
    },

    setSemester: (state, action) => {
      state.semester = action.payload;
    },

    setSection: (state, action) => {
      state.section = action.payload;
    },

    setSubject: (state, action) => {
      state.subject = action.payload;
    },

    setDate: (state, action) => {
      state.date = action.payload;
    },

    resetFilters: () => initialState,
  },
});

export const {
  setSearchTerm,
  setDepartment,
  setSemester,
  setSection,
  setSubject,
  setDate,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
