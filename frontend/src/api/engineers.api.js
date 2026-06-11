import client from "./client";

export const getEngineers = () => client.get("/engineers");
export const getEngineer = (id) => client.get(`/engineers/${id}`);
export const createEngineer = (data) => client.post("/engineers", data);
export const getEngineerDeliverables = (id) => client.get(`/engineers/${id}/deliverables`);