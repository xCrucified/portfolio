"use client";

import { useEffect, useState } from "react";
import ProjectCard, { type Project } from "../cards/projectCard";

interface Repo {
  name: string;
  description: string | null;
  default_branch: string;
}

interface Props {
  className?: string;
  onClose: () => void;
}

const API = "https://api.github.com/users/xCrucified/repos";
const HIDDEN = ["xCrucified", "portfolio"];

// Kept between openings, so GitHub is asked only once per visit.
let cache: Project[] | null = null;

export const ProjectsModalWindow: React.FC<Props> = ({ className, onClose }) => {
  const [projects, setProjects] = useState<Project[] | null>(cache);

  useEffect(() => {
    if (cache) return;
    const controller = new AbortController();

    fetch(API, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
        return res.json() as Promise<Repo[]>;
      })
      .then((repos) => {
        cache = repos
          .filter((repo) => !HIDDEN.includes(repo.name))
          .map((repo) => ({
            title: repo.name,
            description: repo.description ?? "No description available.",
            image: `https://raw.githubusercontent.com/xCrucified/${repo.name}/${repo.default_branch}/${repo.name}.png`,
          }));
        setProjects(cache);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Fetch error:", error);
        setProjects([]);
      });

    return () => controller.abort();
  }, []);

  return <ProjectCard className={className} projects={projects} onClose={onClose} />;
};

export default ProjectsModalWindow;
