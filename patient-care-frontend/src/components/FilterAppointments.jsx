import React, { useEffect, useState } from "react";
import { getDoctors } from "../api/doctorService";

export default function FilterAppointments({ onFilter }) {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    }
    fetchDoctors();
  }, []);

  const handleFilter = () => {
    onFilter(doctorId, date);
  };

  const handleReset = () => {
    setDoctorId("");
    setDate("");
    onFilter(null, null);
  };

  return (
    <div className="mb-4 flex space-x-2">
      <select
        value={doctorId}
        onChange={(e) => setDoctorId(e.target.value)}
        className="border p-2 rounded flex-1"
      >
        <option value="">Select Doctor</option>
        {doctors.map((d) => (
          <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded"
      />

      <button onClick={handleFilter} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Filter
      </button>
      <button onClick={handleReset} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
        Reset
      </button>
    </div>
  );
}
