export function cleanUserText(value: string | null | undefined): string {
  if (!value) return "";
  return value
    .replace(/\bTODO\(pratheeksha\)[^]*$/gi, "")
    .replace(/\bTODO:\s*[^]*$/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function hasOwnerTodo(value: string | null | undefined): boolean {
  return Boolean(value && /\b(?:TODO\(pratheeksha\)|TODO:)/i.test(value));
}
