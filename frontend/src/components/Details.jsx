import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Details.css";

const Details = () => {
  const { id } = useParams();
  const [data, getData] = useState({});
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [pass, setPass] = useState("");

  async function fetchdata() {
    const res = await axios.get(`http://localhost:3000/api/getsingleuser/${id}`);
    getData(res.data.data);
    const d = res.data.data;
    setName(d.name);
    setEmail(d.email);
    setSalary(d.salary);
    setAge(d.age);
    setPhone(d.phone);
    setPass(d.pass);
    setDepartment(d.department);
  }

  useEffect(() => {
    fetchdata();
  }, []);

  async function savedata() {
    const res = await axios.put("http://localhost:3000/api/updatedata", {
      id,
      name,
      email,
      salary,
      age,
      phone,
      department,
      pass,
    });

    if (res.status === 200) {
      console.log("success");
      fetchdata();
      navigate("/");
    } else {
      console.log("can't update");
    }
  }

  async function deletedata() {
    const res = await axios.delete(`http://localhost:3000/api/deletedata/${id}`);
    if (res.status === 200) {
      console.log("success");
      navigate("/");
    } else {
      console.log("can't delete");
    }
  }

  return (
    <div className="details-container">
      <div className="details-card">
        <h2>Edit User Details</h2>

        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="text" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
        <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input type="text" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
        <input type="text" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />

        <div className="btn-group">
          <button className="save-btn" onClick={savedata}>💾 Save</button>
          <button className="delete-btn" onClick={deletedata}>🗑️ Delete</button>
        </div>
      </div>
    </div>
  );
};

export default Details;
