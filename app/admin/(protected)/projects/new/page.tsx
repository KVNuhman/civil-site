"use client";

import {
  ChangeEvent,
  FormEvent,
  useState,
} from "react";
import { useRouter } from "next/navigation";

import { logout } from "@/lib/auth";
import { createProject } from "@/lib/demo-store";
import type { ProjectStatus } from "@/lib/projects";

export default function NewProjectPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [client, setClient] = useState("");
  const [status, setStatus] = useState("Ongoing");
  const [year, setYear] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);

  const [cover, setCover] = useState<File | null>(null);
  const [gallery, setGallery] = useState<File[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function generateSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function handleTitleChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const value = event.target.value;

    setTitle(value);

    setSlug(generateSlug(value));
  }

  function handleCoverChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0] ?? null;

    setCover(file);
  }

  function handleGalleryChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(
      event.target.files ?? []
    );

    setGallery(files);
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (!title.trim()) {
        throw new Error(
          "Project title is required."
        );
      }

      if (!slug.trim()) {
        throw new Error(
          "Project slug is required."
        );
      }

      await createProject({
        title,
        slug,
        category,
        location,
        client,
        status: status as ProjectStatus,
        year,
        description,
        featured,
        cover,
        gallery,
      });

      router.push("/admin/projects");
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to create project."
      );
    } finally {
      setLoading(false);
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

      <section className="admin-form-page">

        <div className="admin-form-header">

          <div>

            <p className="eyebrow dark">
              PROJECT MANAGEMENT
            </p>

            <h1>
              Add a
              <br />
              <em>project.</em>
            </h1>

          </div>

          <button
            className="admin-back-button"
            onClick={() =>
              router.push(
                "/admin/projects"
              )
            }
          >
            ← Back to projects
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="project-form"
        >

          <div className="form-section">

            <div className="form-section-heading">
              <span>01</span>

              <div>
                <p>PROJECT INFORMATION</p>
                <h2>Tell us about the project.</h2>
              </div>
            </div>

            <div className="form-grid">

              <label className="full-width">
                Project title

                <input
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
                  placeholder="Commercial Development"
                  required
                />
              </label>

              <label>
                Slug

                <input
                  type="text"
                  value={slug}
                  onChange={(event) =>
                    setSlug(
                      generateSlug(
                        event.target.value
                      )
                    )
                  }
                  placeholder="commercial-development"
                  required
                />
              </label>

              <label>
                Category

                <input
                  type="text"
                  value={category}
                  onChange={(event) =>
                    setCategory(
                      event.target.value
                    )
                  }
                  placeholder="Commercial"
                  required
                />
              </label>

              <label>
                Location

                <input
                  type="text"
                  value={location}
                  onChange={(event) =>
                    setLocation(
                      event.target.value
                    )
                  }
                  placeholder="Hyderabad, India"
                  required
                />
              </label>

              <label>
                Client

                <input
                  type="text"
                  value={client}
                  onChange={(event) =>
                    setClient(
                      event.target.value
                    )
                  }
                  placeholder="ABC Infrastructure"
                />
              </label>

              <label>
                Status

                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(
                      event.target.value
                    )
                  }
                >
                  <option value="Ongoing">
                    Ongoing
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                  <option value="Upcoming">
                    Upcoming
                  </option>
                </select>
              </label>

              <label>
                Year

                <input
                  type="text"
                  value={year}
                  onChange={(event) =>
                    setYear(
                      event.target.value
                    )
                  }
                  placeholder="2026"
                />
              </label>

            </div>

          </div>

          <div className="form-section">

            <div className="form-section-heading">
              <span>02</span>

              <div>
                <p>DESCRIPTION</p>
                <h2>Describe the work.</h2>
              </div>
            </div>

            <label>
              Project description

              <textarea
                value={description}
                onChange={(event) =>
                  setDescription(
                    event.target.value
                  )
                }
                placeholder="Describe the project, its purpose, scope and impact..."
                rows={8}
                required
              />
            </label>

          </div>

          <div className="form-section">

            <div className="form-section-heading">
              <span>03</span>

              <div>
                <p>PROJECT IMAGES</p>
                <h2>Show the work.</h2>
              </div>
            </div>

            <div className="file-grid">

              <label className="file-upload">

                <span className="file-upload-title">
                  Cover image
                </span>

                <span className="file-upload-description">
                  Main image shown on project cards.
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                />

                <span className="file-button">
                  {cover
                    ? cover.name
                    : "Choose image"}
                </span>

              </label>

              <label className="file-upload">

                <span className="file-upload-title">
                  Project gallery
                </span>

                <span className="file-upload-description">
                  Upload multiple project images.
                </span>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryChange}
                />

                <span className="file-button">
                  {gallery.length > 0
                    ? `${gallery.length} images selected`
                    : "Choose images"}
                </span>

              </label>

            </div>

          </div>

          <div className="form-section">

            <div className="form-section-heading">
              <span>04</span>

              <div>
                <p>HOMEPAGE</p>
                <h2>Choose how it appears.</h2>
              </div>
            </div>

            <label className="featured-checkbox">

              <input
                type="checkbox"
                checked={featured}
                onChange={(event) =>
                  setFeatured(
                    event.target.checked
                  )
                }
              />

              <span>
                Feature this project on the homepage
              </span>

            </label>

          </div>

          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-actions">

            <button
              type="button"
              className="admin-cancel-button"
              onClick={() =>
                router.push(
                  "/admin/projects"
                )
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-publish-button"
              disabled={loading}
            >
              {loading
                ? "Publishing..."
                : "Publish project"}

              <span>↗</span>
            </button>

          </div>

        </form>

      </section>

    </main>
  );
}
