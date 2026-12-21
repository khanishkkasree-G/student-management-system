
import { Link, useNavigate } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import StudentForm from '../components/StudentForm';

function AddStudent() {
  const { students, addStudent } = useStudents();
  const navigate = useNavigate();

  function handleAddStudent(studentData) {
    addStudent(studentData);
    navigate('/students');
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Add New Student</h1>
          <p>Enter the student's details below.</p>
        </div>

        <Link to="/students" className="back-link">
          Back to Students
        </Link>
      </div>

      <StudentForm
        initialData={null}
        onSubmit={handleAddStudent}
        submitText="Add Student"
        existingStudents={students}
      />
    </div>
  );
}

export default AddStudent;
