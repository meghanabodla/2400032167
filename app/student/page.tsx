import Image from "next/image";

export default function StudentPage() {
  const student = {
    name: "Jayasree",
    roll: "21A91A05A5",
    department: "CSE",
    photo: "/icon.jpg" // this references the file in /public
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Student Information</h1>
      <Image
        src={student.photo}
        alt="Student Photo"
        width={200}
        height={200}
        style={{ borderRadius: "10px", margin: "20px 0" }}
      />
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Roll Number:</strong> {student.roll}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </div>
  );
}