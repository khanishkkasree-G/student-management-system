
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Student Manager
      </Link>

      <div className="navbar-links">
        <Link to="/">Dashboard</Link>
        <Link to="/students">Students</Link>
        <Link to="/students/new">Add Student</Link>
      </div>
    </nav>
  );
}

export default Navbar;
