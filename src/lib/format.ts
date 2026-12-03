/** "https://www.example.com/path/" -> "example.com/path", "mailto:a@b.c" -> "a@b.c" */
export function displayHref(href: string): string {
  return href
    .replace(/^mailto:/, "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
}
