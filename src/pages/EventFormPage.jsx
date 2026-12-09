import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ErrorAlert from "../components/ErrorAlert";
import EventForm from "../components/EventForm";
import LoadingState from "../components/LoadingState";
import { createEvent, getEvent, updateEvent } from "../services/eventService";
import { getApiErrorMessage } from "../utils/formatters";

export default function EventFormPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(Boolean(eventId));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!eventId) return;
    getEvent(eventId)
      .then(setEvent)
      .catch((requestError) => setError(getApiErrorMessage(requestError, "No se pudo cargar el evento.")))
      .finally(() => setLoading(false));
  }, [eventId]);

  async function handleSubmit(values) {
    setSubmitting(true);
    setError("");
    try {
      if (eventId) await updateEvent(eventId, values);
      else await createEvent(values);
      navigate("/events");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudo guardar el evento."));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingState label="Cargando evento..." />;

  return (
    <div className="form-page">
      <Link to="/events" className="back-link">← Volver a eventos</Link>
      <div className="form-card mt-3">
        <p className="eyebrow mb-2">{eventId ? "ACTUALIZAR" : "NUEVA ACTIVIDAD"}</p>
        <h1 className="h2 fw-bold mb-2">{eventId ? "Editar evento" : "Crear evento"}</h1>
        <p className="text-secondary mb-4">Completa los datos para publicar una actividad universitaria.</p>
        <ErrorAlert message={error} />
        <EventForm
          key={event?.id || "new"}
          initialValues={event || undefined}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      </div>
    </div>
  );
}
