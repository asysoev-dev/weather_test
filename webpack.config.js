const { merge } = require("webpack-merge");
const commonConfig = require("./build/webpack.base.config.js");
const productionConfig = require("./build/webpack.prod.config.js");
const developmentConfig = require("./build/webpack.dev.config.js");

module.exports = (env) => {
  const isProduction = env && env.WEBPACK_BUILD;

  const baseConfig = commonConfig(isProduction);

  const config = isProduction ? productionConfig : developmentConfig;
  return merge(baseConfig, config);
};
