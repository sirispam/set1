import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import "./App.css";

// 1. Functional Component
function StudentList({ students }) {
  return (
    <div>
      <h2>Student List</h2>

      {students.map((student, index) => (
        <p key={index}>{student}</p>
      ))}
    </div>
  );
}

// 2. Class Component
class StudentCounter extends React.Component {
  render() {
    return (
      <h3>Total Students: {this.props.count}</h3>
    );
  }
}

// 3. Stateless Component
function Footer() {
  return (
    <footer>
      <p>Student Management System</p>
    </footer>
  );
}

// Dashboard Component
function Dashboard() {
  return <h2>Welcome to Student Dashboard!</h2>;
}

// Main Component
function App() {

  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  // Add Student Event
  const addStudent = () => {
    if (name.trim() !== "") {
      setStudents([...students, name]);
      setName("");
    }
  };

  return (
    <BrowserRouter>

      <div className="container">

        <h1>Student Management System</h1>

        {/* Navigation */}
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/add">Add Student</Link>
          <Link to="/students">Students</Link>
        </nav>

        <Routes>

          {/* Dashboard */}
          <Route
            path="/"
            element={<Dashboard />}
          />

          {/* Add Student */}
          <Route
            path="/add"
            element={
              <div>
                <h2>Add Student</h2>

                <input
                  type="text"
                  placeholder="Enter student name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <button onClick={addStudent}>
                  Add Student
                </button>

                <p style={{ color: "green" }}>
                  {`Welcome ${name || "Student"}`}
                </p>
              </div>
            }
          />

          {/* Student List */}
          <Route
            path="/students"
            element={
              <div>
                <StudentCounter count={students.length} />

                <StudentList students={students} />
              </div>
            }
          />

        </Routes>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;