"use client";

import { projects } from "@/lib/data/projects";
import Project from "@/components/Project";

export default function Projects() {
  if (!projects) {
    // You can use a shadcn/ui Skeleton or your own loader here
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
        <h1 className="text-4xl font-bold">Projects</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id}>
            <Project
              id={project.id}
              title={project.title}
              description={project.description}
              stack={project.stack}
              links={project.links}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
