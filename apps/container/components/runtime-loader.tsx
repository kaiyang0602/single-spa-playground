"use client";

import type { MicroAppDefinition } from "@instrument/config";
import { useEffect } from "react";
import { bootstrapSingleSpa } from "../lib/single-spa-runtime";

export function RuntimeLoader({ apps }: { apps: MicroAppDefinition[] }) {
  useEffect(() => {
    bootstrapSingleSpa(apps);
  }, [apps]);

  return null;
}
