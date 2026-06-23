import test from "node:test";
import assert from "node:assert";
import http from "node:http";
import app from "../server.js";

test("GET /api/health returns ok", async () => {
  const server = app.listen(0);
  const { port } = server.address();

  const data = await new Promise((resolve, reject) => {
    http.get(`http://localhost:${port}/api/health`, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve(JSON.parse(body)));
    }).on("error", reject);
  });

  assert.strictEqual(data.status, "ok");
  server.close();
});
