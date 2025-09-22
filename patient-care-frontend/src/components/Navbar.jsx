import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <h1 className="font-bold text-xl">Patient Care</h1>
      <div className="space-x-4">
        <NavLink to="/dashboard" className="hover:underline">Dashboard</NavLink>
        <NavLink to="/patients" className="hover:underline">Patients</NavLink>
        <NavLink to="/doctors" className="hover:underline">Doctors</NavLink>
        <NavLink to="/appointments" className="hover:underline">Appointments</NavLink>
      </div>
    </nav>
  );
}
