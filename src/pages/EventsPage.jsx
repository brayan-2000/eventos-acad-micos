import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ErrorAlert from "../components/ErrorAlert";
import EventCard from "../components/EventCard";
import LoadingState from "../components/LoadingState";
import UiIcon from "../components/UiIcon";
import { deleteEvent, getEvents } from "../services/eventService";
import { getRegistrations } from "../services/participantService";
import { getApiErrorMessage } from "../utils/formatters";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todos");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(eventData);
      setRegistrations(registrationData);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudieron cargar los eventos."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es");
    return events.filter((event) => {
      const matchesSearch = `${event.title} ${event.description}`.toLocaleLowerCase("es").includes(query);
      return matchesSearch && (category === "todos" || event.type === category);
    });
  }, [events, search, category]);

  const upcomingEvents = events.filter((event) => new Date(event.date) >= new Date()).length;

  function clearFilters() {
    setSearch("");
    setCategory("todos");
  }

  async function handleDelete(event) {
    if (!window.confirm(`¿Eliminar el evento "${event.title}"? También se eliminarán sus inscripciones.`)) return;
    try {
      await deleteEvent(event.id);
      await loadData();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "No se pudo eliminar el evento."));
    }
  }

  return (
    <>
      <section className="events-hero mb-4">
        <div className="events-hero-content">
          <p className="eyebrow mb-2">CAMPUS · AGENDA UNIVERSITARIA</p>
          <h1 className="display-5 fw-bold mb-2">Eventos académicos</h1>
          <p className="mb-0">Ideas que conectan. Experiencias que inspiran.</p>
          <Link className="btn btn-light hero-action mt-4" to="/events/new">
            <span aria-hidden="true">+</span> Crear evento
          </Link>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <div className="hero-illustration-ring hero-ring-one" />
          <div className="hero-illustration-ring hero-ring-two" />
          <div className="hero-illustration-card"><UiIcon name="calendar" /></div>
          <span className="hero-spark hero-spark-one">✦</span>
          <span className="hero-spark hero-spark-two">✦</span>
        </div>
      </section>

      {!loading && (
        <section className="stats-grid mb-4" aria-label="Resumen de eventos">
          <article className="stat-card">
            <span className="stat-icon stat-icon-blue"><UiIcon name="calendar" /></span>
            <div><span className="stat-label">Eventos publicados</span><strong>{events.length}</strong></div>
          </article>
          <article className="stat-card">
            <span className="stat-icon stat-icon-gold"><UiIcon name="layers" /></span>
            <div><span className="stat-label">Próximos eventos</span><strong>{upcomingEvents}</strong></div>
          </article>
          <article className="stat-card">
            <span className="stat-icon stat-icon-green"><UiIcon name="users" /></span>
            <div><span className="stat-label">Inscripciones</span><strong>{registrations.length}</strong></div>
          </article>
        </section>
      )}

      <section className="filter-panel mb-4" aria-label="Filtros de eventos">
        <div className="filter-heading">
          <div>
            <h2 className="h5 fw-bold mb-1">Encuentra tu evento</h2>
            <p className="small text-secondary mb-0">Explora por nombre, descripción o categoría.</p>
          </div>
          {(search || category !== "todos") && (
            <button type="button" className="btn btn-sm btn-link clear-filters" onClick={clearFilters}>
              Limpiar filtros
            </button>
          )}
        </div>
        <div className="row g-3 mt-1">
          <div className="col-md-7">
            <label className="visually-hidden" htmlFor="event-search">Buscar evento</label>
            <div className="input-icon-wrap">
              <UiIcon name="search" />
              <input
                className="form-control"
                id="event-search"
                placeholder="Busca por nombre o descripción"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>
          <div className="col-md-5">
            <label className="visually-hidden" htmlFor="event-category">Categoría</label>
            <select className="form-select" id="event-category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="todos">Todas las categorías</option>
              <option value="conferencia">Conferencia</option>
              <option value="taller">Taller</option>
              <option value="seminario">Seminario</option>
            </select>
          </div>
        </div>
        <div className="filter-result-count mt-3">
          Mostrando <strong>{filteredEvents.length}</strong> de <strong>{events.length}</strong> eventos
        </div>
      </section>

      <ErrorAlert message={error} />
      {loading ? <LoadingState label="Cargando eventos..." /> : (
        filteredEvents.length ? (
          <div className="row g-4">
            {filteredEvents.map((event) => (
              <div className="col-lg-6" key={event.id}>
                <EventCard
                  event={event}
                  registrationCount={registrations.filter((registration) => registration.eventId === event.id).length}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state-icon"><UiIcon name="search" /></span>
            <h2 className="h5">No encontramos eventos</h2>
            <p className="text-secondary mb-0">Prueba con otro término o cambia la categoría seleccionada.</p>
            {(search || category !== "todos") && (
              <button type="button" className="btn btn-outline-primary mt-3" onClick={clearFilters}>
                Ver todos los eventos
              </button>
            )}
          </div>
        )
      )}
    </>
  );
}
