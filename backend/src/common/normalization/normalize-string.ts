const collapseWhitespace = (value: string) => value.trim().replace(/\s+/g, ' ');

export const normalizeDisplayString = (value: string) => collapseWhitespace(value);

export const normalizeLookupString = (value: string) => collapseWhitespace(value).toLowerCase();
