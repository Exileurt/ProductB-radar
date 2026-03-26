export function normalizeDate(date: string) {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const normalizeDate = new Date(date ?? "").toLocaleDateString(
    "en-US",
    options,
  );
  return normalizeDate;
}
