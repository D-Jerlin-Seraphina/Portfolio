import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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

test("server-renders the completed portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>D Jerlin Seraphina \| Machine Learning &amp; Software Engineer<\/title>/i,
  );
  assert.match(html, /I build/);
  assert.match(html, /D Jerlin Seraphina/);
  assert.match(html, /Evidence of how I think, build and ship/);
  assert.match(html, /Jerlin-Seraphina-Resume\.docx/);
  assert.doesNotMatch(html, /D\. Jerlin Seraphina/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("keeps the desktop layout centered and restrained", async () => {
  const [css, page, layout] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(
    css,
    /\.wrap\{width:min\(1360px,calc\(100% - clamp\(72px,8vw,144px\)\)\)/,
  );
  assert.match(css, /\.hero h1\{[^}]*font-size:clamp\(50px,4\.75vw,78px\)/);
  assert.match(css, /\.portraitColumn\{width:100%;max-width:480px/);
  assert.match(css, /\.about h2\{font-size:clamp\(38px,3\.5vw,56px\)/);
  assert.doesNotMatch(page, /D\. Jerlin Seraphina/);
  assert.doesNotMatch(layout, /D\. Jerlin Seraphina/);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
