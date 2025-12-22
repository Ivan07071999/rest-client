export function isValidJsonString(str: string) {
  try {
    JSON.parse(str);
  } catch (err: unknown) {
    if (err instanceof Error) return false;
  }
  return true;
}
