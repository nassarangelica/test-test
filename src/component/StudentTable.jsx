import React from "react";

function StudentTable  ({ students })  {
  return (
    <table border="1" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th>Student Number</th>
          <th>Name</th>
          <th>Course</th>
          <th>Year Level</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.course}</td>
            <td>{student.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StudentTable;