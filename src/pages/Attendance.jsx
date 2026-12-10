
import { useDispatch, useSelector } from "react-redux";

import {
  selectFilteredStudents,
} from "../features/students/studentsSlice";

import {
  setDate,
  setSubject,
  setSemester,
  setSection,
} from "../features/filters/filtersSlice";

import {
  markAttendance,
} from "../features/attendance/attendanceSlice";

const subjects = [
  "Data Structures",
  "Database Management System",
  "Operating Systems",
  "Computer Networks",
  "Java Programming",
];

const statuses = [
  { value: "P", label: "Present" },
  { value: "A", label: "Absent" },
  { value: "PL", label: "Internship Placed" },
  { value: "E", label: "Official Engagement" },
];

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);

  const filters = useSelector((state) => state.filters);

  const records = useSelector(
    (state) => state.attendance.records
  );

  // Find an existing attendance record
  const getAttendance = (studentId) => {
    return records.find(
      (record) =>
        record.studentId === studentId &&
        record.subject === filters.subject &&
        record.date === filters.date
    );
  };

  // Mark or update attendance
  const handleStatusChange = (student, status) => {
    dispatch(
      markAttendance({
        id: `${filters.date}-${filters.subject}-${student.id}`,
        studentId: student.id,
        studentName: student.name,
        subject: filters.subject,
        date: filters.date,
        semester: student.semester,
        section: student.section,
        status,
      })
    );
  };

  const selectedRecords = students.map((student) =>
    getAttendance(student.id)
  );

  const presentCount = selectedRecords.filter(
    (record) => record?.status === "P"
  ).length;

  const absentCount = selectedRecords.filter(
    (record) => record?.status === "A"
  ).length;

  const placedCount = selectedRecords.filter(
    (record) => record?.status === "PL"
  ).length;

  const engagementCount = selectedRecords.filter(
    (record) => record?.status === "E"
  ).length;

  const markedCount = selectedRecords.filter(Boolean).length;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Mark Attendance</h1>
          <p>Select a class and record student attendance.</p>
        </div>
      </div>

      {/* Attendance filters */}

      <section className="attendance-filters">
        <div>
          <label>Attendance Date</label>

          <input
            type="date"
            value={filters.date}
            onChange={(e) =>
              dispatch(setDate(e.target.value))
            }
          />
        </div>

        <div>
          <label>Subject</label>

          <select
            value={filters.subject}
            onChange={(e) =>
              dispatch(setSubject(e.target.value))
            }
          >
            <option value="all">Select Subject</option>

            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Semester</label>

          <select
            value={filters.semester}
            onChange={(e) =>
              dispatch(setSemester(e.target.value))
            }
          >
            <option value="all">Select Semester</option>

            {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
              <option key={semester} value={String(semester)}>
                Semester {semester}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Section</label>

          <select
            value={filters.section}
            onChange={(e) =>
              dispatch(setSection(e.target.value))
            }
          >
            <option value="all">Select Section</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>
      </section>

      {/* Attendance summary */}

      <div className="attendance-summary">
        <div className="summary-card">
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>

        <div className="summary-card">
          <p>Present</p>
          <h2>{presentCount}</h2>
        </div>

        <div className="summary-card">
          <p>Absent</p>
          <h2>{absentCount}</h2>
        </div>

        <div className="summary-card">
          <p>Internship Placed</p>
          <h2>{placedCount}</h2>
        </div>

        <div className="summary-card">
          <p>Official Engagement</p>
          <h2>{engagementCount}</h2>
        </div>
      </div>

      {/* Student attendance table */}

      <div className="attendance-table-container">
        <div className="attendance-table-heading">
          <h3>Student Attendance</h3>

          <span>
            {markedCount} / {students.length} Marked
          </span>
        </div>

        {filters.subject === "all" ||
        filters.semester === "all" ||
        filters.section === "all" ? (
          <p className="empty">
            Please select a subject, semester and section.
          </p>
        ) : students.length === 0 ? (
          <p className="empty">
            No students registered for this class.
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => {
                  const record = getAttendance(student.id);

                  return (
                    <tr key={student.id}>
                      <td>{student.id}</td>

                      <td>{student.name}</td>

                      <td>{student.department}</td>

                      <td>
                        <select
                          className="status-select"
                          value={record?.status || ""}
                          onChange={(e) =>
                            handleStatusChange(
                              student,
                              e.target.value
                            )
                          }
                        >
                          <option value="" disabled>
                            Select Status
                          </option>

                          {statuses.map((status) => (
                            <option
                              key={status.value}
                              value={status.value}
                            >
                              {status.value} - {status.label}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Attendance;
