"use client";

import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useState,
} from "react";
import { useParams, useRouter } from "next/navigation";

import { logout } from "@/lib/auth";
import { getProject, updateProject } from "@/lib/demo-store";
import { Project, ProjectStatus } from "@/lib/projects";

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const [project, setProject] =
    useState<Project | null>(null);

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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProject() {
      try {
        const record = getProject(id);

        if (!record) {
          throw new Error("Unable to load this project.");
        }

        setProject(record);

        setTitle(record.title);
        setSlug(record.slug);
        setCategory(record.category);
        setLocation(record.location);
        setClient(record.client);
        setStatus(record.status);
        setYear(record.year);
        setDescription(record.description);
        setFeatured(record.featured);
      } catch (error) {
        console.error(error);

        setError(
          "Unable to load this project."
        );
      } finally {
        setLoading(false);
      }
    }

    loadProject();
  }, [id]);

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

    // Only automatically update the slug if
    // the user hasn't manually changed it yet.
  }

  function handleCoverChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file =
      event.target.files?.[0] ?? null;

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
    setSaving(true);

    try {
      await updateProject(id, {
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
          : "Failed to update project."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="admin-loading">
        Loading project...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="admin-loading">
        {error || "Project not found."}
      </div>
    );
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
              Edit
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

          {/* PROJECT INFORMATION */}

          <div className="form-section">

            <div className="form-section-heading">

              <span>01</span>

              <div>
                <p>
                  PROJECT INFORMATION
                </p>

                <h2>
                  Update the project.
                </h2>
              </div>

            </div>

            <div className="form-grid">

              <label className="full-width">
                Project title

                <input
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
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
                />
              </label>

            </div>

          </div>

          {/* DESCRIPTION */}

          <div className="form-section">

            <div className="form-section-heading">

              <span>02</span>

              <div>
                <p>
                  DESCRIPTION
                </p>

                <h2>
                  Describe the work.
                </h2>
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
                rows={8}
                required
              />
            </label>

          </div>

          {/* CURRENT IMAGES */}

<div className="form-section">

  <div className="form-section-heading">

    <span>03</span>

    <div>
      <p>
        CURRENT IMAGES
      </p>

      <h2>
        Existing media.
      </h2>
    </div>

  </div>

  <div className="current-files">

    <div className="current-file">

      <span>
        Cover image
      </span>

      <strong>
        {project.cover || "No cover image"}
      </strong>

    </div>

    <div className="current-file">

      <span>
        Gallery
      </span>

      <strong>
        {project.gallery?.length || 0} images
      </strong>

    </div>

  </div>

</div>
          {/* FEATURED */}

          <div className="form-section">

            <div className="form-section-heading">

              <span>05</span>

              <div>
                <p>
                  HOMEPAGE
                </p>

                <h2>
                  Choose how it appears.
                </h2>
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
                Feature this project on
                the homepage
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
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : "Save changes"}

              <span>↗</span>
            </button>

          </div>

        </form>

      </section>

    </main>
  );
}
