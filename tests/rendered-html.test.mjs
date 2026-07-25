import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the photography home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Olga Kozlova Photography<\/title>/i);
  assert.match(html, /Stories, held/);
  assert.match(html, /Explore the stories/);
  assert.match(html, /href="\/portfolio"/);
  assert.match(html, /href="\/prices"/);
  assert.match(html, /href="\/contact"/);
});

test("server-renders every portfolio route", async () => {
  const routes = [
    ["/portfolio", /Your life is already art/],
    ["/prices", /Photography that becomes part of your history/],
    ["/contact", /Tell me what/],
  ];

  for (const [pathname, expectedCopy] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(await response.text(), expectedCopy, pathname);
  }
});
