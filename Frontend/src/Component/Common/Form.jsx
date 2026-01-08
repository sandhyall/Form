import React, { useState, useEffect } from "react";
import axios from "axios";
import Enquerylist from "./Enquerylist";

const Form = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [enquiries, setEnquiries] = useState([]);
  const [editingId, setEditingId] = useState(null); // track editing

  // Fetch initial enquiries from backend
  // useEffect(() => {
  //   const fetchEnquiries = async () => {
  //     try {
  //       const res = await axios.get(
  //         "http://localhost:5000/api/web/enquiry/enquiry-list"
  //       );
  //       setEnquiries(res.data.data || []);
  //     } catch (err) {
  //       console.error("Failed to fetch enquiries:", err);
  //     }
  //   };
  //   fetchEnquiries();
  // }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // UPDATE existing enquiry
        const res = await axios.put(
          `${import.meta.env.VITE_API_URL}/enquiry-update/${editingId}`,
          form,
          { headers: { "Content-Type": "application/json" } }
        );

        // Update the list with the updated item
        setEnquiries((prev) =>
          prev.map((item) => (item._id === editingId ? res.data.data : item))
        );
        setForm({ name: "", email: "", phone: "" });

        setEditingId(null);
      } else {
        // CREATE new enquiry
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/enquiry-insert`,
          form,
          { headers: { "Content-Type": "application/json" } }
        );

        // Add backend response (with _id) to the list
        setEnquiries((prev) => [...prev, res.data.data]);
      }

      // Reset form after submission
      setForm({ name: "", email: "", phone: "" });
    } catch (err) {
      alert(err.response?.data?.msg || "Something went wrong");
    }
  };

  const handleDelete = async (index) => {
    const item = enquiries[index];
    if (!item?._id) return;

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/enquiry-delete/${item._id}`
      );
      // Remove from list
      setEnquiries((prev) => prev.filter((_, i) => i !== index));
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleEdit = (index) => {
    const selected = enquiries[index];
    if (!selected) return;

    setForm({
      name: selected.name,
      email: selected.email,
      phone: selected.phone,
    });
    setEditingId(selected._id); // Track which item is being edited
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-start p-10 space-x-10">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-semibold mb-6 text-left">
          {editingId ? "Edit Enquiry" : "Enquiry Form"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            {editingId ? "Update" : "Submit"}
          </button>
        </form>
      </div>

      <Enquerylist
        enquiries={enquiries}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </div>
  );
};

export default Form;
