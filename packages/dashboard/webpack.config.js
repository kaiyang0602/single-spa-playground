const { createInstrumentWebpackConfig } = require("@instrument/webpack-config");

module.exports = (_, argv) => createInstrumentWebpackConfig("@instrument/dashboard", argv);
