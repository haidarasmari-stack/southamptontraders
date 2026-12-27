/**
 * A small read-only MCP server at /mcp (Streamable HTTP, JSON responses, no sessions, no sign-in),
 * and the server card that advertises it. It answers both current clients (2026-07-28, which send
 * their version with every request) and older ones that start with `initialize`.
 */
import { directoryTools, DIRECTORY_NOTE, getDirectoryTool, ToolInputError } from "../client/src/agent/directoryTools";

const ORIGIN = "https://southamptontraders.co.uk";
export const MCP_PATH = "/mcp";
export const SERVER_CARD_PATHS = ["/.well-known/mcp/server-card.json", `${MCP_PATH}/server-card`];

const MODERN_VERSION = "2026-07-28";
const LEGACY_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const SUPPORTED_VERSIONS = [MODERN_VERSION, ...LEGACY_VERSIONS];
const MAX_BODY_BYTES = 16_384;
const LIST_TTL_MS = 3_600_000;

const serverInfo = { name: "southampton-traders", title: "Southampton Traders", version: "1.0.0" };
const capabilities = { tools: {} };
const instructions = `Search a directory of builders and trades in Southampton and nearby Hampshire. Start with search_directory; use list_trades_and_areas if a trade or area is not recognised. ${DIRECTORY_NOTE}`;

/**
 * Follows the final server card format (SEP-2127). serverInfo, transport and capabilities are kept
 * from the earlier draft (SEP-1649), because tools that look in /.well-known/mcp/ still expect them.
 */
export const serverCard = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "uk.co.southamptontraders/directory",
  title: serverInfo.title,
  version: serverInfo.version,
  description: "Search builders and local trades in Southampton and nearby Hampshire.",
  websiteUrl: `${ORIGIN}/`,
  remotes: [{ type: "streamable-http", url: `${ORIGIN}${MCP_PATH}`, supportedProtocolVersions: SUPPORTED_VERSIONS }],
  serverInfo,
  transport: { type: "streamable-http", endpoint: `${ORIGIN}${MCP_PATH}` },
  capabilities,
};

// Public, read-only and without cookies or sign-in, so any website's agent may call it.
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-method, mcp-name, mcp-session-id",
  "access-control-max-age": "86400",
};

const reply = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS, ...headers } });

export function serverCardResponse(request: Request) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { ...CORS, allow: "GET, HEAD, OPTIONS" } });
  return reply(serverCard, 200, { "cache-control": "public, max-age=3600" });
}

type Id = string | number | null;
type Message = { jsonrpc?: unknown; id?: Id; method?: unknown; params?: Record<string, unknown> };

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const failure = (id: Id, code: number, message: string, status: number, data?: unknown) =>
  reply({ jsonrpc: "2.0", id, error: { code, message, ...(data ? { data } : {}) } }, status);

/** Header values that are not plain ASCII arrive as "=?base64?...?=". */
function decodeHeader(value: string | null) {
  const encoded = value?.match(/^=\?base64\?(.*)\?=$/)?.[1];
  if (encoded === undefined) return value;
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0)));
  } catch {
    return null;
  }
}

function callTool(params: Record<string, unknown>) {
  const tool = getDirectoryTool(params.name)!;
  try {
    const data = tool.run(isObject(params.arguments) ? params.arguments : {});
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data, isError: false };
  } catch (error) {
    // Input the agent can correct goes back as a tool result, so that it can try again.
    if (error instanceof ToolInputError) return { content: [{ type: "text", text: error.message }], isError: true };
    throw error;
  }
}

const toolList = directoryTools.map(({ name, title, description, inputSchema }) => ({
  name, title, description, inputSchema, annotations: { readOnlyHint: true, openWorldHint: false },
}));

export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { ...CORS, allow: "POST, OPTIONS" } });

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return failure(null, -32600, "Request too large.", 413);
  let message: Message;
  try {
    message = JSON.parse(text);
  } catch {
    return failure(null, -32700, "Parse error.", 400);
  }
  if (!isObject(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return failure(null, -32600, "Send one JSON-RPC 2.0 request.", 400);
  }
  const { method } = message;
  // Notifications have no id and get no answer.
  if (message.id === undefined || message.id === null) return new Response(null, { status: 202, headers: CORS });
  const id = message.id;
  const params = isObject(message.params) ? message.params : {};

  const headerVersion = request.headers.get("mcp-protocol-version");
  const meta = isObject(params._meta) ? params._meta : {};
  const metaVersion = meta["io.modelcontextprotocol/protocolVersion"];

  // `initialize` carries its own version, which is negotiated below.
  const requested = method === "initialize" ? undefined : metaVersion ?? headerVersion ?? undefined;
  if (requested !== undefined && !SUPPORTED_VERSIONS.includes(String(requested))) {
    return failure(id, -32022, "Unsupported protocol version", 400, { supported: SUPPORTED_VERSIONS, requested });
  }
  const modern = method !== "initialize" && (metaVersion !== undefined || headerVersion === MODERN_VERSION);

  if (modern) {
    const expected: Array<[string, string | null, unknown]> = [
      ["MCP-Protocol-Version", headerVersion, metaVersion],
      ["Mcp-Method", request.headers.get("mcp-method"), method],
      ...(method === "tools/call" ? [["Mcp-Name", decodeHeader(request.headers.get("mcp-name")), params.name] as [string, string | null, unknown]] : []),
    ];
    for (const [name, header, body] of expected) {
      if (header === null || header !== body) return failure(id, -32020, `Header mismatch: ${name} is missing or does not match the request body`, 400);
    }
  }

  const success = (result: Record<string, unknown>, cacheable = false) => reply({
    jsonrpc: "2.0",
    id,
    result: modern
      ? { resultType: "complete", ...result, ...(cacheable ? { ttlMs: LIST_TTL_MS, cacheScope: "public" } : {}), _meta: { "io.modelcontextprotocol/serverInfo": serverInfo } }
      : result,
  });

  if (method === "tools/list") return success({ tools: toolList }, true);
  if (method === "tools/call") {
    if (!getDirectoryTool(params.name)) return failure(id, -32602, `Unknown tool: ${String(params.name)}`, 200);
    return success(callTool(params));
  }
  if (modern && method === "server/discover") return success({ supportedVersions: SUPPORTED_VERSIONS, capabilities, instructions }, true);
  if (!modern && method === "ping") return success({});
  if (!modern && method === "initialize") {
    const protocolVersion = LEGACY_VERSIONS.includes(String(params.protocolVersion)) ? params.protocolVersion : LEGACY_VERSIONS[0];
    return success({ protocolVersion, capabilities, serverInfo, instructions });
  }
  return failure(id, -32601, `Method not found: ${method}`, modern ? 404 : 200);
}
