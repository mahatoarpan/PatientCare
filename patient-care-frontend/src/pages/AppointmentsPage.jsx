import { useEffect, useState } from "react";
import { getAppointments, createAppointment, deleteAppointment, getAppointmentsByDoctorAndDate } from "../api/appointmentService";
import AppointmentList from "../components/AppointmentList";
import AddAppointmentModal from "../components/AddAppointmentModal";
import FilterAppointments from "../components/FilterAppointments";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppointment, setNewAppointment] = useState({});
  
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const data = await getAppointments();
      setAppointments(data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
    setLoading(false);
  };

  const handleAddAppointment = async () => {
    if (!newAppointment.patientId || !newAppointment.doctorId || !newAppointment.appointmentDate)
      return alert("All fields are required");

    try {
      await createAppointment(newAppointment);
      setShowAddModal(false);
      setNewAppointment({});
      fetchAppointments();
    } catch (err) {
      console.error("Error adding appointment:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await deleteAppointment(id);
        setAppointments(appointments.filter(a => a.id !== id));
      } catch (err) {
        console.error("Error deleting appointment:", err);
      }
    }
  };

  const handleFilter = async (doctorId, date) => {
    if (!doctorId && !date) {
      fetchAppointments();
      return;
    }
    try {
      const data = await getAppointmentsByDoctorAndDate(doctorId, date);
      setAppointments(data);
    } catch (err) {
      console.error("Error filtering appointments:", err);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Appointments</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Appointment
        </button>
      </div>

      <FilterAppointments onFilter={handleFilter} />

      {loading ? <p>Loading appointments...</p> :
        <AppointmentList appointments={appointments} onDelete={handleDelete} />
      }

      <AddAppointmentModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        appointment={newAppointment}
        setAppointment={setNewAppointment}
        onSave={handleAddAppointment}
      />
    </div>
  );
}
