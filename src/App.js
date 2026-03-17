import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import EmployeeCard from "./components/EmployeeCard";
import Footer from "./components/Footer";

function App() {

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
      const formatted = data.slice(0,5).map(user => ({
        id: user.id,
        name: user.name,
        department: user.company.name,
        email: user.email
      }));

      setEmployees(formatted);
    });
}, []);

  // 🔍 filter employees
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />

      <div style={{padding:"20px"}}>

        {/* 🔍 Search Bar */}
        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding:"10px",
            width:"100%",
            marginBottom:"20px",
            borderRadius:"5px",
            border:"1px solid #ccc"
          }}
        />

        {/* Cards */}
        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(2, 1fr)",
          gap:"10px"
        }}>
          {filteredEmployees.map(emp => (
            <EmployeeCard
              key={emp.id}
              name={emp.name}
              department={emp.department}
              email={emp.email}
            />
          ))}
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default App;