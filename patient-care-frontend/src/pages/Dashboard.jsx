import { useEffect, useState } from "react";
import { getPatients } from "../api/patientService";
import { getDoctors } from "../api/doctorService";
import { getAppointments } from "../api/appointmentService";

export default function Dashboard() {
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const patientsData = await getPatients();
            const doctorsData = await getDoctors();
            const appointmentsData = await getAppointments();

            setPatients(patientsData);
            setDoctors(doctorsData);
            setAppointments(appointmentsData);
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        }
    };

    // Appointments for today
    const today = new Date().toISOString().split("T")[0];
    const todaysAppointments = appointments.filter(
        (a) => a.appointmentDate && a.appointmentDate.startsWith(today)
    );

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white shadow rounded p-6 flex flex-col items-center">
                    <div className="text-4xl font-bold text-blue-600">{patients.length}</div>
                    <div className="mt-2 text-gray-600">Total Patients</div>
                </div>

                <div className="bg-white shadow rounded p-6 flex flex-col items-center">
                    <div className="text-4xl font-bold text-green-600">{doctors.length}</div>
                    <div className="mt-2 text-gray-600">Total Doctors</div>
                </div>

                <div className="bg-white shadow rounded p-6 flex flex-col items-center">
                    <div className="text-4xl font-bold text-red-600">{todaysAppointments.length}</div>
                    <div className="mt-2 text-gray-600">Appointments Today</div>
                </div>
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">Upcoming Appointments</h2>
                <div className="bg-white shadow rounded p-4">
                    {todaysAppointments.length === 0 ? (
                        <p className="text-gray-500">No appointments for today.</p>
                    ) : (
                        <ul className="divide-y divide-gray-200">
                            {todaysAppointments.map((a) => (
                                <li key={a.id} className="py-2 flex justify-between">
                                    <span>{a.patient?.name || "Unknown Patient"}</span>
                                    <span>{new Date(a.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}
