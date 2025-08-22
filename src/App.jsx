import React from "react";
import StudentTable from "./component/StudentTable";

function App() {
  const students = [
    { id: 1, 
      name: "Juan Dela Cruz", 
      course: "BSIT", 
      year: "3rd Year" 
    },
    { id: 2, 
      name: "Maria Santos", 
      course: "BSCS", 
      year: "2nd Year" 
    }
  ];

  return (
    <div>
      <h1>Student List</h1>
      <StudentTable students={students} />
    </div>
  );
}

export default App;