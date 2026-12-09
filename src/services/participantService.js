import apiClient from "./apiClient";

export async function getParticipants() {
  const { data } = await apiClient.get("/participants");
  return data;
}

export async function createParticipant(participant) {
  const { data } = await apiClient.post("/participants", participant);
  return data;
}

export async function getRegistrations(eventId) {
  const { data } = await apiClient.get("/registrations", {
    params: eventId ? { eventId } : undefined,
  });
  return data;
}

export async function registerParticipant(eventId, participantId, capacity) {
  const registrations = await getRegistrations(eventId);
  if (registrations.some((registration) => registration.participantId === participantId)) {
    throw new Error("Este participante ya está inscrito en el evento.");
  }
  if (registrations.length >= Number(capacity)) {
    throw new Error("El evento alcanzó su cupo máximo.");
  }

  const { data } = await apiClient.post("/registrations", {
    eventId,
    participantId,
    registeredAt: new Date().toISOString(),
  });
  return data;
}
