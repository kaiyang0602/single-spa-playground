export type MicroAppDefinition = {
  name: string;
  displayName: string;
  description: string;
  route: string;
  activeWhen: string;
  moduleUrl: string;
  domElementId: string;
  navGroup: string;
  source: "local" | "remote";
  enabled: boolean;
};

const dashboardModuleUrl =
  process.env.NEXT_PUBLIC_DASHBOARD_MODULE_URL ?? "http://localhost:9001/dashboard.js";

export const microApps: MicroAppDefinition[] = [
  {
    name: "@instrument/dashboard",
    displayName: "Dashboard",
    description: "Central plugin-ready dashboard composed through single-spa.",
    route: "/dashboard",
    activeWhen: "/dashboard",
    moduleUrl: dashboardModuleUrl,
    domElementId: "instrument-dashboard-slot",
    navGroup: "Core",
    source: "local",
    enabled: true
  },
  {
    name: "@instrument/reports-local",
    displayName: "Reports Local",
    description: "Placeholder entry showing how localhost micro-apps can be added by config.",
    route: "/reports",
    activeWhen: "/reports",
    moduleUrl: process.env.NEXT_PUBLIC_REPORTS_MODULE_URL ?? "http://localhost:4100/reports.js",
    domElementId: "instrument-reports-slot",
    navGroup: "Extensions",
    source: "local",
    enabled: false
  }
];

export function getNavigationItems(apps: MicroAppDefinition[] = microApps) {
  return apps
    .filter((app) => app.enabled)
    .map((app) => ({
      href: app.route,
      label: app.displayName,
      description: app.description,
      navGroup: app.navGroup
    }));
}

export function getAppsForPath(pathname: string, apps: MicroAppDefinition[] = microApps) {
  return apps.filter((app) => app.enabled && pathname.startsWith(app.activeWhen));
}
