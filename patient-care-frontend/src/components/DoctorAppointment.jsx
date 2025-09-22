import { useEffect, useState } from "react";
import { getAppointmentsByDoctorAndDate } from "../api/appointmentService";

function DoctorAppointments({ doctorId }) {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        getAppointmentsByDoctorAndDate(doctorId, date).then(setAppointments);
    }, [doctorId, date]);

    return (
        <div>
            <input 
                type="date" 
                value={date} 
                onChange={e => setDate(e.target.value)} 
                className="border p-2 rounded mb-4"
            />
            <ul className="space-y-2">
                {appointments.map(a => (
                    <li key={a.id} className="p-2 border rounded">
                        Patient: {a.patient.name}, Time: {new Date(a.appointmentDate).toLocaleTimeString()}
                    </li>
                ))}
            </ul>
        </div>
    );
}