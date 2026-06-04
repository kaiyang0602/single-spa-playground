import { getAppsForPath, getNavigationItems } from "@instrument/config";
import Link from "next/link";
import { RuntimeLoader } from "../../components/runtime-loader";
import { loadMicroApps } from "../../lib/menu-config-api";

type ShellPageProps = {
  params: {
    slug?: string[];
  };
};

function buildCurrentPath(slug?: string[]) {
  if (!slug || slug.length === 0) {
    return "/";
  }

  return `/${slug.join("/")}`;
}

export default async function ShellPage({ params }: ShellPageProps) {
  const currentPath = buildCurrentPath(params.slug);
  const resolvedApps = await loadMicroApps();
  const enabledApps = resolvedApps.filter((app) => app.enabled);
  const navigationItems = getNavigationItems(enabledApps);
  const activeApps = getAppsForPath(currentPath, enabledApps);

  return (
    <main className="page">
      <RuntimeLoader apps={enabledApps} />

      <section className="hero">
        <div className="eyebrow">Instrument Platform</div>
        <h1>SSR shell with runtime micro-frontend composition</h1>
        <p>
          The container renders navigation and route-level placeholders on the server, then hands
          off runtime composition to single-spa and SystemJS in the browser.
        </p>

        <div className="hero-grid">
          <article className="stat">
            <strong>{enabledApps.length} enabled micro-apps</strong>
            <span>Loaded from the config API when available, otherwise from local fallback data.</span>
          </article>
          <article className="stat">
            <strong>Next.js root shell</strong>
            <span>Server-rendered layout with client-side orchestration.</span>
          </article>
          <article className="stat">
            <strong>Module Federation ready</strong>
            <span>Dashboard widgets are exposed for plugin composition.</span>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Application registry</h2>
            <p>New menu entries and routes can be persisted through the Nest config API instead of hardcoded routes.</p>
          </div>
          <span className="pill">Current route: {currentPath}</span>
        </div>

        <div className="card-grid">
          {navigationItems.map((item) => (
            <Link className="card menu-link" href={item.href} key={item.href}>
              <strong>{item.label}</strong>
              <span>{item.description}</span>
              <span className="pill">{item.navGroup}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Runtime wiring</h2>
            <p>Each enabled micro-app is registered once and mounted into its configured DOM slot.</p>
          </div>
        </div>

        <div className="runtime-grid">
          {enabledApps.map((app) => (
            <article className="runtime-card" key={app.name}>
              <strong>{app.displayName}</strong>
              <div className="runtime-note">Route: {app.route}</div>
              <div className="runtime-note">Module: {app.moduleUrl}</div>
              <div className="runtime-note">Mount slot: #{app.domElementId}</div>
            </article>
          ))}
        </div>
      </section>

      {activeApps.length > 0 ? (
        activeApps.map((app) => (
          <section className="mount-card" key={app.name}>
            <div className="section-header">
              <div>
                <h2>{app.displayName}</h2>
                <p>{app.description}</p>
              </div>
              <span className="pill">single-spa active</span>
            </div>
            <div className="mount-slot" id={app.domElementId} />
          </section>
        ))
      ) : (
        <section className="mount-card">
          <div className="section-header">
            <div>
              <h2>No micro-app active</h2>
              <p>Select a configured route to mount a registered application into the shell.</p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
