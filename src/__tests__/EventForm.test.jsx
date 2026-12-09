import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import EventForm from "../components/EventForm";

test("submits valid event data with numeric capacity", async () => {
  const onSubmit = jest.fn();
  render(<EventForm onSubmit={onSubmit} submitting={false} />);

  fireEvent.change(screen.getByLabelText("Nombre del evento"), { target: { value: "Encuentro académico" } });
  fireEvent.change(screen.getByLabelText("Descripción"), { target: { value: "Descripción del evento" } });
  fireEvent.change(screen.getByLabelText("Fecha y hora"), { target: { value: "2027-04-12T10:00" } });
  fireEvent.change(screen.getByLabelText("Lugar"), { target: { value: "Aula magna" } });
  fireEvent.change(screen.getByLabelText("Cupo máximo"), { target: { value: "45" } });
  fireEvent.click(screen.getByRole("button", { name: "Guardar evento" }));

  await waitFor(() => expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
    title: "Encuentro académico",
    capacity: 45,
    type: "conferencia",
  })));
});

test("rejects a non-positive or fractional capacity", async () => {
  const onSubmit = jest.fn();
  render(<EventForm onSubmit={onSubmit} submitting={false} />);
  fireEvent.change(screen.getByLabelText("Cupo máximo"), { target: { value: "1.5" } });
  fireEvent.click(screen.getByRole("button", { name: "Guardar evento" }));

  expect(await screen.findByRole("alert")).toHaveTextContent("número entero mayor que cero");
  expect(onSubmit).not.toHaveBeenCalled();
});
