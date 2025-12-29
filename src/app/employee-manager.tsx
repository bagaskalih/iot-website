import { useState, useEffect } from "react";

export default function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", cardNumber: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch("/api/employee")
      .then((res) => res.json())
      .then(setEmployees);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await fetch("/api/employee", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: editingId }),
      });
    } else {
      await fetch("/api/employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setForm({ name: "", email: "", cardNumber: "" });
    setEditingId(null);
    const res = await fetch("/api/employee");
    setEmployees(await res.json());
  };

  const handleEdit = (emp) => {
    setForm({
      name: emp.name,
      email: emp.email,
      cardNumber: emp.rfidCard?.cardNumber || "",
    });
    setEditingId(emp.id);
  };

  const handleDelete = async (id) => {
    await fetch("/api/employee", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const res = await fetch("/api/employee");
    setEmployees(await res.json());
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Employee Manager</h2>
      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 w-full"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 w-full"
          required
        />
        <input
          name="cardNumber"
          value={form.cardNumber}
          onChange={handleChange}
          placeholder="RFID Card Number"
          className="border p-2 w-full"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update" : "Register"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({ name: "", email: "", cardNumber: "" });
            }}
            className="ml-2 px-4 py-2 border rounded"
          >
            Cancel
          </button>
        )}
      </form>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">RFID Card</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td className="border p-2">{emp.name}</td>
              <td className="border p-2">{emp.email}</td>
              <td className="border p-2">{emp.rfidCard?.cardNumber || "-"}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleEdit(emp)}
                  className="px-2 py-1 bg-yellow-400 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(emp.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
