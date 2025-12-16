import axios from "axios";

// ============================================================================
//  FHIR SERVICE — ALL-IN-ONE
//  Provides reusable functions to query the HAPI FHIR public server (R4).
//  Covers: Patient search, Patient profile, Observations, Conditions,
//          Allergies, Encounters, with pagination + error handling.
// ============================================================================

// Base URL of the public HAPI FHIR server
const FHIR_BASE_URL = "https://hapi.fhir.org/baseR4";

/* ============================================================================
   PATIENT SEARCH — /Patient
   ============================================================================
*/

/**
 * Fetch a paginated list of patients.
 *
 * @param {string} name  - Optional search by patient name.
 * @param {number} page  - Pagination page (starts at 1).
 * @param {number} count - Number of patients per page.
 *
 * @returns {Promise<Object>} FHIR Bundle (entry[], total, link[]).
 */
export async function getPatients(name = "", page = 1, count = 10) {
  try {
    const params = {
      _getpagesoffset: (page - 1) * count, // pagination offset
      _count: count,
    };

    if (name) params.name = name;

    const response = await axios.get(`${FHIR_BASE_URL}/Patient`, { params });
    console.log("Fetched patients:", response);

    return response.data;
  } catch (error) {
    console.error("Error fetching patients:", error);
    throw error;
  }
}

/* ============================================================================
   PATIENT BY ID — /Patient/{id}
   ============================================================================
*/

/**
 * Fetch a single patient by FHIR ID.
 *
 * @param {string} id - FHIR Patient ID.
 *
 * @returns {Promise<Object>} FHIR Patient resource.
 */
export async function getPatientById(id = "") {
  try {
    if (!id) throw new Error("Patient ID is required");

    const response = await axios.get(`${FHIR_BASE_URL}/Patient/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching patient by ID:", error);
    throw error;
  }
}

/* ============================================================================
   OBSERVATIONS — /Observation?subject=Patient/{id}
   ============================================================================
*/

/**
 * Fetch observations for a patient.
 *
 * @param {string} patientId - FHIR Patient ID.
 * @param {number} page      - Pagination page.
 * @param {number} count     - Results per page.
 *
 * @returns {Promise<Object>} FHIR Bundle of Observation resources.
 */
export async function getObservations(patientId, page = 1, count = 20) {
  try {
    if (!patientId) throw new Error("Patient ID is required for observations");

    const params = {
      subject: `Patient/${patientId}`,
      _getpagesoffset: (page - 1) * count,
      _count: count,
      _sort: "-date", // newest first
    };

    const response = await axios.get(`${FHIR_BASE_URL}/Observation`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching observations:", error);
    throw error;
  }
}

/* ============================================================================
   CONDITIONS — /Condition?subject=Patient/{id}
   ============================================================================
*/

/**
 * Fetch medical conditions for a patient.
 *
 * @param {string} patientId - FHIR Patient ID.
 *
 * @returns {Promise<Object>} FHIR Bundle of Condition resources.
 */
export async function getConditions(patientId, page = 1, count = 20) {
  try {
    if (!patientId) throw new Error("Patient ID is required for conditions");

    const params = {
      subject: `Patient/${patientId}`,
      _getpagesoffset: (page - 1) * count,
      _count: count,
    };

    const response = await axios.get(`${FHIR_BASE_URL}/Condition`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching conditions:", error);
    throw error;
  }
}

/* ============================================================================
   ALLERGIES — /AllergyIntolerance?patient={id}
   ============================================================================
*/

/**
 * Fetch allergies for a patient.
 *
 * @param {string} patientId - FHIR Patient ID.
 *
 * @returns {Promise<Object>} FHIR Bundle of AllergyIntolerance resources.
 */
export async function getAllergies(patientId, page = 1, count = 20) {
  try {
    if (!patientId) throw new Error("Patient ID is required for allergies");

    const params = {
      patient: patientId,  // FHIR uses "patient" for this resource
      _getpagesoffset: (page - 1) * count,
      _count: count,
    };

    const response = await axios.get(`${FHIR_BASE_URL}/AllergyIntolerance`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching allergies:", error);
    throw error;
  }
}

/* ============================================================================
   ENCOUNTERS — /Encounter?subject=Patient/{id}
   ============================================================================
*/

/**
 * Fetch encounters (visits/hospital stays) for a patient.
 *
 * @param {string} patientId - FHIR Patient ID.
 *
 * @returns {Promise<Object>} FHIR Bundle of Encounter resources.
 */
export async function getEncounters(patientId, page = 1, count = 20) {
  try {
    if (!patientId) throw new Error("Patient ID is required for encounters");

    const params = {
      subject: `Patient/${patientId}`,
      _getpagesoffset: (page - 1) * count,
      _count: count,
    };

    const response = await axios.get(`${FHIR_BASE_URL}/Encounter`, { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching encounters:", error);
    throw error;
  }
}

// ============================================================================
// END OF FILE — FHIR SERVICE READY
// ============================================================================
