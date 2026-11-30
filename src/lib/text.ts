/** Convierte texto en un identificador simple: "At the Gates" -> "at-the-gates". */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Versión sin tildes, mayúsculas, espacios ni símbolos, ideal para comparar. */
export function normalizeName(value: string): string {
  return slugify(value).replace(/-/g, "");
}

/** Igual que normalizeName, pero ignora lo que va entre paréntesis o corchetes
 *  ("Paranoid (Remastered)" -> "paranoid"). */
export function normalizeTitle(value: string): string {
  return normalizeName(value.replace(/\(.*?\)|\[.*?\]/g, " "));
}
