import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import EventCard from "../components/EventCard";

const event = {
  id: "evt-1",
  title: "Jornada de investigación",
  description: "Conoce proyectos interdisciplinarios.",
  type: "seminario",
  date: "2027-02-05T11:00",
  venue: "Auditorio",
  capacity: 30,
};

test("renders event information and available seats", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <EventCard event={event} registrationCount={8} onDelete={jest.fn()} />
    </MemoryRouter>,
  );

  expect(screen.getByRole("heading", { name: event.title })).toBeInTheDocument();
  expect(screen.getByText("22 cupos disponibles")).toBeInTheDocument();
  expect(screen.getByText("Seminario")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ver evento" })).toHaveAttribute("href", "/events/evt-1");
});
