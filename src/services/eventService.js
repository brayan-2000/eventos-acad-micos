import apiClient from "./apiClient";

export async function getEvents() {
  const { data } = await apiClient.get("/events");
  return data;
}

export async function getEvent(eventId) {
  const { data } = await apiClient.get(`/events/${eventId}`);
  return data;
}

export async function createEvent(event) {
  const { data } = await apiClient.post("/events", event);
  return data;
}

export async function updateEvent(eventId, event) {
  const { data } = await apiClient.put(`/events/${eventId}`, event);
  return data;
}

export async function deleteEvent(eventId) {
  const { data: registrations } = await apiClient.get("/registrations", {
    params: { eventId },
  });
  await Promise.all(
    registrations.map((registration) =>
      apiClient.delete(`/registrations/${registration.id}`),
    ),
  );
  await apiClient.delete(`/events/${eventId}`);
}
