const AUTH_KEY = "growmore_demo_auth";

export function isAuthenticated() {
  if (typeof window === "undefined") {
    return false;
  }

  return sessionStorage.getItem(AUTH_KEY) === "1";
}

export function login() {
  sessionStorage.setItem(AUTH_KEY, "1");
}

export function logout() {
  sessionStorage.removeItem(AUTH_KEY);
}
