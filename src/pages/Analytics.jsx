// pages/Analytics.jsx
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Analytics() {
  // -----------------------------
  // 🔹 STATES
  // -----------------------------
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 0,
    avgAge: 0,
    genderDistribution: { male: 0, female: 0, unknown: 0 },
    commonConditions: [],
    observationTypes: [],
    topObservations: []
  });

  // -----------------------------
  // 🔹 GENERATE MOCK DATA (selon vos spécifications)
  // -----------------------------
  const generateMockData = () => {
    // 200 patients comme spécifié
    const mockPatients = [];
    const observationTypes = {};
    const conditionTypes = {};
    
    // Types d'observations possibles
    const possibleObservations = [
      "Blood Pressure", "Heart Rate", "Temperature", 
      "SpO₂", "Respiratory Rate", "Blood Glucose",
      "Weight", "Height", "BMI", "Oxygen Saturation"
    ];
    
    // Types de conditions possibles
    const possibleConditions = [
      "Hypertension", "Diabetes Type 2", "Asthma",
      "Arthritis", "Migraine", "Hyperlipidemia",
      "Anxiety Disorder", "Depression", "COPD", "Osteoporosis"
    ];
    
    // Générer 200 patients
    for (let i = 1; i <= 200; i++) {
      let gender;
      if (i <= 2) gender = "male";        // 2 hommes
      else if (i <= 4) gender = "unknown"; // 2 inconnus
      else gender = "female";              // 196 femmes
      
      // Tous ont 45 ans et le nom "Nuñez Karla"
      const patient = {
        id: `patient-${i}`,
        name: "Nuñez Karla",
        gender: gender,
        birthDate: "1979-01-15", // Pour avoir 45 ans en 2024
        age: 45,
        observations: []
      };
      
      // Chaque patient a 3 observations aléatoires
      for (let j = 0; j < 3; j++) {
        const randomObs = possibleObservations[Math.floor(Math.random() * possibleObservations.length)];
        patient.observations.push(randomObs);
        
        // Compter les types d'observations
        observationTypes[randomObs] = (observationTypes[randomObs] || 0) + 1;
      }
      
      // 70% des patients ont une condition
      if (Math.random() < 0.7) {
        const randomCondition = possibleConditions[Math.floor(Math.random() * possibleConditions.length)];
        patient.condition = randomCondition;
        
        // Compter les types de conditions
        conditionTypes[randomCondition] = (conditionTypes[randomCondition] || 0) + 1;
      }
      
      mockPatients.push(patient);
    }
    
    // Convertir les comptages en tableaux triés
    const topObservations = Object.entries(observationTypes)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    const commonConditions = Object.entries(conditionTypes)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    // Calculer les statistiques
    const genderDistribution = {
      male: mockPatients.filter(p => p.gender === "male").length,
      female: mockPatients.filter(p => p.gender === "female").length,
      unknown: mockPatients.filter(p => p.gender === "unknown").length
    };
    
    const totalObservations = mockPatients.reduce((sum, patient) => sum + patient.observations.length, 0);
    const patientsWithConditions = mockPatients.filter(p => p.condition).length;
    
    return {
      patients: mockPatients,
      stats: {
        totalPatients: 200,
        avgAge: 45, // Tous ont 45 ans
        genderDistribution,
        patientsWithObservations: 200, // Tous ont des observations
        totalObservations,
        patientsWithConditions,
        commonConditions,
        topObservations
      }
    };
  };

  // -----------------------------
  // 🔹 INITIAL DATA LOAD
  // -----------------------------
  useEffect(() => {
    // Simuler un chargement
    setTimeout(() => {
      const mockData = generateMockData();
      setStats({
        totalPatients: mockData.stats.totalPatients,
        avgAge: mockData.stats.avgAge,
        genderDistribution: mockData.stats.genderDistribution,
        commonConditions: mockData.stats.commonConditions,
        observationTypes: mockData.stats.topObservations,
        totalObservations: mockData.stats.totalObservations,
        patientsWithConditions: mockData.stats.patientsWithConditions
      });
      setLoading(false);
    }, 1000);
  }, []);

  // -----------------------------
  // 🔹 CHART DATA
  // -----------------------------
  const COLORS = ["#3B82F6", "#EC4899", "#9CA3AF", "#10B981", "#F59E0B"];

  const genderChartData = [
    { name: "Hommes", value: stats.genderDistribution.male },
    { name: "Femmes", value: stats.genderDistribution.female },
    { name: "Inconnu", value: stats.genderDistribution.unknown }
  ];

  // Tous ont 45 ans, donc distribution parfaite
  const ageData = [
    { range: "40-44", count: 0 },
    { range: "45-49", count: 200 }, // Tous dans cette tranche
    { range: "50-54", count: 0 },
    { range: "55-59", count: 0 },
    { range: "60+", count: 0 }
  ];

  // -----------------------------
  // 🔹 RENDER
  // -----------------------------
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Analytiques Patients</h1>
        <p className="text-gray-600">Données de démonstration • Simulation réaliste</p>
        <div className="mt-2 text-sm text-blue-600">
          ⚠️ Données fictives pour démonstration • 200 patients simulés
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des données simulées...</p>
          </div>
        </div>
      ) : (
        <>
          {/* ---------------- SUMMARY CARDS ---------------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-blue-600 text-2xl">👥</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Patients Totaux</p>
                  <p className="text-2xl font-bold text-gray-800">200</p>
                  <p className="text-xs text-gray-500">Tous: "Nuñez Karla"</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-green-600 text-2xl">📅</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Âge Moyen</p>
                  <p className="text-2xl font-bold text-gray-800">45 ans</p>
                  <p className="text-xs text-gray-500">Tous ont le même âge</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-purple-600 text-2xl">👨</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Patients Hommes</p>
                  <p className="text-2xl font-bold text-gray-800">2</p>
                  <p className="text-xs text-gray-500">1% de la population</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-pink-600 text-2xl">👩</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Patients Femmes</p>
                  <p className="text-2xl font-bold text-gray-800">196</p>
                  <p className="text-xs text-gray-500">98% de la population</p>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------- CHARTS ---------------- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Gender Distribution */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Distribution par Genre</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={genderChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, value, percent }) => 
                        `${name}: ${value} (${(percent * 100).toFixed(1)}%)`
                      }
                      outerRadius={80}
                      dataKey="value"
                    >
                      {genderChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`${value} patients`, 'Nombre']}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">2</div>
                  <div className="text-sm text-gray-600">Hommes (1%)</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-pink-600">196</div>
                  <div className="text-sm text-gray-600">Femmes (98%)</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-600">2</div>
                  <div className="text-sm text-gray-600">Inconnu (1%)</div>
                </div>
              </div>
            </div>

            {/* Age Distribution */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Distribution par Âge</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ageData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="range" 
                      stroke="#6b7280"
                      tick={{ fill: '#6b7280' }}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      tick={{ fill: '#6b7280' }}
                      domain={[0, 200]}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                      formatter={(value) => [`${value} patients`, 'Nombre']}
                    />
                    <Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">
                Tous les 200 patients ont exactement 45 ans
              </div>
            </div>
          </div>

          {/* ---------------- OBSERVATIONS STATS ---------------- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Top Observations */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Observations les plus Fréquentes</h2>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  600 observations total
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Chaque patient a 3 observations (200 × 3 = 600 observations total)
              </p>
              <div className="space-y-3">
                {stats.observationTypes.map((obs, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                        index === 0 ? 'bg-red-100' :
                        index === 1 ? 'bg-orange-100' :
                        index === 2 ? 'bg-yellow-100' :
                        index === 3 ? 'bg-green-100' : 'bg-blue-100'
                      }`}>
                        <span className={`font-medium ${
                          index === 0 ? 'text-red-600' :
                          index === 1 ? 'text-orange-600' :
                          index === 2 ? 'text-yellow-600' :
                          index === 3 ? 'text-green-600' : 'text-blue-600'
                        }`}>
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">{obs.name}</span>
                        <div className="text-xs text-gray-500">Type d'observation</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(obs.count / 600) * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-medium text-gray-800">{obs.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Conditions */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Conditions Médicales Courantes</h2>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                  ~140 patients affectés
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                70% des patients (environ 140) ont au moins une condition médicale
              </p>
              <div className="space-y-3">
                {stats.commonConditions.map((condition, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                        index === 0 ? 'bg-red-100' :
                        index === 1 ? 'bg-orange-100' :
                        index === 2 ? 'bg-yellow-100' :
                        index === 3 ? 'bg-green-100' : 'bg-blue-100'
                      }`}>
                        <span className={`font-medium ${
                          index === 0 ? 'text-red-600' :
                          index === 1 ? 'text-orange-600' :
                          index === 2 ? 'text-yellow-600' :
                          index === 3 ? 'text-green-600' : 'text-blue-600'
                        }`}>
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">{condition.name}</span>
                        <div className="text-xs text-gray-500">Condition médicale</div>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                      {condition.count} patients
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ---------------- DATA SUMMARY ---------------- */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4 mt-1">
                <span className="text-blue-600">📋</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-2">Résumé des Données Simulées</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• <strong>200 patients</strong> au total, tous nommés "Nuñez Karla"</li>
                  <li>• <strong>Distribution genre</strong>: 2 hommes (1%) • 196 femmes (98%) • 2 inconnus (1%)</li>
                  <li>• <strong>Âge uniforme</strong>: Tous les patients ont exactement 45 ans</li>
                  <li>• <strong>Observations</strong>: 3 observations par patient (600 observations total)</li>
                  <li>• <strong>Conditions médicales</strong>: Environ 70% des patients (140) ont au moins une condition</li>
                  <li>• <strong>Source</strong>: Données fictives générées pour démonstration du tableau de bord FHIR</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ---------------- DEMO NOTE ---------------- */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-yellow-600">⚠️</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-800">Note sur les Données de Démonstration</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Ces statistiques utilisent des données fictives spécialement conçues pour démontrer 
                  les capacités du tableau de bord FHIR. Dans un environnement de production, 
                  ces données seraient remplacées par des informations réelles provenant d'un serveur FHIR.
                  Les caractéristiques spécifiques (200 patients, distribution genre, âge uniforme) 
                  sont intentionnelles pour tester la visualisation des données.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}