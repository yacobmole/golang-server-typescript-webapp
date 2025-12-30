export const API_BASE_URL = "http://localhost:8011";

export function buildEndpoint<
  T extends string,
  P extends Record<string, string | number>,
>(template: T, params: P): string {
  const replaced = template.replace(/\{(\w+)\}/g, (_, key) => {
    const value = params[key];
    if (value == null) {
      throw new Error(`Missing path param: ${key}`);
    }
    return encodeURIComponent(String(value));
  });

  return `${API_BASE_URL}${replaced}`;
}
