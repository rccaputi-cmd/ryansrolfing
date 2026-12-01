type JsonLdNode = Record<string, unknown>;

const SCHEMA_CONTEXT = "https://schema.org";

function isNode(value: unknown): value is JsonLdNode {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/**
 * Flatten page schema into @graph nodes and drop each node's own @context.
 * A top-level array is valid JSON-LD, but Safari reads every ld+json script
 * and calls root["@context"].toLowerCase(). An array has no @context, so that
 * throws (Clarity reports it as @context.tolowercase). One root object with a
 * string @context keeps the same entities and does not throw.
 */
export function collectGraphNodes(schema: unknown): JsonLdNode[] {
  if (Array.isArray(schema)) return schema.flatMap((item) => collectGraphNodes(item));
  if (!isNode(schema)) return [];
  if (Array.isArray(schema["@graph"])) return collectGraphNodes(schema["@graph"]);

  const node = { ...schema };
  delete node["@context"];
  return [node];
}

/** Single schema.org document. `<` is escaped so a value cannot close the script tag. */
export function jsonLdDocument(parts: unknown[]): string {
  const document = {
    "@context": SCHEMA_CONTEXT,
    "@graph": parts.flatMap((part) => collectGraphNodes(part)),
  };
  return JSON.stringify(document).replace(/</g, "\\u003c");
}
