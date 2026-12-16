import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { projects } from "../src/projects.js";
const read = (f) => readFile("dist/" + f, "utf8");
const notebook = projects.find((p) => p.slug === "miscellaneous");
const indexPath = "projects/miscellaneous/";
test("Only external links open new tabs and suppress the referrer", async () => {
  const pages = [
    "index.html",
    "404.html",
    "donate/index.html",
    ...projects.map((p) => `projects/${p.slug}/index.html`),
    ...notebook.entries.map((entry) => indexPath + entry.slug + "/index.html"),
  ];
  const site = new URL("https://pinkrobotics.tech");
  for (const page of pages) {
    const html = await read(page);
    for (const [tag, href] of html.matchAll(
      /<a\b[^>]*\bhref="([^"]+)"[^>]*>/g,
    )) {
      if (new URL(href, site).origin === site.origin) {
        assert.doesNotMatch(tag, /target="_blank"/, page);
      } else {
        assert.match(tag, /target="_blank"/, page);
        assert.match(tag, /rel="noopener noreferrer"/, page);
      }
    }
  }
});
test("Miscellaneous links each illustrated tile to its own project and back", async () => {
  const index = await read(indexPath + "index.html");
  const tiles = index.match(/<a class="notebook-tile[^>]*>.*?<\/a>/gs);
  assert.equal(tiles.length, 7);
  assert.equal(new Set(notebook.entries.map((e) => e.slug)).size, 7);
  for (const [i, entry] of notebook.entries.entries()) {
    const path = indexPath + entry.slug + "/";
    assert.ok(tiles[i].includes(`href="/${path}"`));
    assert.ok(tiles[i].includes(`src="/images/${entry.image}"`));
    assert.ok(tiles[i].includes(entry.title));
    const detail = await read(path + "index.html");
    assert.ok(detail.includes(`href="/${indexPath}"`));
    assert.ok(detail.includes(`>${entry.title}</h1>`));
    const comingSoon = [
      "gamecube-controller-mods",
      "game-boy-advance",
      "open-sauce-trips",
    ].includes(entry.slug);
    assert.equal(tiles[i].includes("Coming soon"), comingSoon, entry.slug);
    assert.equal(detail.includes("Coming soon"), comingSoon, entry.slug);
    if (!comingSoon) assert.ok(detail.includes(entry.intro));
    for (const step of entry.steps ?? []) {
      assert.ok(detail.includes(">" + step.title + "</h2>"), entry.slug);
      assert.ok(detail.includes(">" + step.text + "</p>"), entry.slug);
    }
    for (const paragraph of entry.notes ?? []) {
      assert.ok(detail.includes(">" + paragraph + "</p>"), entry.slug);
    }
    const next = notebook.entries[(i + 1) % tiles.length];
    assert.ok(detail.includes(`href="/${indexPath}${next.slug}/"`));
    if (entry.video) {
      const player = detail.match(/<video\b[^>]*>/)[0];
      const poster = entry.poster ?? entry.image;
      assert.ok(player.includes(`poster="/images/${poster}"`));
      assert.equal(
        (await readFile("dist/images/" + poster)).toString("ascii", 8, 12),
        "WEBP",
      );
      assert.ok(player.includes(`src="${entry.video}"`));
      assert.ok(player.includes(entry.alt));
      assert.match(player, /controls=/);
      assert.match(player, /playsinline=/i);
      assert.doesNotMatch(player, /autoplay/i);
      assert.ok(detail.includes(`src="${entry.captions}"`));
      assert.match(await read(entry.captions.slice(1)), /^WEBVTT/);
      assert.equal(
        (await readFile("dist" + entry.video)).toString("ascii", 4, 8),
        "ftyp",
      );
      assert.ok((await readFile("dist/images/" + entry.image)).length);
    }
    if (entry.galleryTitle) assert.ok(detail.includes(entry.galleryTitle));
    const photos = entry.video ? [] : [entry];
    for (const photo of [...photos, ...(entry.photos ?? [])]) {
      assert.ok(detail.includes(`src="/images/${photo.image}"`));
      assert.ok(detail.includes(photo.alt));
      if (photo.caption) {
        assert.ok(detail.includes(photo.caption));
        assert.ok(detail.includes(`href="/images/${photo.image}"`));
      }
      assert.ok((await readFile("dist/images/" + photo.image)).length);
    }
  }
});
test("Discovery suit presents the four build stages before the helmet gallery", async () => {
  const page = await read(indexPath + "discovery-suit/index.html");
  const headings = [...page.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(headings, [
    "Research and 3D Modeling",
    "3D Printing and Assembly",
    "Surface Preparation and Painting",
    "Final Assembly",
    "Building the helmet",
  ]);
  assert.ok(page.includes("won my school’s Halloween costume contest."));
});
test("Home uses Kenergy as the title and describes the battle bot below it", async () => {
  const home = await read("index.html");
  assert.ok(home.includes("<title>Kenergy · Pink Robotics</title>"));
  assert.match(
    home,
    /<h1[^>]*>Kenergy\.<\/h1><p[^>]*>[^<]*one-pound[^<]*battle bot[^<]*Robot Rumble champion\.<\/p>/,
  );
});
test("Donate links to the Pink Robotics creator page", async () => {
  assert.ok((await read("index.html")).includes('href="/donate/"'));
  const html = await read("donate/index.html");
  assert.match(html, /<h1[^>]*>Support <span[^>]*>Pink Robotics<\/span><\/h1>/);
  assert.doesNotMatch(html, /Battle Bot Champion/);
  assert.ok(html.includes('src="/images/kenergy-pit.webp"'));
  const photo = await readFile("dist/images/kenergy-pit.webp");
  assert.equal(photo.toString("ascii", 8, 12), "WEBP");
  assert.ok(html.includes('href="https://buymeacoffee.com/pinkrobotics"'));
  assert.ok(html.includes("Matthew Pankratz-Ruiz"));
});
test("Kenergy pairs each season with its photo and results in order", async () => {
  const html = await read("projects/contour-atlas/index.html");
  const content = html.split('id="seasons"')[1];
  assert.match(content, /<h1[^>]*>Season history<\/h1>/);
  assert.doesNotMatch(html, /kenergy-0437\.webp/);
  const seasons = content.match(/<li\b[^>]*>.*?<\/li>/gs);
  const expected = [
    [2024, "kenergy-2024.webp", "SLCR debut", "antweight", "Barbie"],
    [
      2025,
      "kenergy-2025.webp",
      "CJUHSD District Award",
      "third at the DOD6 Regional",
    ],
    [2026, "kenergy-award.webp", "Control Award", "Robot Rumble champion"],
    [2027, "kenergy-2027.webp", "fourth and final season"],
  ];
  assert.equal(seasons.length, expected.length);
  expected.forEach(([year, image, ...highlights], index) => {
    const season = seasons[index];
    assert.match(season, /<img\b.*<h2>.*<p\b/s);
    for (const value of [`>${year}<`, `src="/images/${image}"`, ...highlights])
      assert.ok(season.includes(value), `Missing ${value} for ${year}`);
  });
});
test("FTC pairs both teams under one photo and keeps their credits separate", async () => {
  const page = await read("projects/ftc/index.html");
  const teams = page.match(/<h1[^>]*>FTC teams<\/h1>(.*?)<\/header>/s)[1];
  assert.equal(teams.match(/<img\b/g).length, 1);
  assert.match(teams, /ftc-team\.webp.*Oaxis .*#28217.*Tyger Byte .*#28218/);
  const [oaxis, tyger] = teams.match(/<section\b.*?<\/section>/gs);
  assert.match(oaxis, /Pink Robotics.*all three seasons.*Chaffey High School/);
  assert.match(oaxis, /INTO THE DEEP.*DECODE.*BIOBUZZ/);
  assert.doesNotMatch(oaxis, /Outreach Award/);
  assert.match(tyger, /drive code as lead coder and assistant engineer/);
  assert.match(
    tyger,
    /second in the Outreach Award category at the regional FTC Interleague Tournament/,
  );
});
test("FTC features Matthew, engineering, the BIOBUZZ demo and outreach in order", async () => {
  const page = await read("projects/ftc/index.html");
  const sections = [
    ...page
      .split("</header>")
      .at(-1)
      .matchAll(/<section\b.*?<\/section>/gs),
  ].map(([html]) => html);
  assert.equal(sections.length, 4);
  const [profile, engineering, demo, outreach] = sections;
  assert.match(
    profile,
    /ftc-field\.webp.*Lead engineer and programmer.*Matthew Pankratz-Ruiz/,
  );
  assert.match(
    engineering,
    /ftc-engineering\.webp.*DECODE.*Engineering process/,
  );
  assert.match(
    demo,
    /<video.*What’s new.*BIOBUZZ 2026–27.*Entity identification/,
  );
  assert.match(
    outreach,
    /Beyond the field.*href="\/projects\/curiosity-crew\/"/,
  );
  assert.doesNotMatch(outreach, /<img|<video/);
  const player = page.match(/<video\b[^>]*>/)[0];
  assert.match(player, /controls=/);
  assert.match(player, /playsinline=/i);
  assert.doesNotMatch(player, /autoplay/i);
  const { update } = projects.find((p) => p.slug === "ftc");
  assert.ok(player.includes(`poster="${update.poster}"`));
  assert.ok(player.includes(`src="${update.video}"`));
  const clip = await readFile("dist" + update.video);
  assert.equal(clip.toString("ascii", 4, 8), "ftyp");
  const poster = await readFile("dist" + update.poster);
  assert.equal(poster.toString("ascii", 8, 12), "WEBP");
});
test("Curiosity Crew covers three library workshops and the Bee at MakerCon", async () => {
  const html = await read("projects/curiosity-crew/index.html");
  assert.match(
    html,
    /Ontario City Library.*Catapult lab.*3D modeling.*Coding and circuits.*MakerCon/s,
  );
  assert.equal(html.match(/Workshop 0\d/g)?.length, 3);
  assert.match(html, /We partnered with Ontario City Library/);
  assert.doesNotMatch(html, /Matthew(?: Pankratz-Ruiz)? led/);
  assert.match(html, /based the Bee on the Minecraft bee/);
  const { fair } = projects.find((p) => p.slug === "curiosity-crew");
  for (const path of [
    "/images/ontario-city-library.webp",
    "/images/" + fair.image,
    fair.poster,
  ]) {
    assert.ok(html.includes(path));
    assert.equal(
      (await readFile("dist" + path)).toString("ascii", 8, 12),
      "WEBP",
    );
  }
  assert.ok(html.includes(fair.alt));
  assert.match(html, /<video[^>]*controls=[^>]*>.*?<track kind="captions"/s);
  assert.ok(html.includes(fair.video) && html.includes(fair.captions));
  assert.equal(
    (await readFile("dist" + fair.video)).toString("ascii", 4, 8),
    "ftyp",
  );
  assert.match(await read(fair.captions.slice(1)), /^WEBVTT/);
});
for (const p of projects)
  test("home card and detail page for " + p.slug, async () => {
    const home = await read("index.html");
    assert.ok(home.includes('href="/projects/' + p.slug + '/"'));
    for (const value of [p.title, p.summary, p.image, p.alt])
      assert.ok(home.includes(value));
    const html = await read("projects/" + p.slug + "/index.html");
    assert.ok(html.includes(p.title));
    if (p.text) {
      for (const value of [p.summary, p.text, p.alt, p.image])
        assert.ok(html.includes(value));
    }
    for (const photo of p.photos) {
      assert.ok(html.includes(photo.image));
      assert.ok(html.includes(photo.alt));
    }
    for (const photo of [p, ...p.photos]) {
      const data = await readFile("dist/images/" + photo.image);
      assert.equal(data.toString("ascii", 8, 12), "WEBP");
    }
    assert.match(await read("styles.css"), /grid-template-columns/);
    assert.match(await read("404.html"), /Page not found/);
  });
