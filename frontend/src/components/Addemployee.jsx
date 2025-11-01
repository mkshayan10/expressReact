import React, { useState } from "react";
import axios from "axios";
import "./AddEmployee.css";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [pass, setPass] = useState("");
const navigate = useNavigate();
  const addData = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/adddata", {
        name,
        age: parseInt(age),
        email,
        phone,
        department,
        salary: parseFloat(salary),
        pass,                                                                                        
      });

      if (response.status === 201) {
        alert("✅ Employee added successfully!");
        setName("");
        setAge("");
        setEmail("");
        setPhone("");
        setDepartment("");
        setSalary("");
        setPass("");
      }
    } catch (error) {
      alert("❌ Failed to add employee: " + (error.response?.data || error.message));
    }
  };

  return (
    <div className="add-container">
      <div className="add-card">
        <h2>Add New Employee</h2>
        <form onSubmit={addData}>
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
          <input type="number" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} required />
          <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} required />
          <button type="submit"   onClick={()=>(navigate("/"))}>➕ Add Employee</button>
          
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
