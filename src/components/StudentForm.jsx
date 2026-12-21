
import { useState } from 'react';

function StudentForm({
  initialData,
  onSubmit,
  submitText,
  existingStudents,
  currentStudentId
}) {
  const [formData, setFormData] = useState(() => ({
  fullName: initialData?.fullName || '',
  rollNumber: initialData?.rollNumber || '',
  course: initialData?.course || ''
}));

const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const fullName = formData.fullName.trim();
    const rollNumber = formData.rollNumber.trim();
    const course = formData.course.trim();

    if (!fullName || !rollNumber || !course) {
      setError('Please fill in all fields.');
      return;
    }

    const duplicate = existingStudents.some(
      (student) =>
        student.rollNumber.toLowerCase() === rollNumber.toLowerCase() &&
        student.id !== currentStudentId
    );

    if (duplicate) {
      setError('This roll number already exists.');
      return;
    }

    onSubmit({ fullName, rollNumber, course });
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Enter full name"
          value={formData.fullName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber">Roll Number</label>
        <input
          id="rollNumber"
          name="rollNumber"
          type="text"
          placeholder="Enter roll number"
          value={formData.rollNumber}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="course">Course</label>
        <input
          id="course"
          name="course"
          type="text"
          placeholder="Enter course"
          value={formData.course}
          onChange={handleChange}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="submit-button">
        {submitText}
      </button>
    </form>
  );
}

export default StudentForm;
