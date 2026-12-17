import { createMcpServer } from "@/lib/mcp/server";
import { createCloudStore } from "@/lib/mcp/cloud-store";
import { bearerToken, verifyApiToken } from "@/lib/mcp/token";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

export const runtime = "nodejs";
export const maxDuration = 60;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, Mcp-Session-Id, MCP-Protocol-Version",
  "Access-Control-Allow-Methods": "POST, GET, DELETE, OPTIONS",
};

function rpcError(message: string, status: number) {
  return Response.json(
    { jsonrpc: "2.0", id: null, error: { code: -32001, message } },
    { status, headers: CORS },
  );
}

async function authorize(request: Request) {
  const token = bearerToken(request);
  if (!token) {
    return {
      error: rpcError(
        "Missing authorization. Send 'Authorization: Bearer <token>' with a token from /settings/tokens.",
        401,
      ),
    };
  }

  const auth = await verifyApiToken(token);
  if (!auth) {
    return {
      error: rpcError("That token is not valid. Create a new one at /settings/tokens.", 401),
    };
  }

  const store = createCloudStore(auth.userId);
  if (!store) {
    return {
      error: rpcError(
        "The HTTP MCP server needs SUPABASE_SERVICE_ROLE_KEY. Use the stdio server, or add the key to the deployment.",
        503,
      ),
    };
  }

  return { store };
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function POST(request: Request) {
  const result = await authorize(request);
  if ("error" in result) return result.error;

  const baseUrl = new URL(request.url).origin;
  const server = createMcpServer({ store: result.store, baseUrl });
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  await server.connect(transport);
  const response = await transport.handleRequest(request);

  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(CORS)) headers.set(key, value);
  return new Response(response.body, { status: response.status, headers });
}

export function GET() {
  return rpcError("This MCP endpoint uses POST for JSON-RPC. Streaming GET is not enabled.", 405);
}

export function DELETE() {
  return rpcError("Stateless server: there is no session to delete.", 405);
}
