// components/ConditionsList.jsx
export default function ConditionsList({ conditions }) {
    if (!conditions || conditions.length === 0) {
      return (
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">🩺</span> Conditions Médicales
            </h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
              Aucune donnée
            </span>
          </div>
          <div className="text-center py-8 text-gray-500">
            Aucune condition médicale enregistrée
          </div>
        </div>
      );
    }
  
    return (
      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        <div className="px-6 py-4 bg-gradient-to-r from-orange-50 to-orange-100 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">🩺</span> Conditions Médicales
            </h2>
            <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
              {conditions.length} conditions
            </span>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {conditions.map((c, index) => {
            const resource = c.resource || c;
            const condition = resource.code?.text || resource.code?.coding?.[0]?.display || "Condition inconnue";
            const status = resource.clinicalStatus?.coding?.[0]?.code || "inactive";
            const onsetDate = resource.onsetDateTime 
              ? new Date(resource.onsetDateTime).toLocaleDateString() 
              : "Date inconnue";
            
            const getStatusBadge = (status) => {
              const statusMap = {
                'active': { color: 'bg-red-100 text-red-800', label: 'Active' },
                'recurrence': { color: 'bg-orange-100 text-orange-800', label: 'Récurrente' },
                'inactive': { color: 'bg-gray-100 text-gray-800', label: 'Inactive' },
                'remission': { color: 'bg-green-100 text-green-800', label: 'En rémission' },
                'resolved': { color: 'bg-blue-100 text-blue-800', label: 'Résolue' }
              };
              return statusMap[status] || { color: 'bg-gray-100 text-gray-800', label: status };
            };
            
            const statusInfo = getStatusBadge(status);
  
            return (
              <div key={resource.id || index} className="p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{condition}</h3>
                    <div className="flex items-center mt-2 space-x-4">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-600">Début: </span>
                        <span className="ml-1 text-sm font-medium text-gray-700">{onsetDate}</span>
                      </div>
                      <div className="flex items-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }