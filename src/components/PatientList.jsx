import { useEffect, useState } from "react";
import { getPatients, getPatientById } from "../services/fhirService";
import { useNavigate } from "react-router-dom";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [searchId, setSearchById] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients(search, page);
  }, [page]);

  async function fetchPatients(name = "", pageNum = 1) {
    setLoading(true);
    try {
      const data = await getPatients(name, pageNum);
      const entries = data.entry || [];
      const mapped = entries.map((e) => ({
        id: e.resource.id,
        name: e.resource.name?.[0]
          ? e.resource.name[0].given?.join(" ") + " " + e.resource.name[0].family
          : "Unknown",
        gender: e.resource.gender || "-",
        birthDate: e.resource.birthDate || "-",
      }));
      setPatients(mapped);
    } catch (err) {
      console.error(err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }

  async function fetchPatientById(id = "") {
    if (!id) return;
    setLoading(true);
    try {
      const data = await getPatientById(id);
      if (data.resourceType === "Patient") {
        setPatients([{
          id: data.id,
          name: data.name?.[0]?.given?.join(" ") + " " + data.name?.[0]?.family,
          gender: data.gender || "-",
          birthDate: data.birthDate || "-",
        }]);
      }
    } catch (err) {
      console.error(err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPatients(search, 1);
  };

  const handleSearchById = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPatientById(searchId);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-800">FHIR Patient Viewer</h1>

      {/* Search by Name */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name..."
          className="flex-1 border p-3 rounded-lg text-gray-800"
        />
        <button type="submit" className="bg-blue-600 text-white rounded-lg px-5 py-3">
          Search
        </button>
      </form>

      {/* Search by ID */}
      <form onSubmit={handleSearchById} className="flex gap-3 mb-6">
        <input
          value={searchId}
          onChange={(e) => setSearchById(e.target.value)}
          placeholder="Search by ID..."
          className="flex-1 border p-3 rounded-lg text-gray-800"
        />
        <button type="submit" className="bg-blue-600 text-white rounded-lg px-5 py-3">
          Search by ID
        </button>
      </form>

      {/* Patient Table */}
      {loading ? (
        <div className="text-center text-gray-500">Loading...</div>
      ) : (
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse text-gray-800">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-3 px-5 border-b">ID</th>
                <th className="py-3 px-5 border-b">Name</th>
                <th className="py-3 px-5 border-b">Gender</th>
                <th className="py-3 px-5 border-b">Birth Date</th>
              </tr>
            </thead>
            <tbody>
              {patients.length > 0 ? (
                patients.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => navigate(`/patient/${p.id}`)}
                    className="cursor-pointer hover:bg-gray-100"
                  >
                    <td className="py-2 px-5">{p.id}</td>
                    <td className="py-2 px-5">{p.name}</td>
                    <td className="py-2 px-5 capitalize">{p.gender}</td>
                    <td className="py-2 px-5">{p.birthDate}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-4">
                    No patients found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-5 py-2 bg-gray-300 rounded-lg"
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="font-medium">Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-5 py-2 bg-gray-300 rounded-lg"
        >
          Next
        </button>
      </div>
    </div>
  );
}
