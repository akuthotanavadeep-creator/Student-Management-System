import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function StudentList({ students, deleteStudent, clearAllStudents }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("marks-desc");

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

  const rankedStudents = useMemo(() => {
    return [...students]
      .map((student) => ({
        ...student,
        grade: getGrade(Number(student.marks)),
        status: getStatus(Number(student.marks), Number(student.attendance)),
      }))
      .sort((a, b) => b.marks - a.marks || a.name.localeCompare(b.name))
      .map((student, index) => ({ ...student, rank: index + 1 }));
  }, [students]);

  const visibleStudents = useMemo(() => {
    const searchText = query.trim().toLowerCase();

    const filtered = rankedStudents.filter((student) => {
      const matchesQuery =
        !searchText ||
        student.name.toLowerCase().includes(searchText) ||
        student.rollNo.toLowerCase().includes(searchText);
      const matchesStatus = statusFilter === "all" || student.status.toLowerCase() === statusFilter;
      return matchesQuery && matchesStatus;
    });

    const sorted = [...filtered];

    if (sortBy === "marks-desc") {
      sorted.sort((a, b) => b.marks - a.marks || a.name.localeCompare(b.name));
    } else if (sortBy === "marks-asc") {
      sorted.sort((a, b) => a.marks - b.marks || a.name.localeCompare(b.name));
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "attendance") {
      sorted.sort((a, b) => b.attendance - a.attendance || b.marks - a.marks);
    }

    return sorted;
  }, [query, rankedStudents, sortBy, statusFilter]);

  const totalStudents = students.length;
  const averageMarks = totalStudents
    ? Math.round(
        students.reduce((sum, student) => sum + Number(student.marks), 0) / totalStudents
      )
    : 0;
  const highestMarks = totalStudents ? Math.max(...students.map((student) => Number(student.marks))) : 0;
  const lowestMarks = totalStudents ? Math.min(...students.map((student) => Number(student.marks))) : 0;
  const topper = rankedStudents[0];

  const handleExport = () => {
    const rows = visibleStudents.length ? visibleStudents : rankedStudents;
    const csvRows = [
      ["Roll No", "Name", "DOB", "Blood Group", "Marks", "Attendance", "Status", "Grade", "Rank"],
      ...rows.map((student) => [
        student.rollNo,
        student.name,
        student.dob ?? "",
        student.bloodGroup ?? "",
        student.marks,
        student.attendance,
        student.status,
        student.grade,
        student.rank,
      ]),
    ];

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  if (students.length === 0) {
    return (
      <section className="card empty-state">
        <h2>No Students Added</h2>
        <p>Add your first student to start tracking attendance, grades, and analytics.</p>
        <Link to="/add" className="primary-btn">
          Add Student
        </Link>
      </section>
    );
  }

  return (
    <section className="card list-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Student Dashboard</h2>
        </div>
        <div className="actions-group">
          <button type="button" className="secondary-btn" onClick={handleExport}>
            Export CSV
          </button>
          <button type="button" className="secondary-btn" onClick={handlePrint}>
            Print
          </button>
          <button type="button" className="danger-btn" onClick={clearAllStudents}>
            Clear All
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <span>Total Students</span>
          <strong>{totalStudents}</strong>
        </div>
        <div className="stat-card">
          <span>Average Marks</span>
          <strong>{averageMarks}%</strong>
        </div>
        <div className="stat-card">
          <span>Highest Marks</span>
          <strong>{highestMarks}%</strong>
        </div>
        <div className="stat-card">
          <span>Lowest Marks</span>
          <strong>{lowestMarks}%</strong>
        </div>
        <div className="stat-card">
          <span>Topper</span>
          <strong>{topper ? topper.name : "—"}</strong>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by name or roll number"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="pass">Pass</option>
          <option value="fail">Fail</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="marks-desc">Sort: High to Low</option>
          <option value="marks-asc">Sort: Low to High</option>
          <option value="name">Sort: Name</option>
          <option value="attendance">Sort: Attendance</option>
        </select>

        <Link to="/add" className="primary-btn">
          Add Student
        </Link>
      </div>

      {visibleStudents.length === 0 ? (
        <p className="empty-text">No students match your current search and filters.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Roll No</th>
              <th>Name</th>
              <th>DOB</th>
              <th>Blood Group</th>
              <th>Marks</th>
              <th>Attendance</th>
              <th>Status</th>
              <th>Grade</th>
              <th>Progress</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {visibleStudents.map((student) => (
              <tr key={student.id}>
                <td>#{student.rank}</td>
                <td>{student.rollNo}</td>
                <td>
                  <Link to={`/profile/${student.id}`} className="student-link">
                    {student.name}
                  </Link>
                </td>
                <td>{student.dob ?? "—"}</td>
                <td>{student.bloodGroup ?? "—"}</td>
                <td>{student.marks}%</td>
                <td>{student.attendance}%</td>
                <td>
                  <span className={`status-pill ${student.status.toLowerCase()}`}>{student.status}</span>
                </td>
                <td>{student.grade}</td>
                <td>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${Math.min(100, Number(student.marks))}%` }} />
                  </div>
                </td>
                <td>
                  <div className="actions">
                    <Link to={`/profile/${student.id}`} className="secondary-btn small-btn">
                      View
                    </Link>
                    <Link to={`/edit/${student.id}`} className="secondary-btn small-btn">
                      Edit
                    </Link>
                    <button className="danger-btn small-btn" onClick={() => deleteStudent(student.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default StudentList;