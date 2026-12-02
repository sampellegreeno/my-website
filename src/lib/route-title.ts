interface TitleSources {
  projects: { id: string; slug?: string; title: string }[];
  sections: { id: string; label: string }[];
}

const SITE_TITLE = "Sam Green | Work & side projects";

export function routeTitle(pathname: string, search: string, { projects, sections }: TitleSources): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = (name: string) => `${name} | Sam Green`;
  if (path === "/") return SITE_TITLE;
  if (path === "/projects") return page("Projects");
  if (path.startsWith("/projects/")) {
    const raw = path.slice("/projects/".length);
    let id = raw;
    try { id = decodeURIComponent(raw); } catch { /* keep the raw segment */ }
    const project = projects.find(item => item.id === id || item.slug === id);
    return page(project ? project.title : "Project not found");
  }
  if (path === "/cv") {
    const section = sections.find(item => item.id === new URLSearchParams(search).get("section"));
    return page(section ? `${section.label} (CV)` : "CV");
  }
  const named: Record<string, string> = {
    "/experience": "Experience",
    "/updates": "Updates",
    "/books": "Books",
    "/history": "Site history",
    "/search": "CV",
  };
  return page(named[path] ?? "Page not found");
}
