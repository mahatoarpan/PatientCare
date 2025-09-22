import { useEffect, useState } from "react";
import { getDoctors, createDoctor, deleteDoctor, getDoctorsBySpecialization } from "../api/doctorService";
import DoctorList from "../components/DoctorList";
import AddDoctorModal from "../components/AddDoctorModal";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDoctor, setNewDoctor] = useState({ name: "", specialization: "" });
  const [filterSpecialization, setFilterSpecialization] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      setLoading(true);
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
      setLoading(false);
    }
    fetchDoctors();
  }, []);

  const handleAddDoctor = async () => {
    if (!newDoctor.name || !newDoctor.specialization) return alert("Name and specialization are required");
    try {
      await createDoctor(newDoctor);
      setShowAddModal(false);
      setNewDoctor({ name: "", specialization: "" });
      const updated = await getDoctors();
      setDoctors(updated);
    } catch (err) {
      console.error("Error adding doctor:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await deleteDoctor(id);
        setDoctors(doctors.filter(d => d.id !== id));
      } catch (err) {
        console.error("Error deleting doctor:", err);
      }
    }
  };

  const handleFilter = async () => {
    if (!filterSpecialization) return;
    try {
      const data = await getDoctorsBySpecialization(filterSpecialization);
      setDoctors(data);
    } catch (err) {
      console.error("Error filtering doctors:", err);
    }
  };

  const handleResetFilter = async () => {
    setFilterSpecialization("");
    try {
      const data = await getAllDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Error resetting filter:", err);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Doctors</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Doctor
        </button>
      </div>

      {/* Filter */}
      <div className="mb-4 flex space-x-2">
        <input
          type="text"
          placeholder="Filter by specialization"
          value={filterSpecialization}
          onChange={(e) => setFilterSpecialization(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={handleFilter}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Filter
        </button>
        <button
          onClick={handleResetFilter}
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Reset
        </button>
      </div>

      {loading ? (
        <p>Loading doctors...</p>
      ) : (
        <DoctorList doctors={doctors} onDelete={handleDelete} />
      )}

      <AddDoctorModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        doctor={newDoctor}
        setDoctor={setNewDoctor}
        onSave={handleAddDoctor}
      />
    </div>
  );
}
