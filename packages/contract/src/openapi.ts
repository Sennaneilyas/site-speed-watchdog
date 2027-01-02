import { stringify } from "yaml";
import { z } from "zod";
import { healthSchema } from "./health.js";

/** Every schema that appears in the API. Its `id` becomes its name in the document. */
const schemas = z.registry<{ id: string }>();
schemas.add(healthSchema, { id: "Health" });

const jsonContent = (id: string) => ({
  "application/json": { schema: { $ref: `#/components/schemas/${id}` } },
});

const paths = {
  "/health": {
    get: {
      operationId: "getHealth",
      summary: "Check the API and what it depends on",
      responses: {
        200: { description: "Everything is reachable", content: jsonContent("Health") },
        503: { description: "At least one dependency is down", content: jsonContent("Health") },
      },
    },
  },
};

function componentSchemas() {
  const generated = z.toJSONSchema(schemas, { uri: (id) => `#/components/schemas/${id}` });
  return Object.fromEntries(
    Object.entries(generated.schemas).map(([id, schema]) => {
      // OpenAPI names a schema by its key, so these would only repeat it
      const {
        $schema: _schema,
        $id: _id,
        id: _metaId,
        ...rest
      } = schema as Record<string, unknown>;
      return [id, rest];
    }),
  );
}

export function renderOpenApi(): string {
  const document = {
    openapi: "3.1.1",
    info: { title: "Site speed watchdog API", version: "0.0.0" },
    paths,
    components: { schemas: componentSchemas() },
  };
  return `# Generated from the Zod schemas by "pnpm openapi:generate". Do not edit.\n${stringify(document)}`;
}
