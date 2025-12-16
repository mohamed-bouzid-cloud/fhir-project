// components/PatientProfile.jsx
import { useEffect, useState } from "react";
import {
  getPatientById,
  getObservations,
  getConditions,
  getAllergies,
  getEncounters,
} from "../services/fhirService";
import ObservationsList from "./ObservationsList";
import ConditionsList from "./ConditionsList";
import AllergiesList from "./AllergiesList";
import EncountersList from "./EncountersList";
import ObservationTrends from "./ObservationTrends";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function PatientProfile({ patientId }) {
  const [patient, setPatient] = useState(null);
  const [observations, setObservations] = useState([]);
  const [conditions, setConditions] = useState([]);
  const [allergies, setAllergies] = useState([]);
  const [encounters, setEncounters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!patientId) return;

    async function fetchAll() {
      setLoading(true);
      try {
        const p = await getPatientById(patientId);
        setPatient(p);

        const obs = await getObservations(patientId, 1, 50);
        setObservations(obs.entry || []);

        const cond = await getConditions(patientId, 1, 50);
        setConditions(cond.entry || []);

        const alr = await getAllergies(patientId, 1, 50);
        setAllergies(alr.entry || []);

        const enc = await getEncounters(patientId, 1, 50);
        setEncounters(enc.entry || []);
      } catch (err) {
        console.error("Error loading patient data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [patientId]);

  const calculateAge = (birthDate) => {
    if (!birthDate) return "-";
    const diff = new Date().getFullYear() - new Date(birthDate).getFullYear();
    return diff >= 0 ? diff : "-";
  };

  // Prepare observation trend chart (example: Heart Rate)
  const heartRateData = observations
    .filter((o) => o.resource.code?.text?.toLowerCase().includes("heart"))
    .map((o) => ({
      date: o.resource.effectiveDateTime ? new Date(o.resource.effectiveDateTime).toLocaleDateString() : 'N/A',
      value: o.resource.valueQuantity?.value || 0,
    }));

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des données patient...</p>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg inline-block">
          Patient non trouvé
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {/* ---------------- Header avec bouton retour ---------------- */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Profil Patient</h1>
        <p className="text-gray-600">ID: {patientId}</p>
      </div>

      {/* ---------------- Mini Summary Card ---------------- */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Résumé Patient</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Nom complet</p>
                <p className="font-semibold text-gray-800">
                  {(patient.name?.[0]?.given?.join(" ") || "")} {patient.name?.[0]?.family || "Non spécifié"}
                </p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Genre</p>
                <p className="font-semibold text-gray-800 capitalize">{patient.gender || "-"}</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Âge</p>
                <p className="font-semibold text-gray-800">{calculateAge(patient.birthDate)} ans</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">Statistiques</h3>
            <div className="flex space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{observations.length}</div>
                <div className="text-sm text-gray-600">Observations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{conditions.length}</div>
                <div className="text-sm text-gray-600">Conditions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{allergies.length}</div>
                <div className="text-sm text-gray-600">Allergies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{encounters.length}</div>
                <div className="text-sm text-gray-600">Visites</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Observation Trends Chart ---------------- */}
      {heartRateData.length > 0 && (
        <div className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-800">Tendance du Rythme Cardiaque</h2>
            <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
              {heartRateData.length} mesures
            </span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={heartRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                tick={{ fill: '#6b7280' }}
              />
              <YAxis 
                stroke="#6b7280"
                tick={{ fill: '#6b7280' }}
                label={{ value: 'BPM', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ r: 4, fill: "#3B82F6" }}
                activeDot={{ r: 6, fill: "#1D4ED8" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
{/* ---------------- Resource Lists ---------------- */}
<div className="space-y-8">
  {/* ObservationTrends en pleine largeur en haut */}
  <ObservationTrends observations={observations} />
  
  {/* Les autres listes en 2 colonnes */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div className="space-y-8">
      <ObservationsList observations={observations} />
      <ConditionsList conditions={conditions} />
    </div>
    <div className="space-y-8">
      <AllergiesList allergies={allergies} />
      <EncountersList encounters={encounters} />
    </div>
  </div>
</div>
    </div>
  );
}
