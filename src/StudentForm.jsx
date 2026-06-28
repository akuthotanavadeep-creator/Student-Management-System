import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function StudentForm({ addStudent, updateStudent, students, onCancel }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [attendance, setAttendance] = useState("");
  const [error, setError] = useState("");

  const editingStudent = students.find((student) => student.id === id);

  useEffect(() => {
    if (editingStudent) {
      setRollNo(editingStudent.rollNo);
      setName(editingStudent.name);
      setMarks(editingStudent.marks);
      setAttendance(editingStudent.attendance);
    } else {
      setRollNo("");
      setName("");
      setMarks("");
      setAttendance("");
    }
    setError("");
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rollNo.trim() || !name.trim() || !marks || !attendance) {
      setError("All fields are required.");
      return;
    }

    const numericMarks = Number(marks);
    const numericAttendance = Number(attendance);

    if (numericMarks < 0 || numericMarks > 100) {
      setError("Marks must be between 0 and 100.");
      return;
    }

    if (numericAttendance < 0 || numericAttendance > 100) {
      setError("Attendance must be between 0 and 100.");
      return;
    }

    const payload = {
      rollNo: rollNo.trim(),
      name: name.trim(),
      marks: numericMarks,
      attendance: numericAttendance,
    };

    const success = editingStudent
      ? updateStudent(editingStudent.id, payload)
      : addStudent(payload);

    if (success) {
      navigate("/");
    }
  };

  return (
    <section className="card form-card">
      <p className="eyebrow">{editingStudent ? "Update student" : "Create student"}</p>
      <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Marks (0-100)"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />

        <input
          type="number"
          placeholder="Attendance (%)"
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit">{editingStudent ? "Save Changes" : "Add Student"}</button>
          <button type="button" className="secondary-btn" onClick={onCancel ?? (() => navigate("/"))}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;