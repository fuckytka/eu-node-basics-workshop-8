const http = require("node:http");

const port = Number(process.argv[2]) || 3000;

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function sendText(res, statusCode, message) {
  res.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);

  if (req.method !== "POST" || url.pathname !== "/count") {
    sendText(res, 404, "Not Found");
    return;
  }

  let bytes = 0;
  let chunks = 0;

  req.on("data", (chunk) => {
    chunks += 1;
    bytes += chunk.length;
  });

  req.on("end", () => {
    sendJson(res, 200, { bytes, chunks });
  });

  req.on("error", () => {
    sendText(res, 500, "Internal Server Error");
  });
});

server.listen(port, "127.0.0.1");
