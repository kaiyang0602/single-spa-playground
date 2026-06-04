#!/usr/bin/env node

import { promises as fs } from "fs";
import path from "path";
import process from "process";

const projectRoot = process.cwd();
const dashboardPackageRoot = path.join(projectRoot, "packages", "dashboard");
const webpackProjectsFilePath = path.join(projectRoot, "packages", "webpack-config", "src", "projects.js");

function printUsage() {
  console.log(`Usage:
  pnpm run scaffold -- widget <name> [--dry-run]
  pnpm run scaffold -- page <name> [--route /your-route] [--dry-run]
`);
}

function parseArgs(argv) {
  const positionals = [];
  const options = {
    dryRun: false,
    route: undefined
  };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];

    if (value === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    if (value === "--route") {
      options.route = argv[index + 1];
      index += 1;
      continue;
    }

    positionals.push(value);
  }

  return {
    kind: positionals[0],
    name: positionals[1],
    options
  };
}

function toWords(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function toPascalCase(value) {
  return toWords(value)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

function toKebabCase(value) {
  return toWords(value)
    .map((part) => part.toLowerCase())
    .join("-");
}

function stripSuffix(value, suffix) {
  return value.toLowerCase().endsWith(suffix.toLowerCase()) ? value.slice(0, -suffix.length) : value;
}

function ensureRoutePath(value) {
  if (!value) {
    return undefined;
  }

  return value.startsWith("/") ? value : `/${value}`;
}

async function fileExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function writeFile(targetPath, content, dryRun) {
  if (dryRun) {
    console.log(`[dry-run] create ${path.relative(projectRoot, targetPath)}`);
    return;
  }

  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, content, "utf8");
}

async function updateFile(targetPath, transform, dryRun) {
  const source = await fs.readFile(targetPath, "utf8");
  const next = transform(source);

  if (next === source) {
    return false;
  }

  if (dryRun) {
    console.log(`[dry-run] update ${path.relative(projectRoot, targetPath)}`);
    return true;
  }

  await fs.writeFile(targetPath, next, "utf8");
  return true;
}

async function scaffoldWidget(rawName, options) {
  const baseName = toPascalCase(stripSuffix(rawName, "Widget"));
  const componentName = `${baseName}Widget`;
  const widgetFilePath = path.join(dashboardPackageRoot, "src", "widgets", `${componentName}.tsx`);

  if (await fileExists(widgetFilePath)) {
    throw new Error(`Widget scaffold already exists at ${path.relative(projectRoot, widgetFilePath)}`);
  }

  const widgetTemplate = `type ${componentName}Props = {
  title?: string;
  description?: string;
};

const cardStyle: React.CSSProperties = {
  padding: 18,
  borderRadius: 18,
  border: "1px solid rgba(16, 32, 51, 0.12)",
  background: "rgba(255, 255, 255, 0.9)"
};

export function ${componentName}({
  title = "${baseName} Widget",
  description = "Replace this placeholder with the real widget content."
}: ${componentName}Props) {
  return (
    <article style={cardStyle}>
      <h3 style={{ margin: 0, color: "#102033" }}>{title}</h3>
      <p style={{ marginTop: 10, marginBottom: 0, color: "#556579" }}>{description}</p>
    </article>
  );
}
`;

  await writeFile(widgetFilePath, widgetTemplate, options.dryRun);

  await updateFile(
    webpackProjectsFilePath,
    (source) => {
      const exposeEntry = `      "./${componentName}": "./src/widgets/${componentName}"`;

      if (source.includes(exposeEntry)) {
        return source;
      }

      const exposesPattern = /exposes:\s*\{([\s\S]*?)\n\s*\}/m;
      const match = source.match(exposesPattern);

      if (!match) {
        throw new Error("Unable to locate the Module Federation exposes block.");
      }

      const inner = match[1].trimEnd();
      const updatedInner = inner.length === 0 ? `\n${exposeEntry}` : `${match[1]},\n${exposeEntry}`;

      return source.replace(exposesPattern, `exposes: {${updatedInner}\n    }`);
    },
    options.dryRun
  );

  console.log(`${options.dryRun ? "Planned" : "Created"} widget scaffold ${componentName}`);
}

async function scaffoldPage(rawName, options) {
  const baseName = toPascalCase(stripSuffix(rawName, "Page"));
  const componentName = `${baseName}Page`;
  const routePath = ensureRoutePath(options.route) ?? `/${toKebabCase(baseName)}`;
  const routeSegments = routePath.replace(/^\//, "");

  if (routeSegments.length === 0) {
    throw new Error("The route must not resolve to the root path.");
  }

  const pageFilePath = path.join(projectRoot, "apps", "container", "app", ...routeSegments.split("/"), "page.tsx");

  if (await fileExists(pageFilePath)) {
    throw new Error(`Page scaffold already exists at ${path.relative(projectRoot, pageFilePath)}`);
  }

  const pageTemplate = `export default function ${componentName}() {
  return (
    <main className="page">
      <section className="hero">
        <div className="eyebrow">Instrument Platform</div>
        <h1>${baseName} Page</h1>
        <p>Replace this scaffold with the real page implementation for the ${routePath} route.</p>
      </section>

      <section className="mount-card">
        <div className="section-header">
          <div>
            <h2>Next steps</h2>
            <p>Connect data sources, mount widgets, or route into a dedicated micro-frontend from here.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
`;

  await writeFile(pageFilePath, pageTemplate, options.dryRun);
  console.log(`${options.dryRun ? "Planned" : "Created"} page scaffold ${componentName} at ${routePath}`);
}

async function main() {
  const { kind, name, options } = parseArgs(process.argv.slice(2));

  if (!kind || !name) {
    printUsage();
    process.exit(1);
  }

  if (kind === "widget") {
    await scaffoldWidget(name, options);
    return;
  }

  if (kind === "page") {
    await scaffoldPage(name, options);
    return;
  }

  printUsage();
  process.exit(1);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});