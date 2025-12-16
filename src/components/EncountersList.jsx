// components/EncountersList.jsx
export default function EncountersList({ encounters }) {
    if (!encounters || encounters.length === 0) {
      return (
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">🏥</span> Visites & Consultations
            </h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
              Aucune donnée
            </span>
          </div>
          <div className="text-center py-8 text-gray-500">
            Aucune visite enregistrée
          </div>
        </div>
      );
    }
  
    return (
      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-green-100 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center">
              <span className="mr-2">🏥</span> Visites & Consultations
            </h2>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              {encounters.length} visites
            </span>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {encounters.map((e, index) => {
            const resource = e.resource || e;
            const startDate = resource.period?.start 
              ? new Date(resource.period.start).toLocaleDateString() 
              : "Date inconnue";
            const endDate = resource.period?.end 
              ? new Date(resource.period.end).toLocaleDateString() 
              : null;
            const type = resource.type?.[0]?.text || resource.class?.display || "Non spécifié";
            const reason = resource.reasonCode?.[0]?.text || resource.reasonCode?.[0]?.coding?.[0]?.display || "Non spécifié";
            const status = resource.status || "unknown";
            const serviceProvider = resource.serviceProvider?.display || "Non spécifié";
            
            const getStatusBadge = (status) => {
              const statusMap = {
                'planned': { color: 'bg-blue-100 text-blue-800', label: 'Planifiée' },
                'arrived': { color: 'bg-yellow-100 text-yellow-800', label: 'Arrivé' },
                'triaged': { color: 'bg-orange-100 text-orange-800', label: 'Trié' },
                'in-progress': { color: 'bg-purple-100 text-purple-800', label: 'En cours' },
                'onleave': { color: 'bg-gray-100 text-gray-800', label: 'En congé' },
                'finished': { color: 'bg-green-100 text-green-800', label: 'Terminée' },
                'cancelled': { color: 'bg-red-100 text-red-800', label: 'Annulée' }
              };
              return statusMap[status] || { color: 'bg-gray-100 text-gray-800', label: status };
            };
            
            const statusInfo = getStatusBadge(status);
  
            return (
              <div key={resource.id || index} className="p-4 hover:bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{type}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-sm text-gray-600">Période</p>
                        <p className="text-sm font-medium text-gray-800">
                          {startDate}
                          {endDate && ` → ${endDate}`}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Motif</p>
                        <p className="text-sm font-medium text-gray-800">{reason}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Fournisseur</p>
                        <p className="text-sm font-medium text-gray-800">{serviceProvider}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Type de classe</p>
                        <p className="text-sm font-medium text-gray-800 capitalize">{resource.class?.code || "Non spécifié"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Total: {encounters.length} visites
            </div>
            <div className="text-sm text-gray-500">
              Dernière visite: {(() => {
                const dates = encounters.map(e => e.resource?.period?.start).filter(d => d);
                if (dates.length === 0) return "N/A";
                return new Date(Math.max(...dates.map(d => new Date(d)))).toLocaleDateString();
              })()}
            </div>
          </div>
        </div>
      </div>
    );
  }