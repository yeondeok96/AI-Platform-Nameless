async function readErrorText(res) {
  try {
    return await res.text();
  } catch {
    return "";
  }
}

function devFallbackBases() {
  return ["http://localhost:5001", "http://localhost:5000"];
}

async function tryFetchJsonOnce(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const txt = await readErrorText(res);
    throw new Error(`HTTP ${res.status} ${txt}`);
  }
  return await res.json();
}

async function fetchJsonWithFallback(path, options = {}) {
  // 1) 프록시 경로로 먼저 시도
  try {
    return await tryFetchJsonOnce(path, options);
  } catch (e) {
    // 2) 개발 fallback
    const bases = devFallbackBases();
    let lastErr = e;
    for (const b of bases) {
      try {
        return await tryFetchJsonOnce(`${b}${path}`, options);
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr;
  }
}

export async function register({ email, password, marketing_opt_in }) {
  return await fetchJsonWithFallback("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, marketing_opt_in: !!marketing_opt_in }),
  });
}

export async function login({ email, password }) {
  return await fetchJsonWithFallback("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function me(token) {
  return await fetchJsonWithFallback("/api/auth/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}
