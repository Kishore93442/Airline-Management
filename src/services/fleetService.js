import api from "./api";

// Aircraft Models
export const getAircraftModels = async (params = {}) => {
  const response = await api.get("/aircraft-models/", { params });
  return response.data;
};

export const createAircraftModel = async (data) => {
  const response = await api.post("/aircraft-models/", data);
  return response.data;
};

export const updateAircraftModel = async (id, data) => {
  const response = await api.patch(`/aircraft-models/${id}/`, data);
  return response.data;
};

export const deleteAircraftModel = async (id) => {
  const response = await api.delete(`/aircraft-models/${id}/`);
  return response.data;
};

// Aircraft
export const getAircraft = async (params = {}) => {
  const response = await api.get("/aircraft/", { params });
  return response.data;
};

export const createAircraft = async (data) => {
  const response = await api.post("/aircraft/", data);
  return response.data;
};

export const updateAircraft = async (id, data) => {
  const response = await api.patch(`/aircraft/${id}/`, data);
  return response.data;
};

export const deleteAircraft = async (id) => {
  const response = await api.delete(`/aircraft/${id}/`);
  return response.data;
};
