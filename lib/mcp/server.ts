import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { runTool, toolDefinitions, type ToolContext } from "@/lib/mcp/tools";

const VERSION = "1.0.0";

/**
 * One MCP server bound to one store. The HTTP route makes a server per
 * request (stateless), the stdio entry point makes one for the process.
 */
export function createMcpServer(context: ToolContext): Server {
  const server = new Server(
    { name: "remix-studio", version: VERSION },
    {
      instructions:
        "Remix Studio studies real websites and rebuilds them for your brand. " +
        "Start with list_templates, read one with get_template, then create_brand_kit " +
        "and create_remix. Every tool returns JSON as text.",
      capabilities: { tools: {} },
    },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: toolDefinitions.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
    })),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
      const result = await runTool(
        request.params.name,
        request.params.arguments ?? {},
        context,
      );
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text" as const,
            text: error instanceof Error ? error.message : "The tool failed.",
          },
        ],
        isError: true,
      };
    }
  });

  return server;
}
