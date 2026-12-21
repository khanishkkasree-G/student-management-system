
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';

function Students() {
  const { students, deleteStudent } = useStudents();
  const [search, setSearch] = useState('');

  const filteredStudents = students.filter((student) =>
    student.fullName.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      deleteStudent(id);
    }
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Student Directory</h1>
          <p>View and manage all student records.</p>
        </div>

        <Link to="/students/new" className="add-button">
          + Add Student
        </Link>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or roll number..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="student-list">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div className="student-card" key={student.id}>
              <div className="student-info">
                <h3>{student.fullName}</h3>
                <p>Roll Number: {student.rollNumber}</p>
                <p>Course: {student.course}</p>
              </div>

              <div className="student-actions">
                <Link
                  to={`/students/${student.id}/edit`}
                  className="edit-button"
                >
                  Edit
                </Link>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="empty-message">
            {students.length === 0
              ? 'No students added yet.'
              : 'No matching students found.'}
          </p>
        )}
      </div>
    </div>
  );
}

export default Students;
