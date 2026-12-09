import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import EventsPage from "../pages/EventsPage";
import { deleteEvent, getEvents } from "../services/eventService";
import { getRegistrations } from "../services/participantService";

jest.mock("../services/eventService", () => ({
  deleteEvent: jest.fn(),
  getEvents: jest.fn(),
}));
jest.mock("../services/participantService", () => ({
  getRegistrations: jest.fn(),
}));

const events = [
  { id: "1", title: "UX para todos", description: "Diseño de productos", type: "taller", date: "2027-01-20T10:00", venue: "Lab 1", capacity: 20 },
  { id: "2", title: "Seminario de ciencias", description: "Investigación científica", type: "seminario", date: "2027-01-21T10:00", venue: "Sala 2", capacity: 30 },
];

beforeEach(() => {
  jest.clearAllMocks();
  getEvents.mockResolvedValue(events);
  getRegistrations.mockResolvedValue([{ id: "r1", eventId: "1", participantId: "p1" }]);
});

test("loads events and filters by category and search term", async () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><EventsPage /></MemoryRouter>);

  expect(await screen.findByRole("heading", { name: "UX para todos" })).toBeInTheDocument();
  expect(screen.getByText("19 cupos disponibles")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Categoría"), { target: { value: "seminario" } });
  expect(screen.queryByRole("heading", { name: "UX para todos" })).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Seminario de ciencias" })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Buscar evento"), { target: { value: "sin resultados" } });
  expect(screen.getByText("No encontramos eventos")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Ver todos los eventos" }));
  expect(screen.getByRole("heading", { name: "UX para todos" })).toBeInTheDocument();
});

test("confirms deletion before calling the API", async () => {
  window.confirm = jest.fn().mockReturnValue(true);
  deleteEvent.mockResolvedValue(undefined);
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><EventsPage /></MemoryRouter>);

  fireEvent.click(await screen.findByRole("button", { name: "Eliminar UX para todos" }));
  await waitFor(() => expect(deleteEvent).toHaveBeenCalledWith("1"));
  expect(window.confirm).toHaveBeenCalled();
});
