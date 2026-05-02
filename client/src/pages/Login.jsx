import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    const res = await API.post("/users/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/users/customers"); 
  };

  return (
    <div className="p-10">
      <h1 className="text-xl">Login</h1>

      <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 m-2" />
      <input name="password" placeholder="Password" onChange={handleChange} className="border p-2 m-2" />

      <button onClick={submit} className="bg-green-500 text-white p-2">
        Login
      </button>
    </div>
  );
}