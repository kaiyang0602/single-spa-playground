import { microApps, type MicroAppDefinition } from "@instrument/config";

type RemoteMenuConfig = MicroAppDefinition & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

const menuConfigApiUrl = process.env.MENU_CONFIG_API_URL ?? "http://localhost:3200/api/menu-configs";

function isMicroAppDefinition(value: unknown): value is RemoteMenuConfig {
  if (!value || typeof value !== "object") {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.name === "string" &&
    typeof record.displayName === "string" &&
    typeof record.route === "string" &&
    typeof record.activeWhen === "string" &&
    typeof record.moduleUrl === "string" &&
    typeof record.domElementId === "string" &&
    typeof record.navGroup === "string" &&
    typeof record.source === "string" &&
    typeof record.enabled === "boolean"
  );
}

export async function loadMicroApps() {
  try {
    const response = await fetch(menuConfigApiUrl, {
      cache: "no-store",
      headers: {
        accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`menu config api returned ${response.status}`);
    }

    const payload = (await response.json()) as unknown;

    if (!Array.isArray(payload)) {
      return microApps;
    }

    const remoteApps = payload.filter(isMicroAppDefinition);
    return remoteApps.length > 0 ? remoteApps : microApps;
  } catch {
    return microApps;
  }
}
