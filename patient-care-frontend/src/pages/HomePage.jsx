import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPatients } from "../api/patientService";
import { getDoctors } from "../api/doctorService";
import { getAppointments } from "../api/appointmentService";

export default function Homepage() {
    const [patientsCount, setPatientsCount] = useState(0);
    const [doctorsCount, setDoctorsCount] = useState(0);
    const [appointmentsCount, setAppointmentsCount] = useState(0);

    useEffect(() => {
        fetchCounts();
    }, []);

    const fetchCounts = async () => {
        try {
            const patients = await getPatients();
            const doctors = await getDoctors();
            const appointments = await getAppointments();

            setPatientsCount(patients.length);
            setDoctorsCount(doctors.length);
            setAppointmentsCount(appointments.length);
        } catch (error) {
            console.error("Error fetching counts:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-50 flex flex-col items-center justify-center p-6">
            <h1 className="text-4xl font-bold mb-4 text-blue-800">Welcome to Patient Care</h1>
            <p className="text-lg text-gray-700 mb-8 text-center max-w-xl">
                Manage patients, doctors, and appointments efficiently in one platform.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 w-full max-w-4xl">
                <Link to="/patients" className="bg-white shadow rounded p-6 flex flex-col items-center hover:shadow-lg transition">
                    <div className="text-4xl font-bold text-blue-600">{patientsCount}</div>
                    <div className="mt-2 text-gray-600">Patients</div>
                </Link>

                <Link to="/doctors" className="bg-white shadow rounded p-6 flex flex-col items-center hover:shadow-lg transition">
                    <div className="text-4xl font-bold text-green-600">{doctorsCount}</div>
                    <div className="mt-2 text-gray-600">Doctors</div>
                </Link>

                <Link to="/appointments" className="bg-white shadow rounded p-6 flex flex-col items-center hover:shadow-lg transition">
                    <div className="text-4xl font-bold text-red-600">{appointmentsCount}</div>
                    <div className="mt-2 text-gray-600">Appointments</div>
                </Link>
            </div>

            <Link
                to="/dashboard"
                className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
            >
                Go to Dashboard
            </Link>
        </div>
    );
}
