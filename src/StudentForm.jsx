import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function StudentForm({ addStudent, updateStudent, students, onCancel }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [attendance, setAttendance] = useState("");
  const [dob, setDob] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [error, setError] = useState("");

  const editingStudent = students.find((student) => student.id === id);

  useEffect(() => {
    if (editingStudent) {
      setRollNo(editingStudent.rollNo);
      setName(editingStudent.name);
      setMarks(editingStudent.marks);
      setAttendance(editingStudent.attendance);
      setDob(editingStudent.dob ?? "");
      setBloodGroup(editingStudent.bloodGroup ?? "");
    } else {
      setRollNo("");
      setName("");
      setMarks("");
      setAttendance("");
      setDob("");
      setBloodGroup("");
    }
    setError("");
  }, [editingStudent]);

  const handleNameChange = (value) => {
    const sanitizedValue = value.replace(/[^A-Za-z\s]/g, "");
    setName(sanitizedValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rollNo.trim() || !name.trim() || !marks || !attendance || !dob || !bloodGroup.trim()) {
      setError("All fields are required.");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name.trim())) {
      setError("Name must contain only letters and spaces.");
      return;
    }

    const bloodRegex = /^(A|B|AB|O)[+-]$/i;
    if (!bloodRegex.test(bloodGroup.trim())) {
      setError("Blood group must be A+, A-, B+, B-, AB+, AB-, O+, or O-.");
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
      dob,
      bloodGroup: bloodGroup.trim().toUpperCase(),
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

      <form onSubmit={handleSubmit} className="student-form" autoComplete="off">
        <input
          type="text"
          autoComplete="off"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          type="text"
          autoComplete="off"
          inputMode="text"
          pattern="[A-Za-z\s]+"
          placeholder="Student Name"
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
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

        <input
          type="date"
          placeholder="Date of Birth"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />

        <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
          <option value="">Select blood group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>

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