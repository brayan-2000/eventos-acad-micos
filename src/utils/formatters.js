export function formatEventDate(value) {
  if (!value) return "Fecha por confirmar";
  return new Intl.DateTimeFormat("es-PE", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(value));
}

export function getApiErrorMessage(error, fallback) {
  return error?.response?.data?.message || error?.message || fallback;
}
