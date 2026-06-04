const webpackProjects = {
  "@instrument/dashboard": {
    federationName: "instrument_dashboard",
    entry: "src/single-spa.tsx",
    outputFile: "dashboard.js",
    htmlTemplate: "public/index.html",
    devServerPort: 9001,
    exposes: {
      "./KpiWidget": "./src/widgets/KpiWidget"
    }
  }
};

module.exports = {
  webpackProjects
};
