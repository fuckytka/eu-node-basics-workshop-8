const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { pipeline } = require("node:stream");

const port = Number(process.argv[2]) || 3000;

function sendText(res, statusCode, message) {
  res.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);

  if (req.method !== "POST" || url.pathname !== "/upload") {
    sendText(res, 404, "Not Found");
    return;
  }

  const outputPath = path.join(process.cwd(), "upload.txt");
  const writeStream = fs.createWriteStream(outputPath);

  pipeline(req, writeStream, (err) => {
    if (err) {
      sendText(res, 500, "Internal Server Error");
      return;
    }

    sendText(res, 200, "OK");
  });
});

server.listen(port, "127.0.0.1");
