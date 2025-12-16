// /pages/PatientProfilePage.jsx
import { useParams } from "react-router-dom";
import PatientProfile from "../components/PatientProfile";

export default function PatientProfilePage() {
  const { id } = useParams(); // Get patient ID from URL

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <PatientProfile patientId={id} />
    </div>
  );
}
