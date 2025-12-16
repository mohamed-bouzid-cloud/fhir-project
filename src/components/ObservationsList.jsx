// components/ObservationsList.jsx
export default function ObservationsList({ observations }) {
    if (!observations || observations.length === 0) {
      return (
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">📈</span> Observations
            </h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
              Aucune donnée
            </span>
          </div>
          <div className="text-center py-8 text-gray-500">
            Aucune observation disponible pour ce patient
          </div>
        </div>
      );
    }
  
    return (
      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-blue-100 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">📈</span> Observations
            </h2>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {observations.length} enregistrements
            </span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Code
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Valeur
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Unité
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {observations.map((o, index) => {
                const resource = o.resource || o;
                const code = resource.code?.text || resource.code?.coding?.[0]?.display || "Inconnu";
                const value = resource.valueQuantity?.value || resource.component?.[0]?.valueQuantity?.value || "-";
                const unit = resource.valueQuantity?.unit || resource.component?.[0]?.valueQuantity?.unit || "";
                const date = resource.effectiveDateTime 
                  ? new Date(resource.effectiveDateTime).toLocaleDateString() 
                  : "-";
  
                return (
                  <tr 
                    key={resource.id || index} 
                    className={`hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                  >
                    <td className="py-3 px-4 border-b border-gray-200">
                      <div className="font-medium text-gray-900">{code}</div>
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <div className="flex items-center">
                        <span className="font-semibold text-blue-700">{value}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <span className="text-gray-600">{unit}</span>
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <span className="text-gray-600">{date}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="text-sm text-gray-500">
            Dernière mise à jour : {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
    );
  }