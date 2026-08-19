"use client";

import { useRouter } from "next/navigation";
import { logout } from "@/lib/auth";

export default function AdminDashboard() {
  const router = useRouter();

  function logout() {
    logout();
    router.push("/admin/login");
  }

  return (
    <main className="admin-dashboard">

      {/* ================================
          ADMIN HEADER
      ================================= */}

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
            onClick={logout}
            className="admin-logout"
          >
            Logout
          </button>

        </div>

      </header>


      {/* ================================
          DASHBOARD CONTENT
      ================================= */}

      <section className="admin-content">

        {/* PAGE HEADING */}

        <div className="admin-heading">

          <div>

            <p className="eyebrow dark">
              COMPANY PORTAL
            </p>

            <h1>
              Welcome
              <br />
              <em>back.</em>
            </h1>

          </div>

        </div>


        {/* MANAGEMENT CARDS */}

        <div className="admin-management-grid">

          {/* PROJECTS */}

          <button
            className="admin-management-card"
            onClick={() =>
              router.push(
                "/admin/projects"
              )
            }
          >

            <div>

              <p className="eyebrow dark">
                PROJECT MANAGEMENT
              </p>

              <h2>
                Projects
              </h2>

              <span>
                Manage projects, images and
                featured work.
              </span>

            </div>

            <strong>
              Manage →
            </strong>

          </button>


          {/* CAREERS */}

          <button
            className="admin-management-card"
            onClick={() =>
              router.push(
                "/admin/careers"
              )
            }
          >

            <div>

              <p className="eyebrow dark">
                CAREER MANAGEMENT
              </p>

              <h2>
                Careers
              </h2>

              <span>
                Manage open positions and
                recruitment.
              </span>

            </div>

            <strong>
              Manage →
            </strong>

          </button>

        </div>

      </section>

    </main>
  );
}
