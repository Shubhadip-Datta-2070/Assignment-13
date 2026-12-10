
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

import {
  selectFilteredStudents,
} from "../features/students/studentsSlice";

import {
  setSearchTerm,
  setDepartment,
  setSemester,
  setSection,
} from "../features/filters/filtersSlice";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);

  const filters = useSelector((state) => state.filters);

  const [editingStudent, setEditingStudent] = useState(null);

  const finishEditing = () => {
    setEditingStudent(null);
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Student Management</h1>
          <p>Add, edit, search and manage student records.</p>
        </div>

        <span className="student-count">
          {students.length} Students
        </span>
      </div>

      <StudentForm
        editingStudent={editingStudent}
        onFinish={finishEditing}
      />

      <section className="filter-panel">
        <input
          placeholder="Search by ID or name..."
          value={filters.searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        />

        <select
          value={filters.department}
          onChange={(e) => dispatch(setDepartment(e.target.value))}
        >
          <option value="all">All Departments</option>
          <option>Computer Science</option>
          <option>Information Technology</option>
          <option>Commerce</option>
          <option>Management</option>
        </select>

        <select
          value={filters.semester}
          onChange={(e) => dispatch(setSemester(e.target.value))}
        >
          <option value="all">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
            <option key={semester} value={String(semester)}>
              Semester {semester}
            </option>
          ))}
        </select>

        <select
          value={filters.section}
          onChange={(e) => dispatch(setSection(e.target.value))}
        >
          <option value="all">All Sections</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>
      </section>

      <StudentList
        students={students}
        onEdit={setEditingStudent}
      />
    </div>
  );
}

export default Students;
