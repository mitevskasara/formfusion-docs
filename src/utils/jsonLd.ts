/** Serializes structured data for a JSON-LD script tag, escaping `<` so the content can't close the tag. */
export const serializeJsonLd = (data: Record<string, unknown>) =>
    JSON.stringify(data).replace(/</g, '\\u003c');
