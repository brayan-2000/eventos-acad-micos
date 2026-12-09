import { useState } from "react";

const emptyEvent = {
  title: "",
  description: "",
  type: "conferencia",
  date: "",
  venue: "",
  capacity: "",
};

export default function EventForm({ initialValues = emptyEvent, onSubmit, submitting }) {
  const [values, setValues] = useState({ ...emptyEvent, ...initialValues });
  const [validationMessage, setValidationMessage] = useState("");

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const capacity = Number(values.capacity);
    if (!Number.isInteger(capacity) || capacity < 1) {
      setValidationMessage("El cupo máximo debe ser un número entero mayor que cero.");
      return;
    }
    setValidationMessage("");
    await onSubmit({ ...values, capacity });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {validationMessage && <div className="alert alert-warning" role="alert">{validationMessage}</div>}
      <div className="mb-3">
        <label className="form-label" htmlFor="title">Nombre del evento</label>
        <input
          className="form-control"
          id="title"
          name="title"
          value={values.title}
          onChange={updateField}
          required
          maxLength={100}
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="description">Descripción</label>
        <textarea
          className="form-control"
          id="description"
          name="description"
          rows="4"
          value={values.description}
          onChange={updateField}
          required
          maxLength={1000}
        />
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="type">Categoría</label>
          <select className="form-select" id="type" name="type" value={values.type} onChange={updateField}>
            <option value="conferencia">Conferencia</option>
            <option value="taller">Taller</option>
            <option value="seminario">Seminario</option>
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor="date">Fecha y hora</label>
          <input
            className="form-control"
            id="date"
            name="date"
            type="datetime-local"
            value={values.date}
            onChange={updateField}
            required
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-7 mb-3">
          <label className="form-label" htmlFor="venue">Lugar</label>
          <input className="form-control" id="venue" name="venue" value={values.venue} onChange={updateField} required />
        </div>
        <div className="col-md-5 mb-3">
          <label className="form-label" htmlFor="capacity">Cupo máximo</label>
          <input
            className="form-control"
            id="capacity"
            name="capacity"
            type="number"
            min="1"
            step="any"
            value={values.capacity}
            onChange={updateField}
            required
          />
        </div>
      </div>
      <button className="btn btn-primary mt-2" type="submit" disabled={submitting}>
        {submitting ? "Guardando..." : "Guardar evento"}
      </button>
    </form>
  );
}
