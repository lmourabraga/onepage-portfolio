const NAMED_HTML_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&apos;": "'",
  "&#039;": "'",
  "&nbsp;": " ",
  "&ndash;": "–",
  "&mdash;": "—",
  "&lsquo;": "‘",
  "&rsquo;": "’",
  "&ldquo;": "“",
  "&rdquo;": "”",
  "&hellip;": "…",
  "&bull;": "•",
  "&copy;": "©",
  "&reg;": "®",
  "&trade;": "™",
  "&euro;": "€",
  "&pound;": "£",
  "&yen;": "¥",
  "&cent;": "¢",
};

const ENTITY_PATTERN = /&(?:#(\d+)|#x([0-9a-fA-F]+)|([a-zA-Z][a-zA-Z0-9]+));/g;

const decodeSinglePass = (input: string): string =>
  input.replace(
    ENTITY_PATTERN,
    (fullMatch, decDigits?: string, hexDigits?: string) => {
      if (decDigits !== undefined) {
        const codePoint = Number.parseInt(decDigits, 10);
        if (codePoint === 160) return " ";
        if (codePoint > 0 && codePoint <= 0x10ffff) {
          try {
            return String.fromCodePoint(codePoint);
          } catch {
            return fullMatch;
          }
        }
        return fullMatch;
      }

      if (hexDigits !== undefined) {
        const codePoint = Number.parseInt(hexDigits, 16);
        if (codePoint === 0xa0) return " ";
        if (codePoint > 0 && codePoint <= 0x10ffff) {
          try {
            return String.fromCodePoint(codePoint);
          } catch {
            return fullMatch;
          }
        }
        return fullMatch;
      }

      const lower = fullMatch.toLowerCase();
      if (lower in NAMED_HTML_ENTITIES) {
        return NAMED_HTML_ENTITIES[lower];
      }

      if (typeof document !== "undefined") {
        const textarea = document.createElement("textarea");
        textarea.innerHTML = fullMatch;
        return textarea.value;
      }

      return fullMatch;
    },
  );

/**
 * Decodes HTML numeric (`&#038;`, `&#8217;`, `&#x26;`) and named (`&amp;`, `&quot;`, `&rsquo;`)
 * entities into plain UTF-8 characters so CMS/JSON strings render cleanly in React text nodes.
 */
export const decodeHtmlEntities = (value: string): string => {
  if (!value || !value.includes("&")) {
    return value;
  }

  let decoded = decodeSinglePass(value);
  if (decoded !== value && decoded.includes("&")) {
    decoded = decodeSinglePass(decoded);
  }

  return decoded.replace(/\u00A0/g, " ");
};
