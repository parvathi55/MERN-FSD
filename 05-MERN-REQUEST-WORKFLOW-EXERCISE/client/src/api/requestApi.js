
import API from "./axios";

// USER: Get own requests
export const getMyRequests = async () => {
  const response = await API.get("/requests/my");
  return response.data;
};

// ADMIN: Get all submitted requests
export const getAllRequests = async () => {
  const response = await API.get("/requests");
  return response.data;
};

// Get request details
export const getRequestById = async (id) => {
  const response = await API.get(`/requests/${id}`);
  return response.data;
};

// Create loan request
export const createRequest = async (requestData) => {
  const response = await API.post("/requests", requestData);
  return response.data;
};

// Update draft
export const updateDraft = async (id, requestData) => {
  const response = await API.patch(`/requests/${id}`, requestData);
  return response.data;
};

// Submit draft
export const submitRequest = async (id) => {
  const response = await API.patch(`/requests/${id}/submit`);
  return response.data;
};

// Discard draft
export const discardRequest = async (id) => {
  const response = await API.delete(`/requests/${id}`);
  return response.data;
};

// Cancel pending request
export const cancelRequest = async (id) => {
  const response = await API.patch(`/requests/${id}/cancel`);
  return response.data;
};

// ADMIN: Approve or reject
export const reviewRequest = async (id, reviewData) => {
  const response = await API.patch(`/requests/${id}/status`, reviewData);
  return response.data;                                                                                                                                                                                                                                                                 
};
