import api from "./api";

export const getAirports = async (params = {}) => (await api.get("airports/", { params })).data;
export const createAirport = async (payload) => (await api.post("airports/", payload)).data;
export const updateAirport = async (id, payload) => (await api.patch(`airports/${id}/`, payload)).data;
export const deleteAirport = async (id) => (await api.delete(`airports/${id}/`)).data;

export const getTerminals = async (params = {}) => (await api.get("terminals/", { params })).data;
export const createTerminal = async (payload) => (await api.post("terminals/", payload)).data;
export const updateTerminal = async (id, payload) => (await api.patch(`terminals/${id}/`, payload)).data;
export const deleteTerminal = async (id) => (await api.delete(`terminals/${id}/`)).data;

export const getGates = async (params = {}) => (await api.get("gates/", { params })).data;
export const createGate = async (payload) => (await api.post("gates/", payload)).data;
export const updateGate = async (id, payload) => (await api.patch(`gates/${id}/`, payload)).data;
export const deleteGate = async (id) => (await api.delete(`gates/${id}/`)).data;
