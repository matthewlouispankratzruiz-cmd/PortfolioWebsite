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
      <header>
        <p className="eyebrow marker">{project.kind}</p>
        <h1 className="display my-5 text-[clamp(2.75rem,7vw,5.75rem)]">
          FTC teams
        </h1>
        <a className="block" href={artwork(project)}>
          <img
            className="aspect-[3/2] w-full object-cover object-top md:aspect-[12/5]"
            src={artwork(project)}
            alt={project.alt}
          />
        </a>
        <div className="mt-6 grid gap-y-6 md:grid-cols-2 md:divide-x md:divide-white/30">
          {project.teams.map((team) => (
            <section key={team.number} className="md:first:pr-8 md:last:pl-8">
              <h2 className="display text-[clamp(1.55rem,3.8vw,3rem)]">
                {team.name} <span className="accent">#{team.number}</span>
              </h2>
              <p className="lead mt-3">{team.description}</p>
            </section>
          ))}
        </div>
      </header>
      <div className="mt-8 divide-y divide-white/25 border-y border-white/25">
        {project.photos.map((entry) => (
          <section key={entry.image} className="ftc-row">
            <a className="block" href={artwork(entry)}>
              <img
                className="w-full object-cover"
                src={artwork(entry)}
                alt={entry.alt}
                loading="lazy"
              />
            </a>
            <div>
              <p className="eyebrow marker">{entry.label}</p>
              <h2 className="display">{entry.title}</h2>
              <p className="lead">{entry.description}</p>
            </div>
          </section>
        ))}
        <section
          id="whats-new"
          aria-labelledby="ftc-update-title"
          className="ftc-row"
        >
          <video
            className="w-full"
            aria-labelledby="ftc-update-title"
            aria-describedby="ftc-update-description"
            controls
            playsInline
            preload="metadata"
            width="360"
            height="640"
            poster={update.poster}
            src={update.video}
          >
            <a href={update.video}>Watch the BIOBUZZ test video</a>
          </video>
          <div>
            <p className="eyebrow marker">What’s new / BIOBUZZ 2026–27</p>
            <h2 id="ftc-update-title" className="display">
              {update.title}
            </h2>
            <p id="ftc-update-description" className="lead">
              {update.description}
            </p>
          </div>
        </section>
      </div>
      <section className="border-b border-white/25 py-12 text-center">
        <h2 className="display text-[clamp(1.9rem,5.4vw,4.5rem)]">
          Beyond the field
        </h2>
        <p className="lead mx-auto mt-4 max-w-[46ch]">{project.outreach}</p>
        <a className="cta" href="/projects/curiosity-crew/">
          Explore Curiosity Crew <span aria-hidden="true">→</span>
        </a>
      </section>
    </>
  );
}

const entryUrl = (project, entry) => url(project) + entry.slug + "/";

