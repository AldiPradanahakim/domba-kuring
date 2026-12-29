export const isSafeUrl = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const sanitizeText = (value, maxLength = 120) =>
  String(value ?? "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);

export const safeExternalLinkProps = (url) =>
  isSafeUrl(url)
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : {};
