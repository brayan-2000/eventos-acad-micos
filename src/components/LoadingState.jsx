export default function LoadingState({ label = "Cargando información..." }) {
  return (
    <div className="text-center py-5" role="status">
      <span className="spinner-border spinner-border-sm text-primary me-2" aria-hidden="true" />
      {label}
    </div>
  );
}
