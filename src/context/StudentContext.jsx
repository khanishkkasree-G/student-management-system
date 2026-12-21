/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const StudentContext = createContext();

const sampleStudents = [
  {
    id: 1,
    fullName: 'Arun Kumar',
    rollNumber: 'AIML001',
    course: 'Artificial Intelligence and Machine Learning'
  },
  {
    id: 2,
    fullName: 'Priya Sharma',
    rollNumber: 'AIML002',
    course: 'Artificial Intelligence and Machine Learning'
  },
  {
    id: 3,
    fullName: 'Rahul Raj',
    rollNumber: 'CSE003',
    course: 'Computer Science Engineering'
  }
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem('students');

      return savedStudents !== null
        ? JSON.parse(savedStudents)
        : sampleStudents;
    } catch {
      return sampleStudents;
    }
  });

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  function addStudent(student) {
    setStudents((previousStudents) => [
      ...previousStudents,
      {
        ...student,
        id: Date.now()
      }
    ]);
  }

  function updateStudent(id, updatedStudent) {
    setStudents((previousStudents) =>
      previousStudents.map((student) =>
        student.id === Number(id)
          ? { ...student, ...updatedStudent }
          : student
      )
    );
  }

  function deleteStudent(id) {
    setStudents((previousStudents) =>
      previousStudents.filter(
        (student) => student.id !== Number(id)
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        updateStudent,
        deleteStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}
