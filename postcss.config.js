const path = require("path");

module.exports = {
  plugins: [
    require("@tailwindcss/postcss")({
      base: path.resolve(__dirname),
    }),
    require("postcss-flexbugs-fixes"),
    require("postcss-preset-env")({
      autoprefixer: { flexbox: "no-2009" },
      stage: 3,
    }),
    require("postcss-normalize"),
  ],
};
