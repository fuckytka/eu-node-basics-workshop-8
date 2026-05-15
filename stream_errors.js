const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const port = Number(process.argv[2]) || 3000;

function sendText(res, statusCode, message) {
  res.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);

  if (req.method !== "GET" || url.pathname !== "/missing-file") {
    sendText(res, 404, "Not Found");
    return;
  }

  const fileName = url.searchParams.get("fileName");
  if (!fileName) {
    sendText(res, 400, "Bad Request");
    return;
  }

  const filePath = path.resolve(process.cwd(), fileName);
  const readStream = fs.createReadStream(filePath);

  readStream.once("error", () => {
    if (!res.headersSent) {
      sendText(res, 500, "Internal Server Error");
    } else {
      res.destroy();
    }
  });

  readStream.once("open", () => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    readStream.pipe(res);
  });
});

server.listen(port, "127.0.0.1");
