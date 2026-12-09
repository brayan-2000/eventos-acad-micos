import apiClient from "../services/apiClient";
import { registerParticipant } from "../services/participantService";

jest.mock("../services/apiClient", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

beforeEach(() => jest.clearAllMocks());

test("rejects a duplicate registration without creating another record", async () => {
  apiClient.get.mockResolvedValue({
    data: [{ id: "reg-1", eventId: "evt-1", participantId: "par-1" }],
  });

  await expect(registerParticipant("evt-1", "par-1", 10)).rejects.toThrow(
    "Este participante ya está inscrito en el evento.",
  );
  expect(apiClient.post).not.toHaveBeenCalled();
});

test("rejects enrollment when the event is already at capacity", async () => {
  apiClient.get.mockResolvedValue({
    data: [{ participantId: "par-1" }, { participantId: "par-2" }],
  });

  await expect(registerParticipant("evt-1", "par-3", 2)).rejects.toThrow(
    "El evento alcanzó su cupo máximo.",
  );
  expect(apiClient.post).not.toHaveBeenCalled();
});

test("creates a registration when the participant is new and capacity remains", async () => {
  apiClient.get.mockResolvedValue({ data: [] });
  apiClient.post.mockResolvedValue({ data: { id: "reg-3" } });

  await expect(registerParticipant("evt-1", "par-3", 2)).resolves.toEqual({ id: "reg-3" });
  expect(apiClient.post).toHaveBeenCalledWith(
    "/registrations",
    expect.objectContaining({ eventId: "evt-1", participantId: "par-3" }),
  );
});
