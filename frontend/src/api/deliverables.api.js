import client from "./client";

export const getDeliverables = () => client.get("/deliverables");
export const getDeliverable = (id) => client.get(`/deliverables/${id}`);
export const createDeliverable = (data) => client.post("/deliverables", data);
export const updateDeliverable = (id, data) => client.put(`/deliverables/${id}`, data);
export const deleteDeliverable = (id) => client.delete(`/deliverables/${id}`);
export const markComplete = (id, deliverable) =>
  client.put(`/deliverables/${id}`, { ...deliverable, completed: true });