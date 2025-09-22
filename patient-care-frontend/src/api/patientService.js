import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const PATIENTS = `${API_BASE}/patients`;

export const getPatients = () => axios.get(PATIENTS).then(res => res.data);
export const getPatientById = (id) => axios.get(`${PATIENTS}/${id}`).then(res => res.data);
export const getPatientMedicalHistory = (id) => axios.get(`${PATIENTS}/${id}/medical-history`).then(res => res.data);
export const getPatientAppointments = (id) => axios.get(`${PATIENTS}/${id}/appointments`).then(res => res.data);
export const createPatient = (patient) => axios.post(PATIENTS, patient).then(res => res.data);
export const deletePatient = (id) => axios.delete(`${PATIENTS}/${id}`);
