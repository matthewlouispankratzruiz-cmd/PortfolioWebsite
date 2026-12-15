import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { projects } from "../src/projects.js";
const read = (f) => readFile("dist/" + f, "utf8");
test("Donate links to the Pink Robotics creator page", async () => {
  assert.ok((await read("index.html")).includes('href="/donate/"'));
  const html = await read("donate/index.html");
  assert.ok(html.includes('href="https://buymeacoffee.com/pinkrobotics"'));
  assert.ok(html.includes("Matthew Pankratz-Ruiz"));
});
for (const p of projects)
  test("home card and detail page for " + p.slug, async () => {
    assert.ok(
      (await read("index.html")).includes('href="/projects/' + p.slug + '/"'),
    );
    const html = await read("projects/" + p.slug + "/index.html");
    for (const value of [p.title, p.summary, p.text, p.alt])
      assert.ok(html.includes(value));
    for (const photo of [p, ...p.photos]) {
      assert.ok(html.includes(photo.image));
      const data = await readFile("dist/images/" + photo.image);
      assert.equal(data.toString("ascii", 8, 12), "WEBP");
    }
    assert.match(await read("styles.css"), /grid-template-columns/);
    assert.match(await read("404.html"), /Page not found/);
  });
