import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { emails, github, journey, projects, socials } from "../src/data/data.js";

const home = "https://www.iqbalhossain.codes/";
const name = "Iqbal Hossain Sourov";
const person = { "@id": home + "#person" };
const site = { "@id": home + "#website" };

function institution(type) {
  const { place, url } = journey.find((entry) => entry.type === type);
  return {
    "@type": "EducationalOrganization",
    name: place.split(",")[0],
    url,
  };
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { ...site, "@type": "WebSite", url: home, name, publisher: person },
    {
      "@type": "ProfilePage",
      "@id": home + "#profile",
      url: home,
      name: name + " | Android Developer in Dhaka, Bangladesh",
      isPartOf: site,
      mainEntity: {
        ...person,
        "@type": "Person",
        name,
        alternateName: ["Md. Iqbal Hossain", "Md. Iqbal Hossain Sourov", "Sourov", "princesourov"],
        jobTitle: "Android Developer",
        url: home,
        email: emails[0],
        image: home + "hero.jpg",
        sameAs: Object.values(socials),
        homeLocation: {
          "@type": "City",
          name: "Dhaka",
          containedInPlace: { "@type": "Country", name: "Bangladesh" },
        },
        knowsAbout: ["Android development", "Kotlin", "Java", "Firebase", "Room", "React"],
        affiliation: institution("University"),
        alumniOf: [institution("Diploma"), institution("Training")],
      },
      hasPart: projects.map(({ id, title, summary, repo, platform }) => ({
        "@type": "SoftwareSourceCode",
        name: title,
        description: summary,
        url: home + "#" + id,
        codeRepository: github + "/" + repo,
        programmingLanguage: platform === "Android" ? "Kotlin" : "JavaScript",
        author: person,
      })),
    },
  ],
};

// Render the same React tree that the browser hydrates. Only the client build ships.
const temp = await mkdtemp(".prerender-");
try {
  await build({
    publicDir: false,
    ssr: { noExternal: ["devicons-react"] },
    build: {
      ssr: "src/App.jsx",
      outDir: temp,
      rollupOptions: { output: { entryFileNames: "app.mjs" } },
    },
  });
  const { default: App } = await import(pathToFileURL(join(temp, "app.mjs")));
  const { createElement } = await import("react");
  const { renderToString } = await import("react-dom/server");
  const html = await readFile("dist/index.html", "utf8");
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error("Portfolio root is missing");
  const markup = renderToString(createElement(App));
  const data = JSON.stringify(schema).replaceAll("<", "\\u003c");
  await writeFile(
    "dist/index.html",
    html
      .replace(root, () => '<div id="root">' + markup + "</div>")
      .replace("</head>", () => '<script type="application/ld+json">' + data + "</script>\n  </head>"),
  );
} finally {
  await rm(temp, { recursive: true, force: true });
}
