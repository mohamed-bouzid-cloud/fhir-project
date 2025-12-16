// components/ObservationTrends.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

export default function ObservationTrends({ observations }) {
  if (!observations || observations.length === 0) {
    return (
      <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center">
            <span className="mr-2">📊</span> Tendances des Observations
          </h2>
          <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
            Données insuffisantes
          </span>
        </div>
        <div className="text-center py-8 text-gray-500">
          Données insuffisantes pour afficher les tendances
        </div>
      </div>
    );
  }

  // Préparer les données pour le graphique
  const processData = () => {
    const dataMap = {};
    
    observations.forEach(o => {
      const resource = o.resource || o;
      const date = resource.effectiveDateTime;
      if (!date) return;
      
      const formattedDate = new Date(date).toLocaleDateString();
      const code = resource.code?.coding?.[0]?.code;
      const value = resource.valueQuantity?.value;
      
      if (!dataMap[formattedDate]) {
        dataMap[formattedDate] = { date: formattedDate };
      }
      
      if (code === "8867-4" || code?.includes("heart")) {
        dataMap[formattedDate].heartRate = value;
      } else if (code === "2708-6" || code?.includes("spo2")) {
        dataMap[formattedDate].spo2 = value;
      } else if (code === "55284-4") {
        dataMap[formattedDate].bloodPressure = value;
      } else if (code === "8310-5") {
        dataMap[formattedDate].temperature = value;
      }
    });
    
    return Object.values(dataMap).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const chartData = processData();
  const hasHeartRateData = chartData.some(d => d.heartRate !== undefined);
  const hasSpo2Data = chartData.some(d => d.spo2 !== undefined);
  const hasTemperatureData = chartData.some(d => d.temperature !== undefined);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="mr-2">📊</span> Tendances des Observations
        </h2>
        <div className="flex space-x-2">
          {hasHeartRateData && (
            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
              Rythme cardiaque
            </span>
          )}
          {hasSpo2Data && (
            <span className="px-2 py-1 bg-pink-100 text-pink-800 rounded text-xs font-medium">
              SpO₂
            </span>
          )}
          {hasTemperatureData && (
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">
              Température
            </span>
          )}
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="date" 
            stroke="#6b7280"
            tick={{ fill: '#6b7280', fontSize: 12 }}
          />
          <YAxis 
            stroke="#6b7280"
            tick={{ fill: '#6b7280' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            labelStyle={{ fontWeight: 'bold', color: '#374151' }}
          />
          <Legend />
          
          {hasHeartRateData && (
            <Line 
              type="monotone" 
              dataKey="heartRate" 
              name="Rythme cardiaque (BPM)" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={{ r: 4, fill: "#3B82F6" }}
              activeDot={{ r: 6, fill: "#1D4ED8" }}
            />
          )}
          
          {hasSpo2Data && (
            <Line 
              type="monotone" 
              dataKey="spo2" 
              name="SpO₂ (%)" 
              stroke="#EC4899" 
              strokeWidth={2}
              dot={{ r: 4, fill: "#EC4899" }}
              activeDot={{ r: 6, fill: "#BE185D" }}
            />
          )}
          
          {hasTemperatureData && (
            <Line 
              type="monotone" 
              dataKey="temperature" 
              name="Température (°C)" 
              stroke="#F59E0B" 
              strokeWidth={2}
              dot={{ r: 4, fill: "#F59E0B" }}
              activeDot={{ r: 6, fill: "#D97706" }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
      
      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {chartData.length > 0 && (
          <>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600">Période couverte</div>
              <div className="font-semibold text-gray-800">
                {chartData.length} jours
              </div>
            </div>
            <div className="text-center p-3 bg-pink-50 rounded-lg">
              <div className="text-sm text-gray-600">Points de données</div>
              <div className="font-semibold text-gray-800">
                {observations.length}
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Dernière mise à jour</div>
              <div className="font-semibold text-gray-800">
                {new Date().toLocaleDateString()}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}