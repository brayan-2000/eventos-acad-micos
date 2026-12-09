import { useState } from "react";

const initialValues = { name: "", email: "", role: "estudiante", code: "" };

export default function ParticipantForm({ onSubmit, submitting }) {
  const [values, setValues] = useState(initialValues);

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const saved = await onSubmit(values);
    if (saved !== false) setValues(initialValues);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label" htmlFor="participant-name">Nombre completo</label>
        <input className="form-control" id="participant-name" name="name" value={values.name} onChange={updateField} required />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="participant-email">Correo electrónico</label>
        <input className="form-control" id="participant-email" name="email" type="email" value={values.email} onChange={updateField} required />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="participant-role">Rol</label>
        <select className="form-select" id="participant-role" name="role" value={values.role} onChange={updateField}>
          <option value="estudiante">Estudiante</option>
          <option value="docente">Docente</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="participant-code">Código / DNI</label>
        <input className="form-control" id="participant-code" name="code" value={values.code} onChange={updateField} required />
      </div>
      <button className="btn btn-primary w-100" type="submit" disabled={submitting}>
        {submitting ? "Registrando..." : "Registrar participante"}
      </button>
    </form>
  );
}
