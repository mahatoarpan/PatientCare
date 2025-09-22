import { useEffect, useState } from "react";
import { getPatients, createPatient, deletePatient, getPatientMedicalHistory } from "../api/patientService";
import PatientList from "../components/PatientList";
import AddPatientModal from "../components/AddPatientModal";
import MedicalHistoryModal from "../components/MedicalHistoryModal";

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: "", age: "", gender: "MALE" });
  const [historyModal, setHistoryModal] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState([]);

  useEffect(() => {
    async function fetchPatients() {
      setLoading(true);
      try {
        const data = await getPatients();
        setPatients(data);
      } catch (err) {
        console.error("Error fetching patients:", err);
      }
      setLoading(false);
    }
    fetchPatients();
  }, []);

  const handleAddPatient = async () => {
    if (!newPatient.name || !newPatient.age) return alert("Name and age are required");
    try {
      await createPatient(newPatient);
      setShowAddModal(false);
      setNewPatient({ name: "", age: "", gender: "MALE" });
      const updated = await getPatients();
      setPatients(updated);
    } catch (err) {
      console.error("Error adding patient:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      try {
        await deletePatient(id);
        setPatients(patients.filter(p => p.id !== id));
      } catch (err) {
        console.error("Error deleting patient:", err);
      }
    }
  };

  const handleViewHistory = async (id) => {
    try {
      const history = await getPatientMedicalHistory(id);
      setSelectedHistory(history);
      setHistoryModal(true);
    } catch (err) {
      console.error("Error fetching medical history:", err);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Patients</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Patient
        </button>
      </div>

      {loading ? <p>Loading patients...</p> :
        <PatientList
          patients={patients}
          onViewHistory={handleViewHistory}
          onDelete={handleDelete}
        />
      }

      <AddPatientModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        patient={newPatient}
        setPatient={setNewPatient}
        onSave={handleAddPatient}
      />

      <MedicalHistoryModal
        show={historyModal}
        onClose={() => setHistoryModal(false)}
        history={selectedHistory}
      />
    </div>
  );
}
