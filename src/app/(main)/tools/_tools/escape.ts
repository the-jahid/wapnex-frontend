/** Text made safe to put inside HTML or SVG, in an element or a double-quoted attribute. */
export function escapeMarkup(text: string) {
  return text
    // Control characters are not allowed in SVG at all.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
