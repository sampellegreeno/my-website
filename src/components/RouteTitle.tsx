import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { sections } from "@/data/cv";
import { projects } from "@/data/projects";
import { routeTitle } from "@/lib/route-title";

export const RouteTitle = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    document.title = routeTitle(pathname, search, { projects, sections });
  }, [pathname, search]);
  return null;
};
