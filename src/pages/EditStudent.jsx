
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import StudentForm from '../components/StudentForm';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { students, updateStudent } = useStudents();

  const student = students.find(
    (item) => item.id === Number(id)
  );

  function handleUpdateStudent(updatedData) {
    updateStudent(id, updatedData);
    navigate('/students');
  }

  if (!student) {
    return (
      <div className="page-container">
        <h1>Student Not Found</h1>
        <Link to="/students">Return to Student Directory</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Edit Student</h1>
          <p>Update the student's information.</p>
        </div>

        <Link to="/students" className="back-link">
          Back to Students
        </Link>
      </div>

      <StudentForm
        initialData={student}
        onSubmit={handleUpdateStudent}
        submitText="Save Changes"
        existingStudents={students}
        currentStudentId={student.id}
      />
    </div>
  );
}

export default EditStudent;
