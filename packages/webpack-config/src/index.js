const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { container } = require("webpack");
const { webpackProjects } = require("./projects");

const { ModuleFederationPlugin } = container;

function createInstrumentWebpackConfig(packageName, argv = {}) {
  const project = webpackProjects[packageName];

  if (!project) {
    throw new Error(`Unknown webpack project: ${packageName}`);
  }

  const mode = argv.mode || "development";
  const packageRoot = process.cwd();

  return {
    mode,
    context: packageRoot,
    entry: path.resolve(packageRoot, project.entry),
    output: {
      path: path.resolve(packageRoot, "dist"),
      filename: project.outputFile,
      publicPath: "auto",
      library: {
        type: "system"
      },
      clean: true
    },
    resolve: {
      extensions: [".ts", ".tsx", ".js"]
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          loader: "ts-loader",
          exclude: /node_modules/
        }
      ]
    },
    plugins: [
      new ModuleFederationPlugin({
        name: project.federationName,
        filename: "remoteEntry.js",
        exposes: project.exposes
      }),
      new HtmlWebpackPlugin({
        template: path.resolve(packageRoot, project.htmlTemplate),
        inject: false
      })
    ],
    devServer: project.devServerPort
      ? {
          port: project.devServerPort,
          static: {
            directory: path.resolve(packageRoot, "dist")
          },
          headers: {
            "Access-Control-Allow-Origin": "*"
          },
          hot: false,
          liveReload: false,
          devMiddleware: {
            writeToDisk: true
          }
        }
      : undefined
  };
}

module.exports = {
  createInstrumentWebpackConfig,
  webpackProjects
};