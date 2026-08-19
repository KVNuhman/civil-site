"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { logout } from "@/lib/auth";
import {
  deleteCareer as removeCareer,
  listCareers,
  updateCareer,
} from "@/lib/demo-store";
import { Career } from "@/lib/projects";

export default function AdminCareersPage() {
  const router = useRouter();

  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadCareers() {
    try {
      setCareers(listCareers());
    } catch (error) {
      console.error(
        "Failed to load careers:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCareers();
  }, []);

  async function toggleActive(
    career: Career
  ) {
    try {
      const updated = updateCareer(career.id, {
        active: !career.active,
      });

      setCareers((current) =>
        current.map((item) =>
          item.id === career.id
            ? updated
            : item
        )
      );
    } catch (error) {
      console.error(
        "Failed to update career:",
        error
      );

      alert(
        "Failed to update job status."
      );
    }
  }

  async function deleteCareer(
    career: Career
  ) {
    const confirmed =
      window.confirm(
        `Delete "${career.title}"?`
      );

    if (!confirmed) {
      return;
    }

    try {
      removeCareer(career.id);

      setCareers((current) =>
        current.filter(
          (item) =>
            item.id !== career.id
        )
      );
    } catch (error) {
      console.error(
        "Failed to delete career:",
        error
      );

      alert(
        "Failed to delete job."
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
              CAREER MANAGEMENT
            </p>

            <h1>
              Open
              <br />
              <em>positions.</em>
            </h1>

          </div>

          <button
            className="admin-add-button"
            onClick={() =>
              router.push(
                "/admin/careers/new"
              )
            }
          >
            + Add position
          </button>

        </div>

        {loading ? (
          <div className="admin-project-loading">
            Loading positions...
          </div>
        ) : careers.length === 0 ? (
          <div className="admin-empty">

            <p>
              No career positions have
              been created yet.
            </p>

            <button
              className="admin-add-button"
              onClick={() =>
                router.push(
                  "/admin/careers/new"
                )
              }
            >
              + Add first position
            </button>

          </div>
        ) : (
          <div className="admin-project-list">

            {careers.map((career) => (
              <article
                key={career.id}
                className="admin-career-row"
              >

                <div className="admin-career-details">

                  <span>
                    {career.department}
                  </span>

                  <h2>
                    {career.title}
                  </h2>

                  <p>
                    {career.location}
                    {" · "}
                    {career.type}
                  </p>

                </div>

                <div className="admin-career-status">

                  <span
                    className={
                      career.active
                        ? "career-status-active"
                        : "career-status-closed"
                    }
                  >
                    {career.active
                      ? "Active"
                      : "Closed"}
                  </span>

                </div>

                <div className="admin-project-actions">

                  <button
                    onClick={() =>
                      router.push(
                        `/admin/careers/${career.id}`
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      toggleActive(career)
                    }
                  >
                    {career.active
                      ? "Close"
                      : "Activate"}
                  </button>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteCareer(career)
                    }
                  >
                    Delete
                  </button>

                </div>

              </article>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}
