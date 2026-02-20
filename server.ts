import { serve } from "bun";
import { join } from "path";

const PORT = process.env.PORT || 3000;
const BUILD_DIR = "./dist";

console.log(`Starting OpenClaw Docs server on http://localhost:${PORT}...`);

const server = serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let filePath = url.pathname;
    
    // Serve index.html for root
    if (filePath === "/" || filePath.startsWith("/docs")) {
      filePath = "/index.html";
    }

    // Try to serve the file from the dist directory
    const fullPath = join(BUILD_DIR, filePath);
    const file = Bun.file(fullPath);
    
    if (await file.exists()) {
      return new Response(file);
    }

    // Fallback to index.html for SPA routing
    const indexFile = Bun.file(join(BUILD_DIR, "index.html"));
    return new Response(indexFile);
  },
});

console.log(`Server listening on ${server.url}`);
