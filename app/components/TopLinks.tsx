const REPO_URL = "https://github.com/Deepro713/kawaiiculator";
const PORTAL_URL = "https://projects.deepromallick.com";

/**
 * The two links that belong on every page: source, and the way back to the
 * portal this app is served from. Plain <a>, not next/link — the portal is a
 * different origin served by Caddy, outside this app's basePath and router.
 */
export default function TopLinks() {
  return (
    <span className="top-links">
      <a className="pill-link" href={REPO_URL} target="_blank" rel="noreferrer">
        ★ GitHub
      </a>
      <a className="pill-link" href={PORTAL_URL}>
        ← Back to projects
      </a>
    </span>
  );
}
