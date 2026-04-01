 import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { chromium } from "playwright";

const server = new Server({
  name: "playwright-mcp",
  version: "1.0.0",
});

let browser: any;
let page: any;

async function init() {
  if (!browser) {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
  }
}

// ✅ Define tools PROPERLY
server.setRequestHandler("tools/list", async () => {
  return {
    tools: [
      {
        name: "open_url",
        description: "Open a URL in browser",
        inputSchema: {
          type: "object",
          properties: {
            url: { type: "string" }
          },
          required: ["url"]
        }
      },
      {
        name: "fill",
        description: "Fill input field",
        inputSchema: {
          type: "object",
          properties: {
            selector: { type: "string" },
            value: { type: "string" }
          },
          required: ["selector", "value"]
        }
      },
      {
        name: "click",
        description: "Click an element",
        inputSchema: {
          type: "object",
          properties: {
            selector: { type: "string" }
          },
          required: ["selector"]
        }
      }
    ]
  };
});

// ✅ Handle tool execution
server.setRequestHandler("tools/call", async (req) => {
  const { name, arguments: args } = req.params;

  await init();

  if (name === "open_url") {
    await page.goto(args.url);
    return { content: [{ type: "text", text: "Opened URL" }] };
  }

  if (name === "fill") {
    await page.fill(args.selector, args.value);
    return { content: [{ type: "text", text: "Filled field" }] };
  }

  if (name === "click") {
    await page.click(args.selector);
    return { content: [{ type: "text", text: "Clicked element" }] };
  }

  return { content: [{ type: "text", text: "Unknown action" }] };
});

// start server
async function startServer() {
  const transport = new StdioTransport();
  await server.connect(transport);
}

startServer();