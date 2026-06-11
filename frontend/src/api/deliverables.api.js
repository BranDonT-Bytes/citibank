import client from "./client";

export const getDeliverables  = ()       => client.get("/deliverables");
export const getDeliverable   = (id)     => client.get(`/deliverables/${id}`);
export const createDeliverable = (data)  => client.post("/deliverables", data);
export const updateDeliverable = (id, data) => client.put(`/deliverables/${id}`, data);
export const markComplete      = (id, deliverable) =>
  client.put(`/deliverables/${id}`, { ...deliverable, completed: true });

/**
 * Safe delete:
 * 1. Fetch all dependencies
 * 2. Delete every link where this deliverable appears (as dependent OR dependency)
 * 3. Then delete the deliverable itself
 */
export const deleteDeliverable = async (id) => {
  try {
    const depsRes = await client.get("/dependencies");
    const deps    = depsRes.data || [];
    const related = deps.filter(
      d =>
        d.deliverable?.id === Number(id) ||
        d.dependsOn?.id   === Number(id)
    );
    await Promise.allSettled(
      related.map(d => client.delete(`/dependencies/${d.id}`))
    );
  } catch (_) {
    // best-effort – proceed even if dependency fetch fails
  }
  return client.delete(`/deliverables/${id}`);
};