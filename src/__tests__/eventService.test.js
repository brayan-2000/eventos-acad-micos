import apiClient from "../services/apiClient";
import { getEvents } from "../services/eventService";

jest.mock("../services/apiClient", () => ({
  __esModule: true,
  default: { get: jest.fn() },
}));

test("loads events from the REST API and returns the response data", async () => {
  const events = [{ id: "evt-1", title: "Conferencia" }];
  apiClient.get.mockResolvedValue({ data: events });

  await expect(getEvents()).resolves.toEqual(events);
  expect(apiClient.get).toHaveBeenCalledWith("/events");
});
