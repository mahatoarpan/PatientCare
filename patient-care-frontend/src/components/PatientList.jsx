import React from "react";

export default function PatientList({ patients, onViewHistory, onDelete }) {
  if (!patients || patients.length === 0) return <p>No patients available.</p>;

  return (
    <ul className="space-y-2">
      {patients.map((p) => (
        <li key={p.id} className="border p-4 rounded flex justify-between items-center">
          <div>
            <p className="font-semibold">{p.name}</p>
            <p className="text-gray-600">Age: {p.age}, Gender: {p.gender}</p>
          </div>
          <div className="space-x-2">
            <button
              onClick={() => onViewHistory(p.id)}
              className="text-green-600 hover:underline"
            >
              View History
            </button>
            <button
              onClick={() => onDelete(p.id)}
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
