
export default function AddDoctorModal({ show, onClose, doctor, setDoctor, onSave }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Add New Doctor</h2>
        <input
          type="text"
          placeholder="Name"
          value={doctor.name}
          onChange={(e) => setDoctor({ ...doctor, name: e.target.value })}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="text"
          placeholder="Specialization"
          value={doctor.specialization}
          onChange={(e) => setDoctor({ ...doctor, specialization: e.target.value })}
          className="w-full border p-2 rounded mb-4"
        />
        <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
          <button
            onClick={onSave}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
