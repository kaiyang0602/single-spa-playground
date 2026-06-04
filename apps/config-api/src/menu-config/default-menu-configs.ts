import type { MenuConfigRecord } from "./menu-config.types";

const timestamp = "2026-04-30T00:00:00.000Z";

export const defaultMenuConfigs: MenuConfigRecord[] = [
  {
    id: "dashboard",
    name: "@instrument/dashboard",
    displayName: "Dashboard",
    description: "Central plugin-ready dashboard composed through single-spa.",
    route: "/dashboard",
    activeWhen: "/dashboard",
    moduleUrl: "http://localhost:9001/dashboard.js",
    domElementId: "instrument-dashboard-slot",
    navGroup: "Core",
    source: "local",
    enabled: true,
    createdAt: timestamp,
    updatedAt: timestamp
  },
  {
    id: "reports-local",
    name: "@instrument/reports-local",
    displayName: "Reports Local",
    description: "Placeholder entry showing how localhost micro-apps can be added by config.",
    route: "/reports",
    activeWhen: "/reports",
    moduleUrl: "http://localhost:4100/reports.js",
    domElementId: "instrument-reports-slot",
    navGroup: "Extensions",
    source: "local",
    enabled: false,
    createdAt: timestamp,
    updatedAt: timestamp
  }
];
