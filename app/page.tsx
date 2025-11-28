import React from "react";

const StudentPage: React.FC = () => {
  const student = {
    name: "Meghana",
    roll: "21A91A05A5",
    department: "CSE",
    photo: "/student.jpg"
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Student Information</h1>

      <img
        src={student.photo}
        alt="Student Photo"
        width={200}
        style={{ borderRadius: "10px", margin: "20px 0" }}
      />

      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Roll Number:</strong> {student.roll}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </div>
  );
};

export default StudentPage;