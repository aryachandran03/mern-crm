import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    await API.post("/users/register", form);
    alert("Registered successfully");
    navigate("/");
  };

  return (
    <div className="p-10">
      <h1 className="text-xl">Register</h1>

      <input name="name" placeholder="Name" onChange={handleChange} className="border p-2 m-2" />
      <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 m-2" />
      <input name="password" placeholder="Password" onChange={handleChange} className="border p-2 m-2" />

      <button onClick={submit} className="bg-blue-500 text-white p-2">
        Register
      </button>
    </div>
  );
}