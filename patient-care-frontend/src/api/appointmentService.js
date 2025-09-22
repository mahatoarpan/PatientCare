import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const APPOINTMENTS = `${API_BASE}/appointments`;

export const getAppointments = () => axios.get(APPOINTMENTS).then(res => res.data);
export const getAppointmentById = (id) => axios.get(`${APPOINTMENTS}/${id}`).then(res => res.data);
export const getAppointmentsByDoctorAndDate = (doctorId, date) =>
    axios.get(`${APPOINTMENTS}/doctor/${doctorId}/date`, { params: { date } }).then(res => res.data);
export const createAppointment = (appointment) => axios.post(APPOINTMENTS, appointment).then(res => res.data);
export const deleteAppointment = (id) => axios.delete(`${APPOINTMENTS}/${id}`);
