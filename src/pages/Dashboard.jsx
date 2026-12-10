
import { useSelector } from "react-redux";

function Dashboard() {
  const students = useSelector(
    (state) => state.students.students
  );

  const attendance = useSelector(
    (state) => state.attendance.records
  );

  const present = attendance.filter(
    (record) => record.status === "P"
  ).length;

  const absent = attendance.filter(
    (record) => record.status === "A"
  ).length;

  const placed = attendance.filter(
    (record) => record.status === "PL"
  ).length;

  const engagement = attendance.filter(
    (record) => record.status === "E"
  ).length;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of students and attendance.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Students</p>
          <h2>{students.length}</h2>
        </div>

        <div className="stat-card">
          <p>Present Records</p>
          <h2>{present}</h2>
        </div>

        <div className="stat-card">
          <p>Absent Records</p>
          <h2>{absent}</h2>
        </div>

        <div className="stat-card">
          <p>Internship Placed</p>
          <h2>{placed}</h2>
        </div>

        <div className="stat-card">
          <p>Official Engagement</p>
          <h2>{engagement}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
