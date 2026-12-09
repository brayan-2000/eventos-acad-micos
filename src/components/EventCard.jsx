import { Link } from "react-router-dom";
import UiIcon from "./UiIcon";
import { formatEventDate } from "../utils/formatters";

const typeLabels = {
  conferencia: "Conferencia",
  taller: "Taller",
  seminario: "Seminario",
};

const typeIcons = {
  conferencia: "microphone",
  taller: "layers",
  seminario: "users",
};

export default function EventCard({ event, registrationCount = 0, onDelete }) {
  const capacity = Math.max(Number(event.capacity) || 0, 0);
  const availableSeats = Math.max(capacity - registrationCount, 0);
  const occupancy = capacity ? Math.min((registrationCount / capacity) * 100, 100) : 100;

  return (
    <article className={`card event-card event-card-${event.type} h-100`}>
      <div className="event-card-banner">
        <div className="event-card-banner-top">
          <span className={`event-tag event-tag-${event.type}`}>
            {typeLabels[event.type] || event.type}
          </span>
          <span className="event-date-chip">
            <UiIcon name="calendar" />
            {new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "short" }).format(new Date(event.date))}
          </span>
        </div>
        <div className="event-card-art" aria-hidden="true">
          <span className="event-art-orbit event-art-orbit-one" />
          <span className="event-art-orbit event-art-orbit-two" />
          <span className="event-art-icon"><UiIcon name={typeIcons[event.type] || "calendar"} /></span>
        </div>
      </div>
      <div className="card-body d-flex flex-column p-4">
        <h2 className="h5 card-title">{event.title}</h2>
        <p className="text-secondary event-description flex-grow-1">{event.description}</p>
        <div className="event-meta">
          <div><UiIcon name="calendar" /> {formatEventDate(event.date)}</div>
          <div><UiIcon name="pin" /> {event.venue}</div>
          <div><UiIcon name="users" /> {registrationCount} inscritos</div>
        </div>
        <div className="seat-progress mt-3">
          <div className="d-flex justify-content-between gap-2 mb-2">
            <span className="seat-count">{availableSeats} cupos disponibles</span>
            <span className="seat-capacity">{registrationCount} de {capacity}</span>
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-label={`Ocupación del evento ${event.title}`}
            aria-valuenow={Math.round(occupancy)}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div className="progress-bar" style={{ width: `${occupancy}%` }} />
          </div>
        </div>
        <div className="d-flex gap-2 mt-4">
          <Link className="btn btn-primary flex-grow-1" to={`/events/${event.id}`}>
            Ver evento <span aria-hidden="true">→</span>
          </Link>
          <Link
            className="btn btn-light action-button"
            to={`/events/${event.id}/edit`}
            aria-label={`Editar ${event.title}`}
            title="Editar evento"
          >
            Editar
          </Link>
          <button
            className="btn btn-light action-button delete-action"
            type="button"
            onClick={() => onDelete(event)}
            aria-label={`Eliminar ${event.title}`}
            title="Eliminar evento"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
