
export default function DoctorList({ doctors, onDelete }) {
  if (!doctors || doctors.length === 0) return <p>No doctors available.</p>;

  return (
    <ul className="space-y-2">
      {doctors.map((d) => (
        <li key={d.id} className="border p-4 rounded flex justify-between items-center">
          <div>
            <p className="font-semibold">{d.name}</p>
            <p className="text-gray-600">Specialization: {d.specialization}</p>
          </div>
          <div>
            <button
              onClick={() => onDelete(d.id)}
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
