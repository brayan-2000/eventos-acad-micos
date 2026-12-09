import { useEffect, useState } from "react";
import ErrorAlert from "../components/ErrorAlert";
import ParticipantForm from "../components/ParticipantForm";
import LoadingState from "../components/LoadingState";
import { createParticipant, getParticipants } from "../services/participantService";
import { getApiErrorMessage } from "../utils/formatters";

export default function ParticipantsPage() {
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadParticipants() {
    setLoading(true);
    try {
      setParticipants(await getParticipants());
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudieron cargar los participantes."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadParticipants();
  }, []);

  async function handleCreate(values) {
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      const duplicate = participants.some(
        (participant) =>
          participant.email.toLocaleLowerCase() === values.email.trim().toLocaleLowerCase() ||
          participant.code.toLocaleLowerCase() === values.code.trim().toLocaleLowerCase(),
      );
      if (duplicate) throw new Error("Ya existe un participante con ese correo o código/DNI.");
      await createParticipant({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        code: values.code.trim(),
      });
      setNotice("El participante fue registrado correctamente.");
      await loadParticipants();
      return true;
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudo registrar el participante."));
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="page-heading mb-4">
        <p className="eyebrow mb-2">COMUNIDAD UNIVERSITARIA</p>
        <h1 className="display-6 fw-bold mb-2">Participantes</h1>
        <p className="text-secondary mb-0">Registra estudiantes y docentes para gestionar sus inscripciones.</p>
      </div>
      <ErrorAlert message={error} />
      {notice && <div className="alert alert-success" role="status">{notice}</div>}
      <div className="row g-4">
        <section className="col-lg-5">
          <div className="content-card">
            <h2 className="h4 fw-bold mb-3">Nuevo participante</h2>
            <ParticipantForm onSubmit={handleCreate} submitting={submitting} />
          </div>
        </section>
        <section className="col-lg-7">
          <div className="content-card">
            <h2 className="h4 fw-bold mb-3">Directorio</h2>
            {loading ? <LoadingState label="Cargando participantes..." /> : (
              participants.length ? (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Código / DNI</th></tr></thead>
                    <tbody>
                      {participants.map((participant) => (
                        <tr key={participant.id}>
                          <td className="fw-semibold">{participant.name}</td>
                          <td>{participant.email}</td>
                          <td className="text-capitalize">{participant.role}</td>
                          <td>{participant.code}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <p className="text-secondary mb-0">Aún no hay participantes registrados.</p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
