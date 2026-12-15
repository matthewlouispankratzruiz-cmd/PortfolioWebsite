import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdir, writeFile, cp } from "node:fs/promises";
import { projects } from "./projects.js";

const url = (project) => "/projects/" + project.slug + "/";
const artwork = (project) =>
  "/images/" + (project.image ?? project.slug + ".svg");
const github = "https://github.com/matthewlouispankratzruiz-cmd";
const shell = "mx-auto w-full max-w-7xl px-5 sm:px-9 lg:px-14";

function ExternalLink({ children, ...props }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Wordmark() {
  return (
    <a href="/" className="wordmark" aria-label="Pink Robotics home">
      <svg
        aria-hidden="true"
        width="43"
        height="34"
        viewBox="0 0 52 40"
        fill="currentColor"
      >
        <path
          d="M12 4h36l-6 16H25l-3 8H10l8-20H5l2-4zm18 6-2 5h7l2-5zM7 31h15l-2 5H5z"
          fillRule="evenodd"
        />
      </svg>
      <span>
        PINK <b>ROBOTICS</b>
      </span>
    </a>
  );
}

function Header({ home }) {
  return (
    <header className={home ? "masthead masthead-home" : "masthead"}>
      <div className="utility">
        <div className={shell + " flex items-center justify-between"}>
          <span>Our team portfolio</span>
          <ExternalLink href={github}>GitHub profile ↗</ExternalLink>
        </div>
      </div>
      <div className={shell + " nav-row"}>
        <Wordmark />
        <nav className="nav-links" aria-label="Main">
          <a href="/" aria-current={home ? "page" : undefined}>
            Home
          </a>
          <details className="project-menu">
            <summary>Projects</summary>
            <ul>
              {projects.map((p) => (
                <li key={p.slug}>
                  <a href={url(p)}>{p.title}</a>
                </li>
              ))}
            </ul>
          </details>
          <a href="/donate/">Donate</a>
        </nav>
      </div>
    </header>
  );
}

function Layout({ children, title, home = false }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#141117" />
        <title>{title + " · Pink Robotics"}</title>
        <link rel="stylesheet" href="/styles.css" />
        <script src="/navigation.js" defer />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Header home={home} />
        <main id="content">{children}</main>
        <footer>
          <div className={shell + " footer-row"}>
            <div>
              <Wordmark />
              <p className="mt-3 text-sm text-stone-400">
                Combat robotics and visual design.
              </p>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm">
              <a href="/#work">Project highlights</a>
              <ExternalLink href={github}>GitHub ↗</ExternalLink>
              <a href="#content">Back to top ↑</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}

function ProjectCard({ p, i }) {
  return (
    <a className="gallery-card group" href={url(p)}>
      <img
        loading="lazy"
        width="960"
        height="480"
        src={artwork(p)}
        alt={p.alt}
      />
      <div className="gallery-label">
        <div>
          <p className="eyebrow">
            {String(i + 1).padStart(2, "0")} / {p.kind}
          </p>
          <h3 className="display mt-2 text-3xl sm:text-4xl">{p.title}</h3>
          <p className="mt-2 text-sm text-stone-200">{p.summary}</p>
        </div>
        <span aria-hidden="true" className="gallery-arrow">
          ↗
        </span>
      </div>
    </a>
  );
}
function Home() {
  const robot = projects[0];

  return (
    <Layout title={robot.title} home>
      <section
        className="feature arena"
        style={{ "--feature-image": "url(" + artwork(robot) + ")" }}
        aria-labelledby="hero-title"
      >
        <div className={shell + " feature-inner arena-inner"}>
          <div className="feature-copy">
            <p className="eyebrow marker">01 / {robot.kind}</p>
            <h1 id="hero-title" className="display band-title">
              {robot.title}.
            </h1>
            <p className="lead">{robot.summary}</p>
            <a className="cta" href={url(robot)}>
              Explore {robot.title} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
      {projects.slice(1).map((project, i) => (
        <section
          key={project.slug}
          className="feature project-band"
          style={{ "--feature-image": "url(" + artwork(project) + ")" }}
          aria-labelledby={project.slug + "-title"}
        >
          <div className={shell + " feature-inner study-inner"}>
            <div className="feature-copy">
              <p className="eyebrow marker">
                {String(i + 2).padStart(2, "0")} / {project.kind}
              </p>
              <h2 id={project.slug + "-title"} className="display band-title">
                {project.title}.
              </h2>
              <p className="lead">{project.summary}</p>
              <a className="cta" href={url(project)}>
                Explore {project.title} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      ))}
      <section id="work" aria-labelledby="gallery-title">
        <div className="highlight-band">
          <div
            className={
              shell + " flex flex-wrap items-center justify-between gap-4"
            }
          >
            <h2 id="gallery-title" className="display text-4xl sm:text-6xl">
              Highlights
            </h2>
            <span className="eyebrow">
              {String(projects.length).padStart(2, "0")} projects
            </span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard p={p} i={i} key={p.slug} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
function Kenergy({ project }) {
  return (
    <section id="seasons" aria-labelledby="season-title" className="mt-8">
      <p className="eyebrow accent">{project.title} / SLCR</p>
      <h1
        id="season-title"
        className="display mt-3 text-[clamp(1.875rem,9vw,5rem)]"
      >
        Season history
      </h1>
      <ol className="mt-8 divide-y divide-white/20 border-t border-white/20">
        {project.photos.map((season, index) => (
          <li
            key={season.year}
            className="grid items-center gap-6 py-8 last:pb-0 md:grid-cols-[42%_1fr] md:gap-10 lg:gap-16 lg:py-12"
          >
            <a href={artwork(season)} className="block overflow-hidden">
              <img
                className="aspect-[4/3] w-full object-cover"
                style={season.framing}
                loading={index === 0 ? "eager" : "lazy"}
                src={artwork(season)}
                alt={season.alt}
              />
            </a>
            <div>
              <h2>
                <span className="display accent block text-5xl lg:text-7xl">
                  {season.year}
                </span>
                <span className="mt-2 block text-2xl font-bold lg:text-3xl">
                  {season.title}
                </span>
              </h2>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-stone-300 lg:text-lg lg:leading-relaxed">
                {season.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function FTC({ project }) {
  const { update } = project;
  return (
    <>
      <header className="my-8 grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
        <a href={artwork(project)}>
          <img
            className="aspect-[3/2] w-full object-cover"
            src={artwork(project)}
            alt={project.alt}
          />
        </a>
        <div>
          <p className="eyebrow marker">{project.kind}</p>
          <h1 className="display mt-3 text-[clamp(2.25rem,6vw,4.75rem)]">
            Oaxis <span className="accent">#28217</span>
          </h1>
          <p className="lead mt-5">{project.intro}</p>
          <p className="mt-4 leading-relaxed text-stone-300">
            {project.seasons}
          </p>
        </div>
      </header>
      <section
        id="whats-new"
        aria-labelledby="ftc-update-title"
        className="mt-12 border-t border-white/20 pt-10"
      >
        <div className="mx-auto grid max-w-4xl items-center gap-7 md:grid-cols-[1fr_auto] md:gap-14">
          <div>
            <p className="eyebrow marker">What’s new</p>
            <h2
              id="ftc-update-title"
              className="display mt-3 text-[clamp(1.85rem,5vw,3.5rem)]"
            >
              {update.title}
            </h2>
            <p id="ftc-update-description" className="lead mt-5">
              {update.description}
            </p>
            <a
              className="eyebrow accent mt-5 inline-block underline underline-offset-4"
              href={update.video}
            >
              Open video · 18 seconds
            </a>
          </div>
          <video
            className="w-full max-w-[17rem] justify-self-center"
            aria-labelledby="ftc-update-title"
            aria-describedby="ftc-update-description"
            controls
            playsInline
            preload="none"
            width="360"
            height="640"
            poster={update.poster}
            src={update.video}
          />
        </div>
      </section>
      <section
        className="mt-12 border-y border-white/20 py-10"
        aria-labelledby="ftc-work-title"
      >
        <p className="eyebrow accent">Lead engineer and programmer</p>
        <h2 id="ftc-work-title" className="display mt-3 text-3xl sm:text-5xl">
          Matthew <span className="whitespace-nowrap">Pankratz-Ruiz</span>
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {project.photos.map((entry) => (
            <div key={entry.image}>
              <a className="block" href={artwork(entry)}>
                <img
                  className="aspect-[4/3] w-full object-cover"
                  src={artwork(entry)}
                  alt={entry.alt}
                  loading="lazy"
                />
              </a>
              <h3 className="mt-5 text-2xl font-bold">{entry.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-300">
                {entry.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-10 md:flex md:items-center md:justify-between md:gap-12">
        <div className="max-w-2xl">
          <p className="eyebrow accent">Oaxis / #28217</p>
          <h2 className="display mt-3 text-3xl">Beyond the field</h2>
          <p className="mt-4 leading-relaxed text-stone-300">
            {project.outreach}
          </p>
        </div>
        <a className="cta shrink-0 md:mt-0" href="/projects/curiosity-crew/">
          Explore Curiosity Crew <span aria-hidden="true">→</span>
        </a>
      </section>
      <aside className="border-t border-white/20 pt-5 text-sm leading-relaxed text-stone-300">
        <h2 className="eyebrow accent mr-3 inline">Team #28218</h2>
        <p className="inline">{project.interleague}</p>
      </aside>
    </>
  );
}

function Detail({ p }) {
  return (
    <Layout title={p.title}>
      <article className={shell + " py-10 md:py-16"}>
        <a href="/#work" className="eyebrow underline underline-offset-4">
          ← Project index
        </a>
        {p.slug === "contour-atlas" ? (
          <Kenergy project={p} />
        ) : p.slug === "ftc" ? (
          <FTC project={p} />
        ) : (
          <ProjectGallery p={p} />
        )}
      </article>
    </Layout>
  );
}

function ProjectGallery({ p }) {
  return (
    <>
      <div className="my-8">
        <p className="eyebrow accent">{p.kind}</p>
        <h1 className="display mt-3 text-6xl md:text-8xl">{p.title}</h1>
        <p className="mt-3 text-xl text-stone-300">{p.summary}</p>
      </div>
      <figure>
        <img
          className="w-full max-h-[75vh] object-contain bg-black/40"
          src={artwork(p)}
          alt={p.alt}
        />
        <figcaption className="mt-3 eyebrow text-stone-400">
          {p.caption}
        </figcaption>
      </figure>
      <section className="mt-9 grid gap-5 border-t border-white/25 pt-6 md:grid-cols-3">
        <h2 className="display text-3xl">Project notes</h2>
        <p className="max-w-prose leading-relaxed text-stone-300 md:col-span-2">
          {p.text}
        </p>
      </section>
      <div className="mt-10 flex flex-wrap justify-center gap-5">
        {p.photos.map((photo) => (
          <a
            className="min-w-0 max-w-full"
            key={photo.image}
            href={artwork(photo)}
          >
            <img
              className="max-h-[34rem] max-w-full object-contain"
              loading="lazy"
              src={artwork(photo)}
              alt={photo.alt}
            />
          </a>
        ))}
      </div>
    </>
  );
}
async function emit(folder, element) {
  await mkdir("dist/" + folder, { recursive: true });
  await writeFile(
    "dist/" + folder + "index.html",
    "<!doctype html>" + renderToStaticMarkup(element),
  );
}
await emit("", <Home />);
await emit(
  "donate/",
  <Layout title="Donate">
    <section className="grid items-center" aria-labelledby="donate-title">
      <img
        src="/images/kenergy-pit.webp"
        alt="Two members of our team working at the competition table with Kenergy."
        width="1800"
        height="1350"
        className="donation-photo w-full md:col-start-1 md:row-start-1 md:w-3/5"
      />
      <div
        className={
          shell + " relative pb-12 md:col-start-1 md:row-start-1 md:py-12"
        }
      >
        <div className="ml-auto md:w-[43%] [container-type:inline-size]">
          <p className="eyebrow marker">Donations</p>
          <h1 id="donate-title" className="display my-4 text-[15cqw]">
            Support <span className="accent">Pink Robotics</span>
          </h1>
          <p className="lead max-w-xl">
            Thanks for supporting Pink Robotics. Visit our Buy Me a Coffee page
            to follow our projects or contribute when payments are available.
          </p>
          <ExternalLink
            className="cta"
            href="https://buymeacoffee.com/pinkrobotics"
          >
            Visit Buy Me a Coffee <span aria-hidden="true">↗</span>
          </ExternalLink>
          <p className="mt-4 max-w-xl text-sm text-stone-300">
            Look for Matthew Pankratz-Ruiz (@pinkrobotics). If you only see
            Follow, payments aren’t enabled yet.
          </p>
          <a
            className="mt-8 inline-block underline underline-offset-4"
            href="/#work"
          >
            Browse our projects
          </a>
        </div>
      </div>
    </section>
  </Layout>,
);
for (const p of projects)
  await emit("projects/" + p.slug + "/", <Detail p={p} />);
await writeFile(
  "dist/404.html",
  "<!doctype html>" +
    renderToStaticMarkup(
      <Layout title="Page missing">
        <h1 className="mt-12 display text-5xl">Page not found</h1>
        <a className="mt-5 inline-block underline" href="/">
          Return to our portfolio
        </a>
      </Layout>,
    ),
);
await cp("public", "dist", { recursive: true });
