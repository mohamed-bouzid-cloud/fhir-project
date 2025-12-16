// components/AllergiesList.jsx
export default function AllergiesList({ allergies }) {
    if (!allergies || allergies.length === 0) {
      return (
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">⚠️</span> Allergies
            </h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
              Aucune donnée
            </span>
          </div>
          <div className="text-center py-8 text-gray-500">
            Aucune allergie enregistrée
          </div>
        </div>
      );
    }
  
    return (
      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        <div className="px-6 py-4 bg-gradient-to-r from-red-50 to-red-100 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">⚠️</span> Allergies
            </h2>
            <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
              {allergies.length} allergies
            </span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Substance
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Réaction
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Sévérité
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {allergies.map((a, index) => {
                const resource = a.resource || a;
                const substance = resource.code?.text || resource.code?.coding?.[0]?.display || resource.substance?.text || "Inconnue";
                const reaction = resource.reaction?.[0]?.manifestation?.[0]?.text || resource.reaction?.[0]?.description || "Non spécifiée";
                const severity = resource.reaction?.[0]?.severity || "unknown";
                const status = resource.clinicalStatus?.coding?.[0]?.code || "active";
                
                const getSeverityBadge = (severity) => {
                  const severityMap = {
                    'mild': { color: 'bg-green-100 text-green-800', label: 'Léger' },
                    'moderate': { color: 'bg-yellow-100 text-yellow-800', label: 'Modéré' },
                    'severe': { color: 'bg-red-100 text-red-800', label: 'Sévère' }
                  };
                  return severityMap[severity] || { color: 'bg-gray-100 text-gray-800', label: severity };
                };
                
                const getStatusBadge = (status) => {
                  const statusMap = {
                    'active': { color: 'bg-red-100 text-red-800', label: 'Active' },
                    'inactive': { color: 'bg-gray-100 text-gray-800', label: 'Inactive' },
                    'resolved': { color: 'bg-green-100 text-green-800', label: 'Résolue' }
                  };
                  return statusMap[status] || { color: 'bg-gray-100 text-gray-800', label: status };
                };
                
                const severityInfo = getSeverityBadge(severity);
                const statusInfo = getStatusBadge(status);
  
                return (
                  <tr key={resource.id || index} className={`hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <div className="font-medium text-gray-900">{substance}</div>
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <div className="text-gray-700">{reaction}</div>
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${severityInfo.color}`}>
                        {severityInfo.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }