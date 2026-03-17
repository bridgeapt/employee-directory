import React from "react";

function EmployeeCard({ name, department, email }) {
  return (
    <div style={{
      background:"white",
      padding:"15px",
      borderRadius:"10px",
      boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
      transition:"0.3s"
    }}>
      <h3 style={{marginBottom:"10px"}}>{name}</h3>
      <p><b>Department:</b> {department}</p>
      <p><b>Email:</b> {email}</p>
    </div>
  );
}

export default EmployeeCard;