function Notebook({ project }) {
  return (
    <>
      <header className="my-8">
        <h1 className="display text-[clamp(1.75rem,9vw,6rem)]">
          {project.title}
        </h1>
        <p className="lead mt-3">{project.summary}</p>
      </header>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {project.entries.map((entry) => (
          <li
            key={entry.slug}
            className={entry.featured ? "sm:col-span-full" : ""}
          >
            <a
              className={
                "notebook-tile group" +
                (entry.featured ? " sm:grid-cols-2 lg:grid-cols-3" : "")
              }
              href={entryUrl(project, entry)}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105"
                  style={{ objectPosition: entry.position }}
                  src={artwork(entry)}
                  alt=""
                />
              </div>
              <div
                className={
                  "flex items-start justify-between gap-3 p-5" +
                  (entry.featured
                    ? " sm:self-center lg:col-span-2 sm:px-8"
                    : "")
                }
              >
                <div>
                  <p className="eyebrow accent">
                    {entry.comingSoon ? "Coming soon" : entry.kind}
                  </p>
                  <h2 className="display mt-2 text-balance text-xl leading-tight xl:text-2xl">
                    {entry.title}
                  </h2>
                  {entry.featured && entry.intro && (
                    <p className="mt-3 max-w-prose text-stone-300">
                      {entry.intro}
                    </p>
                  )}
                </div>
                <span
                  aria-hidden="true"
                  className="accent text-2xl leading-none"
                >
                  ↗
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function NotebookEntry({ project, entry, next }) {
  return (
    <Layout title={entry.title}>
      <article className={shell + " py-10 md:py-16"}>
        <a href={url(project)} className="eyebrow underline underline-offset-4">
          ← {project.title}
        </a>
        <div className="my-8 grid items-center gap-7 md:grid-cols-2 md:gap-12">
          {entry.video ? (
            <video
              className="mx-auto w-[min(100%,38.25svh,22.5rem)]"
              width="720"
              height="1280"
              controls
              playsInline
              preload="metadata"
              poster={entry.poster ? "/images/" + entry.poster : artwork(entry)}
              src={entry.video}
              aria-label={entry.alt}
            >
              <track
                kind="captions"
                src={entry.captions}
                srcLang="en"
                label="English"
              />
              <a href={entry.video}>Watch {entry.title}</a>
            </video>
          ) : (
            <a href={artwork(entry)}>
              <img
                className={
                  entry.steps
                    ? "mx-auto max-h-[68vh] w-full object-contain md:max-h-[52rem]"
                    : "mx-auto max-h-[68vh] w-full object-contain"
                }
                src={artwork(entry)}
                alt={entry.alt}
              />
            </a>
          )}
          <div className="min-w-0">
            <p className="eyebrow marker">{entry.kind}</p>
            <h1 className="display my-5 text-balance text-[clamp(1.65rem,4vw,3.1rem)] [overflow-wrap:anywhere]">
              {entry.title}
            </h1>
            {entry.comingSoon ? (
              <p className="accent text-xl font-bold">Coming soon</p>
            ) : (
              <p className="lead">{entry.intro}</p>
            )}
            {entry.steps?.map((step) => (
              <section key={step.title} className="mt-6">
                <h2 className="accent text-lg font-bold">{step.title}</h2>
                <p className="mt-1 leading-relaxed text-stone-300">
                  {step.text}
                </p>
              </section>
            ))}
            {entry.notes?.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 leading-relaxed text-stone-300"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <PhotoGrid photos={entry.photos} title={entry.galleryTitle} />
        <nav
          className="flex flex-wrap justify-between gap-5 border-t border-white/25 pt-6"
          aria-label="Project navigation"
        >
          <a className="eyebrow hover:underline" href={url(project)}>
            All {project.title} projects
          </a>
          <a
            className="eyebrow accent hover:underline"
            href={entryUrl(project, next)}
          >
            Next / {next.title} →
          </a>
        </nav>
      </article>
    </Layout>
  );
}

function Detail({ p }) {
  return (
    <Layout title={p.title}>
      <article
        className={shell + (p.slug === "ftc" ? " pt-6" : " py-10 md:py-16")}
      >
        {p.slug !== "ftc" && (
          <a href="/#work" className="eyebrow underline underline-offset-4">
            ← Project index
          </a>
        )}
        {p.slug === "contour-atlas" ? (
          <Kenergy project={p} />
        ) : p.slug === "ftc" ? (
          <FTC project={p} />
        ) : p.entries ? (
          <Notebook project={p} />
        ) : (
          <CuriosityCrew project={p} />
        )}
      </article>
    </Layout>
  );
}

function CuriosityCrew({ project }) {
  const { fair } = project;
  const row =
    "grid items-center gap-6 py-8 md:grid-cols-[47%_1fr] md:gap-x-[5%] lg:py-10";
  const heading = "display my-4 text-[clamp(1.9rem,3.6vw,3rem)]";
  return (
    <>
      <header className="mt-8">
        <p className="eyebrow marker">{project.kind}</p>
        <h1 className="display mt-4 text-[clamp(2.75rem,8vw,6rem)]">
          {project.title}
        </h1>
        <div className={row}>
          <a href={artwork(project)}>
            <img
              className="aspect-[4/3] w-full object-cover"
              src={artwork(project)}
              alt={project.alt}
            />
          </a>
          <div>
            <div className="flex items-center gap-4 lg:gap-6">
              <ExternalLink
                className="w-20 shrink-0 lg:w-24"
                href="https://www.ontarioca.gov/CommunityLife/library"
              >
                <img
                  width="496"
                  height="456"
                  src="/images/ontario-city-library.webp"
                  alt="Ontario City Library"
                />
              </ExternalLink>
              <p className="text-lg font-bold leading-snug lg:text-2xl">
                {project.summary}
              </p>
            </div>
            <p className="lead mt-5">{project.text}</p>
          </div>
        </div>
      </header>
      <div className="divide-y divide-white/25 border-y border-white/25">
        {project.photos.map((workshop, index) => (
          <section className={row} key={workshop.image}>
            <a href={artwork(workshop)}>
              <img
                className="aspect-[3/2] w-full object-cover object-[center_30%] md:aspect-[16/10]"
                src={artwork(workshop)}
                alt={workshop.alt}
                loading="lazy"
              />
            </a>
            <div>
              <p className="eyebrow marker">Workshop 0{index + 1}</p>
              <h2 className={heading}>{workshop.title}</h2>
              <p className="lead">{workshop.description}</p>
            </div>
          </section>
        ))}
      </div>
      <section className={row}>
        <div className="grid grid-cols-[1.65fr_1fr] items-stretch gap-2 md:gap-3">
          <a className="relative" href={artwork(fair)}>
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src={artwork(fair)}
              alt={fair.alt}
              loading="lazy"
            />
          </a>
          <video
            className="w-full"
            controls
            playsInline
            preload="none"
            width="480"
            height="854"
            aria-label="The Bee driving through MakerCon"
            poster={fair.poster}
            src={fair.video}
          >
            <track
              kind="captions"
              srcLang="en"
              label="English"
              src={fair.captions}
            />
          </video>
        </div>
        <div>
          <p className="eyebrow marker">Maker Faire</p>
          <h2 className={heading}>MakerCon</h2>
          <p className="lead">{fair.text}</p>
          <p className="lead mt-4">
            At our booth, we introduced families to{" "}
            <a
              className="accent underline underline-offset-4"
              href="/projects/contour-atlas/"
            >
              Kenergy
            </a>
            , our one-pound competition robot, and the Bee, our outreach robot.
            With its yellow stripes and pixelated wings, the Bee was easy to
            spot as we drove it around the plaza.
          </p>
          <a
            className="eyebrow accent mt-5 inline-block underline underline-offset-4"
            href={fair.video}
          >
            View full-size Bee video (0:17)
          </a>
        </div>
      </section>
    </>
  );
}

function PhotoGrid({ photos, title }) {
  if (!photos?.length) return null;
  return (
    <div className="my-10">
      {title && (
        <h2 className="display mb-6 border-t border-white/25 pt-8 text-3xl">
          {title}
        </h2>
      )}
      <div
        className={
          photos.length > 1
            ? "grid gap-6 sm:grid-cols-3"
            : "flex justify-center"
        }
      >
        {photos.map((photo) => (
          <a
            className="group min-w-0 max-w-full"
            key={photo.image}
            href={artwork(photo)}
          >
            <img
              className={
                photos.length > 1
                  ? "aspect-square w-full object-cover group-hover:brightness-110"
                  : "max-h-[34rem] max-w-full object-contain"
              }
              loading="lazy"
              src={artwork(photo)}
              alt={photo.alt}
            />
            {photo.caption && (
              <span className="eyebrow mt-3 flex justify-between gap-2 group-hover:text-[var(--pink)]">
                {photo.caption}
                <span className="accent" aria-hidden="true">
                  ↗
                </span>
              </span>
            )}
          </a>
        ))}
      </div>
    </div>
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
for (const p of projects) {
  await emit("projects/" + p.slug + "/", <Detail p={p} />);
  for (const [index, entry] of (p.entries ?? []).entries()) {
    const next = p.entries[(index + 1) % p.entries.length];
    await emit(
      entryUrl(p, entry).slice(1),
      <NotebookEntry project={p} entry={entry} next={next} />,
    );
  }
}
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
