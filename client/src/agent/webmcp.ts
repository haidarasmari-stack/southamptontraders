import { directoryTools, ToolInputError } from "./directoryTools";

/**
 * WebMCP: lets an AI agent in the visitor's browser use the directory tools directly.
 * Browsers without it (most, today) are unaffected. The API is moving from
 * navigator.modelContext to document.modelContext, so either is accepted.
 */
type ModelContext = {
  registerTool: (tool: {
    name: string;
    title: string;
    description: string;
    inputSchema: object;
    annotations: { readOnlyHint: boolean };
    execute: (input?: Record<string, unknown>) => Promise<string>;
  }) => unknown;
};
type ModelContextHost = { modelContext?: ModelContext };

export function registerWebMcpTools(
  doc: ModelContextHost = document as ModelContextHost,
  nav: ModelContextHost = navigator as ModelContextHost,
) {
  const modelContext = doc.modelContext ?? nav.modelContext;
  if (typeof modelContext?.registerTool !== "function") return 0;
  let registered = 0;
  for (const { name, title, description, inputSchema, run } of directoryTools) {
    const failed = (error: unknown) => console.warn(`[WebMCP] ${name} was not registered.`, error);
    try {
      const result = modelContext.registerTool({
        name,
        title,
        description,
        inputSchema,
        annotations: { readOnlyHint: true },
        execute: async (input) => {
          try {
            return JSON.stringify(run(input ?? {}));
          } catch (error) {
            if (error instanceof ToolInputError) return `Error: ${error.message}`;
            throw error;
          }
        },
      });
      // Newer browsers return a promise; a rejection must not surface as a page error.
      Promise.resolve(result).catch(failed);
      registered += 1;
    } catch (error) {
      failed(error);
    }
  }
  return registered;
}
