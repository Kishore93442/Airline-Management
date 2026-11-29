import api from "./api";

export const getRoutes = async (params = {}) => {
  const response = await api.get("/routes/", { params });
  return response.data;
};

export const createRoute = async (data) => {
  const response = await api.post("/routes/", data);
  return response.data;
};

export const updateRoute = async (id, data) => {
  const response = await api.patch(`/routes/${id}/`, data);
  return response.data;
};

export const deleteRoute = async (id) => {
  const response = await api.delete(`/routes/${id}/`);
  return response.data;
};
