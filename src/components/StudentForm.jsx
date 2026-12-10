
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addStudent, updateStudent } from "../features/students/studentsSlice";

const emptyForm = {
  id: "",
  name: "",
  department: "Computer Science",
  semester: "1",
  section: "A",
  email: "",
};

function StudentForm({ editingStudent, onFinish }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    } else {
      setForm(emptyForm);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      dispatch(updateStudent(form));
    } else {
      dispatch(addStudent(form));
    }

    setForm(emptyForm);
    onFinish();
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h3>{editingStudent ? "Edit Student" : "Add New Student"}</h3>

      <input
        name="id"
        placeholder="Student ID (e.g. STU101)"
        value={form.id}
        onChange={handleChange}
        disabled={Boolean(editingStudent)}
        required
      />

      <input
        name="name"
        placeholder="Student Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <select
        name="department"
        value={form.department}
        onChange={handleChange}
      >
        <option>Computer Science</option>
        <option>Information Technology</option>
        <option>Commerce</option>
        <option>Management</option>
      </select>

      <select
        name="semester"
        value={form.semester}
        onChange={handleChange}
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
          <option key={semester} value={String(semester)}>
            Semester {semester}
          </option>
        ))}
      </select>

      <select
        name="section"
        value={form.section}
        onChange={handleChange}
      >
        <option value="A">Section A</option>
        <option value="B">Section B</option>
        <option value="C">Section C</option>
      </select>

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        required
      />

      <div className="form-actions">
        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

        {editingStudent && (
          <button type="button" className="cancel-btn" onClick={onFinish}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
