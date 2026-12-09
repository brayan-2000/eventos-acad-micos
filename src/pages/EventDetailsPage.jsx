import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorAlert from "../components/ErrorAlert";
import LoadingState from "../components/LoadingState";
import { getEvent } from "../services/eventService";
import { getParticipants, getRegistrations, registerParticipant } from "../services/participantService";
import { formatEventDate, getApiErrorMessage } from "../utils/formatters";

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [participantId, setParticipantId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [eventData, participantData, registrationData] = await Promise.all([
        getEvent(eventId),
        getParticipants(),
        getRegistrations(eventId),
      ]);
      setEvent(eventData);
      setParticipants(participantData);
      setRegistrations(registrationData);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudo cargar la información del evento."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [eventId]);

  async function handleRegistration(eventSubmit) {
    eventSubmit.preventDefault();
    if (!participantId) {
      setError("Selecciona un participante para inscribirlo.");
      return;
    }
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      await registerParticipant(event.id, participantId, event.capacity);
      setParticipantId("");
      setNotice("La inscripción se registró correctamente.");
      await loadData();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudo completar la inscripción."));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingState label="Cargando evento..." />;
  if (!event) return <><ErrorAlert message={error || "No se encontró el evento."} /><Link to="/events">Volver a eventos</Link></>;

  const registeredIds = new Set(registrations.map((registration) => registration.participantId));
  const availableParticipants = participants.filter((participant) => !registeredIds.has(participant.id));
  const isFull = registrations.length >= Number(event.capacity);

  return (
    <>
      <Link to="/events" className="back-link">← Volver a eventos</Link>
      <ErrorAlert message={error} />
      {notice && <div className="alert alert-success" role="status">{notice}</div>}
      <section className="detail-hero mt-3">
        <span className={`event-tag event-tag-${event.type}`}>{event.type}</span>
        <h1 className="display-6 fw-bold mt-3">{event.title}</h1>
        <p className="lead text-secondary">{event.description}</p>
        <div className="detail-meta">
          <span>{formatEventDate(event.date)}</span>
          <span>{event.venue}</span>
          <span>{registrations.length} / {event.capacity} inscritos</span>
        </div>
        <Link className="btn btn-outline-primary mt-3" to={`/events/${event.id}/edit`}>Editar evento</Link>
      </section>

      <div className="row g-4 mt-2">
        <section className="col-lg-7">
          <div className="content-card">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h4 fw-bold mb-0">Personas inscritas</h2>
              <span className="badge text-bg-light">{registrations.length} participantes</span>
            </div>
            {registrations.length ? (
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead><tr><th>Participante</th><th>Correo</th><th>Rol</th></tr></thead>
                  <tbody>
                    {registrations.map((registration) => {
                      const participant = participants.find((item) => item.id === registration.participantId);
                      return participant ? (
                        <tr key={registration.id}>
                          <td className="fw-semibold">{participant.name}</td>
                          <td>{participant.email}</td>
                          <td className="text-capitalize">{participant.role}</td>
                        </tr>
                      ) : null;
                    })}
                  </tbody>
                </table>
              </div>
            ) : <p className="text-secondary mb-0">Aún no hay participantes inscritos.</p>}
          </div>
        </section>
        <section className="col-lg-5">
          <div className="content-card">
            <h2 className="h4 fw-bold">Inscribir participante</h2>
            {isFull ? <p className="text-secondary mb-0">Este evento ya alcanzó su cupo máximo.</p> : (
              availableParticipants.length ? (
                <form onSubmit={handleRegistration}>
                  <label className="form-label mt-2" htmlFor="participant-select">Participante registrado</label>
                  <select
                    className="form-select mb-3"
                    id="participant-select"
                    value={participantId}
                    onChange={(eventChange) => setParticipantId(eventChange.target.value)}
                    required
                  >
                    <option value="">Selecciona una persona</option>
                    {availableParticipants.map((participant) => (
                      <option key={participant.id} value={participant.id}>{participant.name} — {participant.code}</option>
                    ))}
                  </select>
                  <button className="btn btn-primary" type="submit" disabled={submitting}>
                    {submitting ? "Inscribiendo..." : "Confirmar inscripción"}
                  </button>
                </form>
              ) : <p className="text-secondary mb-0">Registra participantes desde la sección Participantes antes de inscribirlos.</p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
