import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { DashboardApp } from "./DashboardApp";

type MountProps = {
  domElementId?: string;
};

let root: Root | null = null;

function getContainer(props: MountProps) {
  const domElementId = props.domElementId ?? "instrument-dashboard-slot";
  const element = document.getElementById(domElementId);

  if (element) {
    return element;
  }

  const fallback = document.createElement("div");
  fallback.id = domElementId;
  document.body.appendChild(fallback);
  return fallback;
}

export async function bootstrap() {
  return Promise.resolve();
}

export async function mount(props: MountProps) {
  const container = getContainer(props);
  root = createRoot(container);
  root.render(
    <React.StrictMode>
      <DashboardApp />
    </React.StrictMode>
  );
}

export async function unmount() {
  root?.unmount();
  root = null;
}
