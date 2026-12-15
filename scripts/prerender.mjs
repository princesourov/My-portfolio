import { mkdtemp, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { emails, github, journey, projects, socials } from "../src/data/data.js";
import { cases } from "../src/data/cases.js";
import { notes } from "../src/data/notes.js";
import { shots } from "../src/data/shots.js";

const origin = "https://www.iqbalhossain.codes";
const name = "Iqbal Hossain Sourov";
const person = { "@id": origin + "/#person" };
const site = { "@id": origin + "/#website" };
const pages = [
  { path: "" },
  ...projects.map((project) => ({ path: "/projects/" + project.id, project })),
  ...notes.map((note) => ({ path: "/notes/" + note.slug, note })),
];
function institution(type) {
  const { place, url } = journey.find((entry) => entry.type === type);
  return { "@type": "EducationalOrganization", name: place.split(",")[0], url };
}
const author = {
  ...person,
  "@type": "Person",
  name,
  alternateName: [
    "Md. Iqbal Hossain",
    "Md. Iqbal Hossain Sourov",
    "Sourov",
    "princesourov",
    "ইকবাল হোসাইন সৌরভ",
  ],
  jobTitle: "Android Developer",
  url: origin + "/",
  email: emails[0],
  image: origin + "/hero.jpg",
  sameAs: Object.values(socials),
  homeLocation: {
    "@type": "City",
    name: "Dhaka",
    containedInPlace: { "@type": "Country", name: "Bangladesh" },
  },
  knowsAbout: ["Android development", "Kotlin", "Java", "Firebase", "Room", "React"],
  affiliation: institution("University"),
  alumniOf: [institution("Diploma"), institution("Training")],
};
const urlFor = (route, bn) => origin + ((bn ? "/bn" : "") + route.path || "/");
const alternatives = (page) => [
  ["en", urlFor(page, false)],
  ["bn", urlFor(page, true)],
  ["x-default", urlFor(page, false)],
];
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
function head(html, route, bn) {
  const url = urlFor(route, bn);
  const { project, note } = route;
  const lang = bn ? "bn" : "en";
  const wording = bn ? 1 : 0;
  const localized = (p) => (bn ? cases[p.id].bn : p);
  const title = project
    ? project.title + (bn ? " কেস স্টাডি" : " case study") + " | " + name
    : note
      ? note.title[wording] + " | " + name
      : bn
        ? "ইকবাল হোসাইন সৌরভ | অ্যান্ড্রয়েড ডেভেলপার, ঢাকা"
        : name + " | Android Developer in Dhaka, Bangladesh";
  const desc = project
    ? localized(project).summary + " " + project.tech.join(", ") + "."
    : note
      ? note.intro[wording]
      : bn
        ? "ইকবাল হোসাইন সৌরভের অ্যান্ড্রয়েড অ্যাপ, কাজের উদাহরণ, কোটলিন ও রুম নিয়ে লেখা এবং যোগাযোগের তথ্য।"
        : "Iqbal Hossain Sourov is an Android developer in Dhaka, Bangladesh. Explore his Kotlin apps, interactive demos, case studies and source code.";
  const software = (p) => ({
    "@type": "SoftwareSourceCode",
    name: p.title,
    url: origin + (bn ? "/bn" : "") + "/projects/" + p.id,
    description: localized(p).summary,
    codeRepository: github + "/" + p.repo,
    programmingLanguage: p.platform === "Android" ? "Kotlin" : "JavaScript",
    author: person,
  });
  const about =
    project || note
      ? {
          "@type": note ? "BlogPosting" : "Article",
          author: person,
          headline: title,
          mainEntityOfPage: url,
          ...(project ? { about: software(project) } : {}),
          image: origin + "/social.jpg",
        }
      : { "@type": "ProfilePage", mainEntity: author, hasPart: projects.map(software) };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { ...site, "@type": "WebSite", url: origin + "/", name, publisher: person },
      ...(project || note ? [author] : []),
      {
        ...about,
        "@id": url + "#page",
        name: title,
        url,
        description: desc,
        inLanguage: lang,
        isPartOf: site,
      },
    ],
  };
  if (route.path) html = html.replace('<link rel="preload" as="image" href="/hero.jpg" />', "");
  const metadata = {
    description: desc,
    "og:title": title,
    "og:url": url,
    "og:type": project || note ? "article" : "profile",
    "og:description": desc,
    "twitter:title": title,
    "twitter:description": desc,
  };
  return html
    .replace('lang="en"', 'lang="' + lang + '"')
    .replace(/<title>.*?<\/title>/, "<title>" + escape(title) + "</title>")
    .replace(/<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"\s*\/>/g, (tag, attr, key) =>
      Object.hasOwn(metadata, key)
        ? "<meta " + attr + '="' + key + '" content="' + escape(metadata[key]) + '" />'
        : tag,
    )
    .replace(
      /<link rel="canonical"[^>]*>/,
      '<link rel="canonical" href="' +
        url +
        '" />\n' +
        alternatives(route)
          .map(([l, href]) => '<link rel="alternate" hreflang="' + l + '" href="' + href + '" />')
          .join("\n"),
    )
    .replace(
      "</head>",
      () =>
        '<script type="application/ld+json">' +
        JSON.stringify(data).replaceAll("<", "\\u003c") +
        "</script>\n</head>",
    );
}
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
  const urls = [];
  for (const route of pages)
    for (const bn of [false, true]) {
      const url = urlFor(route, bn);
      const path = new URL(url).pathname;
      const markup = renderToString(createElement(App, { path }));
      const file = path === "/" ? "/index.html" : path + ".html";
      await mkdir(join("dist", file, ".."), { recursive: true });
      await writeFile(
        "dist" + file,
        head(html, route, bn).replace(root, () => '<div id="root">' + markup + "</div>"),
      );
      const images = route.project
        ? shots.filter((s) => s.id === route.project.id).map((s) => "/showcase/" + s.file + ".jpg")
        : route.note
          ? []
          : ["/hero.jpg", "/library-portrait.webp", "/profile.jpg"];
      urls.push(
        "  <url>\n    <loc>" +
          url +
          "</loc>\n" +
          alternatives(route)
            .map(
              ([l, href]) =>
                '    <xhtml:link rel="alternate" hreflang="' + l + '" href="' + href + '" />\n',
            )
            .join("") +
          images
            .map((img) => "    <image:image><image:loc>" + origin + img + "</image:loc></image:image>\n")
            .join("") +
          "  </url>",
      );
    }
  await writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      urls.join("\n") +
      "\n</urlset>\n",
  );
  console.log("Prerendered " + urls.length + " pages and sitemap");
} finally {
  await rm(temp, { recursive: true, force: true });
}
