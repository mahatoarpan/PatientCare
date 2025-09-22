
export default function AppointmentList({ appointments, onDelete }) {
  if (!appointments || appointments.length === 0) return <p>No appointments available.</p>;

  return (
    <ul className="space-y-2">
      {appointments.map((a) => (
        <li key={a.id} className="border p-4 rounded flex justify-between items-center">
          <div>
            <p className="font-semibold">Patient: {a.patient?.name}</p>
            <p className="text-gray-600">
              Doctor: {a.doctor?.name} ({a.doctor?.specialization})
            </p>
            <p className="text-gray-500 text-sm">
              Date: {new Date(a.appointmentDate).toLocaleString()}
            </p>
          </div>
          <div>
            <button
              onClick={() => onDelete(a.id)}
              className="text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
