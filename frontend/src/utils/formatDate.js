// Formats an ISO date string like a library due-date stamp: "JUL 30 2026, 4:12 PM"
export const stampDate = (isoString) => {
  const date = new Date(isoString);
  const datePart = date
    .toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    .toUpperCase();
  const timePart = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return `${datePart} · ${timePart}`;
};
