import { useEffect, useState } from "react";
import { getPatients } from "../api/patientService";
import { getDoctors } from "../api/doctorService";

export default function AddAppointmentModal({ show, onClose, appointment, setAppointment, onSave }) {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const p = await getPatients();
        const d = await getDoctors();
        setPatients(p);
        setDoctors(d);
      } catch (err) {
        console.error("Error fetching patients or doctors:", err);
      }
    }
    if (show) fetchData();
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Add New Appointment</h2>

        <select
          value={appointment.patientId || ""}
          onChange={(e) => setAppointment({ ...appointment, patientId: e.target.value })}
          className="w-full border p-2 rounded mb-2"
        >
          <option value="">Select Patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <select
          value={appointment.doctorId || ""}
          onChange={(e) => setAppointment({ ...appointment, doctorId: e.target.value })}
          className="w-full border p-2 rounded mb-2"
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={appointment.appointmentDate || ""}
          onChange={(e) => setAppointment({ ...appointment, appointmentDate: e.target.value })}
          className="w-full border p-2 rounded mb-4"
        />

        <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
          <button
            onClick={onSave}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
