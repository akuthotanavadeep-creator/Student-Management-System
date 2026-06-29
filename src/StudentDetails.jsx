import { Link, useParams } from "react-router-dom";

function StudentDetails({ students }) {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);

  const getGrade = (marks) => {
    if (marks >= 90) return "A";
    if (marks >= 80) return "B";
    if (marks >= 70) return "C";
    if (marks >= 60) return "D";
    if (marks >= 40) return "E";
    return "F";
  };

  const getStatus = (marks, attendance) => {
    if (marks >= 40 && attendance >= 75) return "Pass";
    return "Fail";
  };

  if (!student) {
    return (
      <section className="card empty-state">
        <h2>Student not found</h2>
        <p>The student you are looking for does not exist.</p>
        <Link to="/" className="secondary-btn">
          Back to students
        </Link>
      </section>
    );
  }

  const sortedStudents = [...students].sort((a, b) => Number(b.marks) - Number(a.marks) || a.name.localeCompare(b.name));
  const rank = sortedStudents.findIndex((item) => item.id === student.id) + 1;
  const grade = getGrade(Number(student.marks));
  const status = getStatus(Number(student.marks), Number(student.attendance));
  const createdAt = student.createdAt ? new Date(student.createdAt).toLocaleString() : "Not recorded";

  return (
    <section className="profile-shell">
      <div className="profile-hero">
        <div className="profile-summary">
          <p className="eyebrow">Student profile</p>
          <h1>{student.name}</h1>
          <p className="subtext">A separate student page with attendance, rank, grade, performance, and action controls.</p>
          <div className="hero-actions">
            <Link to={`/edit/${student.id}`} className="primary-btn">
              Edit Student
            </Link>
            <Link to="/" className="secondary-btn">
              Back to Dashboard
            </Link>
          </div>
        </div>
        <div className="profile-badge">
          <div className="avatar">{student.name[0] ?? "S"}</div>
          <div>
            <span>Roll No</span>
            <strong>{student.rollNo}</strong>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="stats-card">
          <span>Status</span>
          <strong>{status}</strong>
        </div>
        <div className="stats-card">
          <span>Grade</span>
          <strong>{grade}</strong>
        </div>
        <div className="stats-card">
          <span>Rank</span>
          <strong>#{rank}</strong>
        </div>
        <div className="stats-card">
          <span>Attendance</span>
          <strong>{student.attendance}%</strong>
        </div>
        <div className="stats-card">
          <span>Date of Birth</span>
          <strong>{student.dob ?? "—"}</strong>
        </div>
        <div className="stats-card">
          <span>Blood Group</span>
          <strong>{student.bloodGroup ?? "—"}</strong>
        </div>
      </div>

      <div className="detail-panel">
        <div className="detail-grid profile-details">
          <div>
            <span>Name</span>
            <strong>{student.name}</strong>
          </div>
          <div>
            <span>Marks</span>
            <strong>{student.marks}%</strong>
          </div>
          <div>
            <span>Date of Birth</span>
            <strong>{student.dob ?? "—"}</strong>
          </div>
          <div>
            <span>Blood Group</span>
            <strong>{student.bloodGroup ?? "—"}</strong>
          </div>
          <div>
            <span>Created</span>
            <strong>{createdAt}</strong>
          </div>
        </div>

        <div className="progress-card profile-progress">
          <div className="progress-labels">
            <span>Overall marks</span>
            <span>{student.marks}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${Math.min(100, Number(student.marks))}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudentDetails;
