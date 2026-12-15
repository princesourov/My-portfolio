import { createContext, useContext } from "react";
import { projects } from "./data/data";
import { cases } from "./data/cases";

const Site = createContext(null);
export const SiteProvider = Site.Provider;
export const useSite = () => useContext(Site);
export function siteFor(path) {
  const bn = path === "/bn" || path.startsWith("/bn/");
  const base = bn ? "/bn" : "";
  const page = path.slice(base.length) || "/";
  const t = (en, translated) => (bn ? translated : en);
  const link = (dest) => base + dest || "/";
  const section = (id) => (page === "/" ? "" : link("")) + "#" + id;
  const work = projects.map((project) => {
    const info = cases[project.id];
    return {
      ...project,
      ...(bn ? info.bn : {}),
      code: info.code,
      approach: t(...info.approach),
      check: t(...info.check),
    };
  });
  return { bn, t, link, section, work, page, other: bn ? page : "/bn" + (page === "/" ? "" : page) };
}
