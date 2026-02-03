const path = require("path");

const devConfig = {
  mode: "development",
  cache: {
    type: "filesystem",
  },
  optimization: {
    usedExports: true,
  },
  devtool: "eval-cheap-module-source-map",
  devServer: {
    static: path.join(__dirname, "dist"),
    // open: true,
    compress: true,
    port: 8080,
    hot: true,
  },
};

module.exports = devConfig;
