"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { logout } from "@/lib/auth";
import {
  deleteProject as removeProject,
  listProjects,
} from "@/lib/demo-store";
import {
  getProjectImage,
  Project,
} from "@/lib/projects";

export default function AdminProjectsPage() {
  const router = useRouter();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProjects() {
    try {
      setProjects(listProjects());
    } catch (error) {
      console.error(
        "Failed to load projects:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function deleteProject(
    project: Project
  ) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      removeProject(project.id);

      setProjects((current) =>
        current.filter(
          (item) => item.id !== project.id
        )
      );
    } catch (error) {
      console.error(
        "Failed to delete project:",
        error
      );

      alert(
        "Failed to delete the project."
      );
    }
  }

  return (
    <main className="admin-dashboard">

      <header className="admin-header">

        <a
          href="/"
          className="admin-logo"
        >
          GROW<span>.</span>
        </a>

        <div className="admin-header-right">

          <span>
            Company Portal
          </span>

          <button
            onClick={() => {
              logout();
              router.push(
                "/admin/login"
              );
            }}
            className="admin-logout"
          >
            Logout
          </button>

        </div>

      </header>

      <section className="admin-content">

        <div className="admin-heading">

          <div>

            <p className="eyebrow dark">
              PROJECT MANAGEMENT
            </p>

            <h1>
              Your
              <br />
              <em>projects.</em>
            </h1>

          </div>

          <button
            className="admin-add-button"
            onClick={() =>
              router.push(
                "/admin/projects/new"
              )
            }
          >
            + Add project
          </button>

        </div>

        {loading ? (
          <div className="admin-project-loading">
            Loading projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="admin-empty">
            <p>
              No projects have been added yet.
            </p>

            <button
              className="admin-add-button"
              onClick={() =>
                router.push(
                  "/admin/projects/new"
                )
              }
            >
              + Add your first project
            </button>
          </div>
        ) : (
          <div className="admin-project-list">

            {projects.map((project) => {

              const image =
                project.cover
                  ? getProjectImage(
                      project.id,
                      project.cover
                    )
                  : null;

              return (
                <article
                  key={project.id}
                  className="admin-project-row"
                >

                  <div className="admin-project-image">

                    {image ? (
                      <Image
                        src={image}
                        alt={project.title}
                        fill
                        sizes="120px"
                        className="admin-project-thumb"
                        unoptimized={image.startsWith("data:")}
                      />
                    ) : (
                      <div className="admin-no-image">
                        NO IMAGE
                      </div>
                    )}

                  </div>

                  <div className="admin-project-details">

                    <span>
                      {project.category}
                    </span>

                    <h2>
                      {project.title}
                    </h2>

                    <p>
                      {project.location}
                    </p>

                  </div>

                  <div className="admin-project-status">

                    <span
                      className={`status status-${project.status.toLowerCase()}`}
                    >
                      {project.status}
                    </span>

                    {project.featured && (
                      <span className="featured-label">
                        Featured
                      </span>
                    )}

                  </div>

                  <div className="admin-project-actions">

                    <button
                      onClick={() =>
                        router.push(
                          `/admin/projects/${project.id}`
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() =>
                        deleteProject(project)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </section>

    </main>
  );
}
