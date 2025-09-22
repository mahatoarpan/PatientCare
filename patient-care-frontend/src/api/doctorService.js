import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const DOCTORS = `${API_BASE}/doctors`;

export const getDoctors = () => axios.get(DOCTORS).then(res => res.data);
export const getDoctorById = (id) => axios.get(`${DOCTORS}/${id}`).then(res => res.data);
export const getDoctorsBySpecialization = (spec) => axios.get(`${DOCTORS}/specialization/${spec}`).then(res => res.data);
export const createDoctor = (doctor) => axios.post(DOCTORS, doctor).then(res => res.data);
export const deleteDoctor = (id) => axios.delete(`${DOCTORS}/${id}`);
