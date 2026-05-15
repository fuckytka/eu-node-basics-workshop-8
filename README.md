# Practice 8 - Streams in Node.js

Solutions for `eu-node-basics-workshop`, Practice 8.

## Completed Exercises

| Workshop item | File | Description |
| --- | --- | --- |
| 8.1 | `stream_response.js` | Streams a local file to `GET /file?fileName=<name>` |
| 8.2 | `stream_upload.js` | Saves `POST /upload` body to `upload.txt` with a writable stream |
| 8.3 | `stream_transform.js` | Streams a file through an uppercase transform at `GET /upper?fileName=<name>` |
| 8.4 | `stream_counter.js` | Counts request body bytes and chunks at `POST /count` |
| 8.5 | `stream_errors.js` | Handles stream errors safely at `GET /missing-file?fileName=<name>` |

## Run

Each solution accepts a port as the first CLI argument:

```bash
node stream_response.js 3000
node stream_upload.js 3000
node stream_transform.js 3000
node stream_counter.js 3000
node stream_errors.js 3000
```

