Instrument Platform Architecture Description

The Instrument is a scalable micro-frontend platform designed to support dynamic application composition and extensibility across enterprise-level web systems.

The platform is built on Next.js and leverages server-side rendering (SSR) to improve performance, SEO, and initial load experience. The root application (container) is implemented using React, serving as the foundational shell for all integrated micro-applications.

To enable micro-frontend architecture, the system integrates single-spa along with SystemJS, allowing multiple independent sub-applications to be registered, loaded, and executed dynamically at runtime.

Key Features
Micro-Frontend Architecture
Each sub-application is independently developed, deployed, and integrated via configuration. This ensures high scalability and team autonomy.
Dynamic Configuration System
New sub-applications can be registered through configuration files. For example, local development environments can be integrated using endpoints such as localhost, enabling dynamic menu generation and routing to corresponding micro-apps.
Monorepo Management
The entire project is managed using pnpm with a monorepo structure, improving dependency management, code sharing, and development efficiency across multiple applications.
Dashboard with Plugin Architecture
A central dashboard is implemented using Webpack Module Federation, enabling a plugin-like architecture.
This allows independent modules (widgets, panels, or tools) to be dynamically loaded and composed into the dashboard without requiring redeployment of the host application.
Benefits
High Extensibility: Easily add or remove sub-applications without impacting the core system
Independent Deployment: Each micro-app can be released separately
Improved Developer Experience: Monorepo + shared tooling
Flexible Integration: Supports both local and remote micro-app configurations
Plugin Ecosystem Ready: Dashboard supports dynamic feature injection via Module Federation