# Student Management System

A responsive Student Management System built using React, JavaScript, HTML, and CSS.

## Live Demo
https://student-management-system-blond-six-63.vercel.app

## Features
- Dashboard displaying the total number of students.
- Student directory displaying registered students.
- Add new student records.
- Edit existing student details.
- Delete student records.
- Search students by name or roll number.
- Form validation for empty fields and duplicate roll numbers.
- Data persistence using browser localStorage.
- Responsive layout for desktop and mobile screens.

## Technologies Used
- React
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Browser localStorage
- Vite
- Vercel

## Installation and Setup

1. Clone the repository:

   `git clone https://github.com/khanishkkasree-G/student-management-system.git`

2. Navigate to the project directory:

   `cd student-management-system`

3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the local URL displayed in the terminal.

## Production Build

`npm run build`

## Lint Check

`npm run lint`

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Dashboard |
| `/students` | Student Directory |
| `/students/new` | Add Student |
| `/students/:id/edit` | Edit Student |

## Data Storage

Student records are stored in the browser's localStorage. This project uses frontend-only storage and does not require a backend or database.

## Author

Developed as part of an internship assignment.