import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Getemployee.css";

const Getemployee = () => {
  const [data, getDatas] = useState([]);
const navigate=useNavigate()
  const getData = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/getdata");
      if (response) {
        getDatas(response.data.data);
      }
    } catch (error) {
      alert("❌ Failed to get employee: " + (error.response?.data || error.message));
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="employee-container">
      <h1 className="employee-title">Employee Directory</h1>
       
      <div className="employee-grid">
        {data.map((emp, i) => (
          <Link to={`/details/${emp._id}`} className="employee-card" key={i}>
            <h2>{emp.name}</h2>
            <p><span>Age:</span> {emp.age}</p>
            <p><span>Email:</span> {emp.email}</p>
            <p><span>Phone:</span> {emp.phone}</p>
            <p><span>Department:</span> {emp.department}</p>
            <p><span>Salary:</span> ₹{emp.salary}</p>
            <p><span>Password:</span> {emp.pass}</p>
          </Link>
        ))}
        <button class="add-btn" onClick={()=>(navigate("/add"))}>➕ Add Employee</button>
      </div>
    </div>
  );
};

export default Getemployee;
