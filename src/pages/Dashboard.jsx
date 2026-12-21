
import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import StatCard from '../components/StatCard';

function Dashboard() {
  const { students } = useStudents();

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to the Student Management System.</p>
        </div>

        <Link to="/students/new" className="add-button">
          + Add Student
        </Link>
      </div>

      <StatCard
        title="Total Students"
        value={students.length}
        description="Students currently registered"
      />

      <div className="dashboard-actions">
        <Link to="/students" className="dashboard-link">
          View Student Directory
        </Link>

        <Link to="/students/new" className="dashboard-link">
          Register New Student
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
