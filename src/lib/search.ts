/**
 * Pagefind matches whole words, but Chinese is written without spaces, so the index separates its
 * characters. An invisible word joiner marks each added space for `joinChinese` to remove.
 */
export function splitChinese(html: string): string {
  // Links and emphasis can start or end in the middle of a Chinese phrase.
  const inline = String.raw`(?:</?(?:a|code|em|strong)\b[^>]*>)*`;
  const gap = new RegExp(String.raw`\p{Script=Han}(?=${inline}[^\s<])|[^\s>](?=${inline}\p{Script=Han})`, 'gu');
  return html.replace(gap, '$&\u2060 ');
}

/** Restores the text of a search result, in which Pagefind wraps each match in `<mark>`. */
export function joinChinese(text: string): string {
  return text.replace(/\u2060(<\/mark>)? ?/g, '$1');
}

/** Pagefind's query for what a visitor typed. Chinese alone is a phrase, so its characters must be adjacent. */
export function searchTerm(query: string): string {
  // Phones type curly quotes, but Pagefind only treats straight ones as an exact phrase.
  const text = query.trim().replace(/[“”]/g, '"');
  const words = text
    .replace(/\p{Script=Han}/gu, ' $& ')
    .replace(/\s+/g, ' ')
    .trim();
  return /^\p{Script=Han}{2,}$/u.test(text) ? `"${words}"` : words;
}
