
import api from "./api";

// Get all flights
export const getFlights = async (params = {}) => {
  const response = await api.get("/flights/", { params });
  return response.data;
};

// Create flight
export const createFlight = async (data) => {
  const response = await api.post("/flights/", data);
  return response.data;
};

// Update flight
export const updateFlight = async (id, data) => {
  const response = await api.patch(`/flights/${id}/`, data);
  return response.data;
};

// Delete flight
export const deleteFlight = async (id) => {
  const response = await api.delete(`/flights/${id}/`);
  return response.data;
};

// Get Flight Dashboard Statistics
export const getFlightStats = async () => {
  const response = await api.get("/flights/stats/");
  return response.data;
};

// Update flight operational status
export const updateFlightStatus = async (id, status) => {
  const response = await api.patch(
    `/flights/${id}/update-status/`,
    { status }
  );
  return response.data;
};

// Get individual flight details
export const getFlightById = async (id) => {
  const response = await api.get(`/flights/${id}/`);
  return response.data;
};

export const getFlightStatusHistory = async (flightId) => {
  const response = await api.get(
    `/flights/${flightId}/status-history/`
  );

  return response.data;
};