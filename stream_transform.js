const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { Transform } = require("node:stream");

const port = Number(process.argv[2]) || 3000;

function sendText(res, statusCode, message) {
  res.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

function createUppercaseTransform() {
  return new Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);

  if (req.method !== "GET" || url.pathname !== "/upper") {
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
  const uppercase = createUppercaseTransform();

  readStream.once("error", () => {
    if (!res.headersSent) {
      sendText(res, 400, "Bad Request");
    } else {
      res.destroy();
    }
  });

  uppercase.once("error", () => {
    if (!res.headersSent) {
      sendText(res, 500, "Internal Server Error");
    } else {
      res.destroy();
    }
  });

  readStream.once("open", () => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    readStream.pipe(uppercase).pipe(res);
  });
});

server.listen(port, "127.0.0.1");
