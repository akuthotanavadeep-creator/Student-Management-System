import { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
import StudentDetails from "./StudentDetails";

const defaultStudents = [
  {
    id: "default-1",
    rollNo: "101",
    name: "Aarav Sharma",
    marks: 92,
    attendance: 98,
    dob: "2006-05-10",
    bloodGroup: "A+",
    createdAt: new Date("2024-01-10T09:00:00").toISOString(),
  },
  {
    id: "default-2",
    rollNo: "102",
    name: "Meera Patel",
    marks: 88,
    attendance: 95,
    dob: "2006-08-22",
    bloodGroup: "B+",
    createdAt: new Date("2024-01-11T09:00:00").toISOString(),
  },
  {
    id: "default-3",
    rollNo: "103",
    name: "Rohan Verma",
    marks: 74,
    attendance: 84,
    dob: "2005-11-02",
    bloodGroup: "O-",
    createdAt: new Date("2024-01-12T09:00:00").toISOString(),
  },
  {
    id: "default-4",
    rollNo: "104",
    name: "Sneha Rao",
    marks: 67,
    attendance: 78,
    dob: "2006-03-18",
    bloodGroup: "AB+",
    createdAt: new Date("2024-01-13T09:00:00").toISOString(),
  },
  {
    id: "default-5",
    rollNo: "105",
    name: "Devansh Iyer",
    marks: 81,
    attendance: 90,
    dob: "2005-12-05",
    bloodGroup: "O+",
    createdAt: new Date("2024-01-14T09:00:00").toISOString(),
  },
];

function App() {
  const navigate = useNavigate();
  const [students, setStudents] = useState(() => {
    if (typeof window === "undefined") {
      return defaultStudents;
    }

    const savedStudents = window.localStorage.getItem("student-management-students");
    return savedStudents ? JSON.parse(savedStudents) : defaultStudents;
  });
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  useEffect(() => {
    window.localStorage.setItem("student-management-students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!alert.message) {
      return undefined;
    }

    const timer = window.setTimeout(() => setAlert({ type: "", message: "" }), 2800);
    return () => window.clearTimeout(timer);
  }, [alert]);

  const showAlert = (type, message) => {
    setAlert({ type, message });
  };

  const addStudent = (student) => {
    const normalizedRoll = student.rollNo.trim().toLowerCase();
    const normalizedName = student.name.trim().toLowerCase();

    const isDuplicate = students.some(
      (item) =>
        item.rollNo.trim().toLowerCase() === normalizedRoll ||
        item.name.trim().toLowerCase() === normalizedName
    );

    if (isDuplicate) {
      showAlert("error", "Duplicate student detected. Use a unique roll number or name.");
      return false;
    }

    const newStudent = {
      ...student,
      id: window.crypto?.randomUUID?.() ?? `${Date.now()}`,
      marks: Number(student.marks),
      attendance: Number(student.attendance),
      dob: student.dob,
      bloodGroup: student.bloodGroup,
      createdAt: new Date().toISOString(),
    };

    setStudents([newStudent, ...students]);
    showAlert("success", `${student.name} was added successfully.`);
    return true;
  };

  const updateStudent = (id, student) => {
    const normalizedRoll = student.rollNo.trim().toLowerCase();
    const normalizedName = student.name.trim().toLowerCase();

    const isDuplicate = students.some(
      (item) =>
        item.id !== id &&
        (item.rollNo.trim().toLowerCase() === normalizedRoll ||
          item.name.trim().toLowerCase() === normalizedName)
    );

    if (isDuplicate) {
      showAlert("error", "Duplicate student detected. Use a unique roll number or name.");
      return false;
    }

    setStudents(
      students.map((item) =>
        item.id === id
          ? {
              ...item,
              ...student,
              marks: Number(student.marks),
              attendance: Number(student.attendance),
              dob: student.dob,
              bloodGroup: student.bloodGroup,
              updatedAt: new Date().toISOString(),
            }
          : item
      )
    );

    showAlert("success", "Student updated successfully.");
    return true;
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
    showAlert("success", "Student deleted.");
  };

  const clearAllStudents = () => {
    if (window.confirm("Clear all students from the dashboard?")) {
      setStudents([]);
      showAlert("success", "All students cleared.");
    }
  };

  const formattedDateTime = currentTime.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Student portal</p>
          <h1>Student Management System</h1>
          <p className="subtext">Dashboard, analytics, attendance, search, and export tools in one place.</p>
        </div>

        <div className="topbar-actions">
          <div className="datetime-pill">{formattedDateTime}</div>
          <nav className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/add">Add Student</Link>
          </nav>
        </div>
      </header>

      {alert.message ? <div className={`alert ${alert.type}`}>{alert.message}</div> : null}

      <Routes>
        <Route
          path="/"
          element={
            <StudentList
              students={students}
              deleteStudent={deleteStudent}
              clearAllStudents={clearAllStudents}
            />
          }
        />
        <Route
          path="/add"
          element={
            <StudentForm
              addStudent={addStudent}
              updateStudent={updateStudent}
              students={students}
              onCancel={() => navigate("/")}
            />
          }
        />
        <Route
          path="/edit/:id"
          element={
            <StudentForm
              addStudent={addStudent}
              updateStudent={updateStudent}
              students={students}
              onCancel={() => navigate("/")}
            />
          }
        />
        <Route path="/profile/:id" element={<StudentDetails students={students} />} />
      </Routes>
    </div>
  );
}

export default App;