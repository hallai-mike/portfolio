import Exhibit from "../components/Exhibit";
import React, { useEffect, useState } from "react";
import { projects } from "../data/data";
export default function Projects() {
  const [query, setQuery] = useState("");
  useEffect(() => {
    document.title = "Work — Mike Hallai";
  }, []);
  const filtered = projects
    .filter((p) => !p.stealth)
    .filter((p) =>
      `${p.title} ${p.description} ${p.technologies.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  return (
    <section className="page-width work-index">
      <div className="section-head">
        <h1>All projects</h1>
        <label className="search-label">
          Find a project
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or technology"
          />
        </label>
      </div>
      <div className="project-grid">
        {filtered.map((project) => (
          <Exhibit key={project.id} project={project} />
        ))}
      </div>
      {!filtered.length && (
        <p className="empty-state">
          No projects found. Try another name or technology.
        </p>
      )}
    </section>
  );
}
