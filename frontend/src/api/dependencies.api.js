import client from "./client";

export const getDependencies = () => client.get("/dependencies");

export const createDependency = (deliverableId, dependsOnId) =>
  client.post(
    `/dependencies?deliverableId=${deliverableId}&dependsOnId=${dependsOnId}`
  );

export const deleteDependency = (id) =>
  client.delete(`/dependencies/${id}`);