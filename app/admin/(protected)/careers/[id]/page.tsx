"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import { useParams, useRouter } from "next/navigation";

import { logout } from "@/lib/auth";
import { getCareer, updateCareer } from "@/lib/demo-store";

export default function EditCareerPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Full-time");
  const [description, setDescription] = useState("");
  const [responsibilities, setResponsibilities] =
    useState("");
  const [requirements, setRequirements] =
    useState("");
  const [applicationEmail, setApplicationEmail] =
    useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    async function loadCareer() {
      try {
        const career = getCareer(id);

        if (!career) {
          throw new Error("Unable to load this position.");
        }

        setTitle(career.title);
        setDepartment(career.department);
        setLocation(career.location);
        setType(career.type);
        setDescription(career.description);
        setResponsibilities(
          career.responsibilities
        );
        setRequirements(
          career.requirements
        );
        setApplicationEmail(
          career.application_email
        );
        setActive(career.active);
      } catch (error) {
        console.error(error);

        setError(
          "Unable to load this position."
        );
      } finally {
        setLoading(false);
      }
    }

    loadCareer();
  }, [id]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSaving(true);
    setError("");

    try {
      updateCareer(id, {
        title,
        department,
        location,
        type,
        description,
        responsibilities,
        requirements,
        application_email: applicationEmail,
        active,
      });

      router.push("/admin/careers");
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to update position."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="admin-dashboard">
        <div className="admin-project-loading">
          Loading position...
        </div>
      </main>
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
              router.push("/admin/login");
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
              CAREER MANAGEMENT
            </p>

            <h1>
              Edit
              <br />
              <em>position.</em>
            </h1>

          </div>

          <button
            className="admin-back-button"
            onClick={() =>
              router.push("/admin/careers")
            }
          >
            ← Back to careers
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
                <p>
                  POSITION INFORMATION
                </p>

                <h2>
                  Define the role.
                </h2>
              </div>

            </div>

            <div className="form-grid">

              <label className="full-width">
                Job title

                <input
                  type="text"
                  value={title}
                  onChange={(event) =>
                    setTitle(event.target.value)
                  }
                  required
                />
              </label>

              <label>
                Department

                <input
                  type="text"
                  value={department}
                  onChange={(event) =>
                    setDepartment(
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
                Employment type

                <select
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value)
                  }
                >
                  <option value="Full-time">
                    Full-time
                  </option>

                  <option value="Part-time">
                    Part-time
                  </option>

                  <option value="Contract">
                    Contract
                  </option>

                  <option value="Internship">
                    Internship
                  </option>
                </select>
              </label>

              <label>
                Application email

                <input
                  type="email"
                  value={applicationEmail}
                  onChange={(event) =>
                    setApplicationEmail(
                      event.target.value
                    )
                  }
                  required
                />
              </label>

            </div>

          </div>

          <div className="form-section">

            <div className="form-section-heading">

              <span>02</span>

              <div>
                <p>
                  ABOUT THE ROLE
                </p>

                <h2>
                  Describe the position.
                </h2>
              </div>

            </div>

            <label>
              Description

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

          <div className="form-section">

            <div className="form-section-heading">

              <span>03</span>

              <div>
                <p>
                  RESPONSIBILITIES
                </p>

                <h2>
                  What will they do?
                </h2>
              </div>

            </div>

            <label>
              Responsibilities

              <textarea
                value={responsibilities}
                onChange={(event) =>
                  setResponsibilities(
                    event.target.value
                  )
                }
                rows={10}
                required
              />

            </label>

          </div>

          <div className="form-section">

            <div className="form-section-heading">

              <span>04</span>

              <div>
                <p>
                  REQUIREMENTS
                </p>

                <h2>
                  What are you looking for?
                </h2>
              </div>

            </div>

            <label>
              Requirements

              <textarea
                value={requirements}
                onChange={(event) =>
                  setRequirements(
                    event.target.value
                  )
                }
                rows={10}
                required
              />

            </label>

          </div>

          <div className="form-section">

            <div className="form-section-heading">

              <span>05</span>

              <div>
                <p>
                  VISIBILITY
                </p>

                <h2>
                  Publish the position.
                </h2>
              </div>

            </div>

            <label className="featured-checkbox">

              <input
                type="checkbox"
                checked={active}
                onChange={(event) =>
                  setActive(
                    event.target.checked
                  )
                }
              />

              <span>
                Position is currently
                published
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
                router.push("/admin/careers")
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
