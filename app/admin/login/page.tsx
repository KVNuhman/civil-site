"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { login } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (!email.trim() || !password.trim()) {
        throw new Error("Invalid email or password.");
      }

      login();
      router.push("/admin/dashboard");
    } catch (error) {
      console.error(error);

      setError(
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">

      <div className="admin-login-card">

        <a
          href="/"
          className="admin-logo"
        >
          GROW<span>.</span>
        </a>

        <div className="admin-login-heading">

          <p className="eyebrow dark">
            COMPANY PORTAL
          </p>

          <h1>
            Welcome
            <br />
            <em>back.</em>
          </h1>

          <p>
            Demo mode — any email and
            password will sign you in.
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="admin-login-form"
        >

          <label>
            Email

            <input
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="admin@growmore.com"
              required
            />
          </label>

          <label>
            Password

            <input
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="••••••••"
              required
            />
          </label>

          {error && (
            <p className="admin-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-submit"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign in"}

            <span>↗</span>
          </button>

        </form>

        <a
          href="/"
          className="admin-back"
        >
          ← Back to website
        </a>

      </div>

    </main>
  );
}
