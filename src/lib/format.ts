/** "https://www.example.com/path/" -> "example.com/path", "mailto:a@b.c" -> "a@b.c" */
export function displayHref(href: string): string {
  return href
    .replace(/^mailto:/, "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
}

/** Amazon Brasil search for a product. A search survives listing changes; add `&tag=` for affiliates. */
export function amazonSearch(query: string): string {
  return `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}`;
}
