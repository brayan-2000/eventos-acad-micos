import { NavLink, Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark app-navbar">
        <div className="container app-container">
          <NavLink className="navbar-brand fw-bold" to="/events">
            <span className="brand-mark" aria-hidden="true">C</span>
            CampusEventos
          </NavLink>
          <div className="navbar-nav ms-auto flex-row gap-2">
            <NavLink className="nav-link" to="/events">
              Eventos
            </NavLink>
            <NavLink className="nav-link" to="/participants">
              Participantes
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="container app-container py-5">
        <Outlet />
      </main>
      <footer className="app-footer">
        <div className="container app-container">
          Plataforma de gestión de eventos académicos universitarios
        </div>
      </footer>
    </>
  );
}
