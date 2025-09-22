
export default function MedicalHistoryModal({ show, onClose, history }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96 max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Medical History</h2>
        {history.length === 0 ? (
          <p className="text-gray-500">No medical history available.</p>
        ) : (
          <ul className="space-y-2">
            {history.map((h) => (
              <li key={h.id} className="border p-2 rounded">
                <p className="font-semibold">{h.diagnosis}</p>
                <p className="text-gray-600">{h.treatment}</p>
                <p className="text-gray-400 text-sm">{new Date(h.date).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 rounded border">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
