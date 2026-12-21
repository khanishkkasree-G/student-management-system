
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Menu</h2>

      <NavLink to="/" end>
        Dashboard
      </NavLink>

      <NavLink to="/students">
        Student Directory
      </NavLink>

      <NavLink to="/students/new">
        Add Student
      </NavLink>
    </aside>
  );
}

export default Sidebar;
