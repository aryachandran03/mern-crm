import { useEffect, useState } from "react";
import API from "../api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const headers = {
    headers: { Authorization: token },
  };

  // Load customers
  const load = async () => {
    const res = await API.get("/customers", headers);
    setCustomers(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  // Duplicate check
  const isDuplicate = () => {
    return customers.some(
      (c) =>
        c.email === form.email &&
        c._id !== editId // allow same record while editing
    );
  };

  // Add or Update
  const submit = async () => {
    if (!form.name || !form.email || !form.phone) {
      setError("All fields are required");
      return;
    }

    if (isDuplicate()) {
      setError("Customer with this email already exists");
      return;
    }

    try {
      if (editId) {
        await API.put(`/customers/${editId}`, form, headers);
        setEditId(null);
      } else {
        await API.post("/customers", form, headers);
      }

      setForm({ name: "", email: "", phone: "" });
      setError("");
      load();
    } catch (err) {
      setError("Something went wrong");
    }
  };

  // Edit
  const editCustomer = (c) => {
    setForm({ name: c.name, email: c.email, phone: c.phone });
    setEditId(c._id);
  };

  // Delete
  const remove = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    await API.delete(`/customers/${id}`, headers);
    load();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-6">

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          CRM Dashboard
        </h1>

        {/* FORM */}
        <div className="grid gap-3">
          <input
            className="border p-3 rounded-lg"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="border p-3 rounded-lg"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="border p-3 rounded-lg"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            onClick={submit}
            className={`p-3 rounded-lg text-white font-semibold ${
              editId ? "bg-yellow-500" : "bg-blue-500"
            }`}
          >
            {editId ? "Update Customer" : "Add Customer"}
          </button>
        </div>

        {/* LIST */}
        <div className="mt-8 space-y-4">
          {customers.map((c) => (
            <div
              key={c._id}
              className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow"
            >
              <div>
                <p className="font-semibold text-lg">{c.name}</p>
                <p className="text-sm text-gray-600">{c.email}</p>
                <p className="text-sm text-gray-600">{c.phone}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => editCustomer(c)}
                  className="bg-yellow-400 px-3 py-1 rounded text-white"
                >
                  Edit
                </button>

                <button
                  onClick={() => remove(c._id)}
                  className="bg-red-500 px-3 py-1 rounded text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}