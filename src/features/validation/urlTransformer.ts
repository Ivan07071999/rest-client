export const resolveUrl = (template: string, vars: Record<string, string>) => {
  return template.replace(/\{\{(.*?)\}\}/g, (match, key) => {
    const trimmedKey = key.trim();

    return vars[trimmedKey] !== undefined ? vars[trimmedKey] : match;
  });
};
