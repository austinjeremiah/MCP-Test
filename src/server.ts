import { McpServer,ResourceTemplate }  from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { error } from "console";
import { text } from "stream/consumers";
import { z } from "zod";

const server = new McpServer({
    name : "my-mcp-server",
    version : "0.1.0",
});

server.registerTool(
  "add",
  {
    title: "Add Numbers",
    description: "Adds two numbers together",
    inputSchema: { 
      a: z.number().describe("First number"),
      b: z.number().describe("Second number")
    }
  },
  async ({ a, b }) => ({
    content: [{
      type: "text",
      text: `The result of ${a} + ${b} = ${a + b}`
    }]
  })
);

//resource add

server.registerResource(
  "welcome",
  "welcome://message",
  {
    title: "Welcome Message",
    description: "A welcome message for users"
  },
  async (uri) => ({
    contents: [{
      uri: uri.href,
      text: "Welcome to my first MCP server! This AI can now add numbers and read this message."
    }]
  })
);

server.registerPrompt(
    "greet-user",
    {
        title: "Greet user",
        description:  "Generate a personalized greeting",
        argsSchema:{
            name: z.string().describe("The name of the user to greet")
        }

    },
   ({name}) => ({   
    messages:[{
        role:"assistant",
        content:{
            type: "text",
            text: `Hello, ${name}! Welcome to Adding numbers mcp by Austin`

        }
    }]

   })
);

async function main (){
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.log("Mcp server is running....");

}


main().catch((error) => {
    console.error("Error starting MCP server:", error);
    process.exit(1);
});