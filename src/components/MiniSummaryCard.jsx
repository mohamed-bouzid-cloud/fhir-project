export default function MiniSummaryCard({ patient, observations, conditions, allergies, encounters }) {
    const age = patient.birthDate ? new Date().getFullYear() - new Date(patient.birthDate).getFullYear() : "-";
    return (
      <div className="bg-blue-50 p-4 rounded-lg shadow flex justify-around mb-6">
        <div className="text-center"><p className="text-gray-500">Age</p><p className="font-bold">{age}</p></div>
        <div className="text-center"><p className="text-gray-500">Observations</p><p className="font-bold">{observations.length}</p></div>
        <div className="text-center"><p className="text-gray-500">Conditions</p><p className="font-bold">{conditions.length}</p></div>
        <div className="text-center"><p className="text-gray-500">Allergies</p><p className="font-bold">{allergies.length}</p></div>
        <div className="text-center"><p className="text-gray-500">Encounters</p><p className="font-bold">{encounters.length}</p></div>
      </div>
    );
  }
  