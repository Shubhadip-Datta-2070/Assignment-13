
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Attend<span>Ease</span></h2>

      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/students">Students</NavLink>
        <NavLink to="/attendance">Attendance</NavLink>
        <NavLink to="/reports">Reports</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
