
import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";

// Fetch students from an API
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();

      // Convert API data into our student format
      return data.map((student, index) => ({
        id: `STU${String(index + 1).padStart(3, "0")}`,
        name: student.name,
        department: "Computer Science",
        semester: "1",
        section: "A",
        email: student.email,
      }));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  students: [],
  loading: false,
  error: null,
};

const studentsSlice = createSlice({
  name: "students",
  initialState,

  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentsSlice.actions;

// Basic selector
export const selectAllStudents = (state) =>
  state.students.students;

// Memoized selector
export const selectFilteredStudents = createSelector(
  [
    selectAllStudents,
    (state) => state.filters.searchTerm,
    (state) => state.filters.department,
    (state) => state.filters.semester,
    (state) => state.filters.section,
  ],

  (students, searchTerm, department, semester, section) => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDepartment =
        department === "all" ||
        student.department === department;

      const matchesSemester =
        semester === "all" ||
        student.semester === semester;

      const matchesSection =
        section === "all" ||
        student.section === section;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesSemester &&
        matchesSection
      );
    });
  }
);

export default studentsSlice.reducer;
