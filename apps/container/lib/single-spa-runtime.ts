"use client";

import type { MicroAppDefinition } from "@instrument/config";
import { registerApplication, start, type LifeCycles } from "single-spa";
import * as systemjs from "systemjs";

type SystemJsModuleLoader = {
  import: (moduleUrl: string) => Promise<LifeCycles>;
};

declare global {
  interface Window {
    System?: SystemJsModuleLoader;
    __instrumentRegisteredApps?: Set<string>;
    __instrumentSingleSpaStarted?: boolean;
  }
}

function getSystemLoader(): SystemJsModuleLoader {
  if (typeof window === "undefined") {
    throw new Error("single-spa runtime can only start in the browser");
  }

  if (!window.System) {
    window.System = systemjs as unknown as SystemJsModuleLoader;
  }

  return window.System;
}

export function bootstrapSingleSpa(apps: MicroAppDefinition[]) {
  if (typeof window === "undefined") {
    return;
  }

  const registeredApps = window.__instrumentRegisteredApps ?? new Set<string>();
  window.__instrumentRegisteredApps = registeredApps;

  const system = getSystemLoader();

  for (const app of apps) {
    if (!app.enabled || registeredApps.has(app.name)) {
      continue;
    }

    registerApplication({
      name: app.name,
      activeWhen: app.activeWhen,
      app: () => system.import(app.moduleUrl),
      customProps: {
        domElementId: app.domElementId,
        route: app.route,
        displayName: app.displayName
      }
    });

    registeredApps.add(app.name);
  }

  if (!window.__instrumentSingleSpaStarted) {
    start();
    window.__instrumentSingleSpaStarted = true;
  }
}
