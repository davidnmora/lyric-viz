import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import CopyWebpackPlugin from "copy-webpack-plugin";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function configure(params) {
  return {
    target: "web",
    entry: {
      app: ["./src/app.tsx"],
    },
    output: {
      path: params.buildDir,
      filename: "static/js/[name].[contenthash].js",
      chunkFilename: "static/js/[name].[contenthash].js",
      assetModuleFilename: "static/assets/[name].[contenthash][ext]",
      webassemblyModuleFilename: "static/wasm/[hash].wasm",
      clean: true,
    },
    resolve: {
      extensions: [".ts", ".tsx", ".js", ".mjs", ".jsx", ".css", ".wasm"],
    },
    module: {
      rules: [
        {
          test: /\.m?js/,
          resolve: {
            fullySpecified: false,
          },
        },
        {
          test: /\.tsx?$/,
          loader: "ts-loader",
          options: params.tsLoaderOptions,
        },
        {
          test: /\.css$/,
          use: [
            params.extractCss ? MiniCssExtractPlugin.loader : "style-loader",
            {
              loader: "css-loader",
              options: {
                modules: {
                  mode: "local",
                  auto: true,
                  exportGlobals: true,
                  localIdentName: params.cssIdentifier,
                  localIdentContext: path.resolve(__dirname, "src"),
                },
              },
            },
          ],
        },
        {
          test: /.*\.wasm$/,
          type: "asset/resource",
          generator: {
            filename: "static/wasm/[name].[contenthash][ext]",
          },
        },
      ],
    },
    optimization: {
      usedExports: "global",
      chunkIds: "deterministic",
      moduleIds: "deterministic",
      splitChunks: {
        chunks: "all",
        cacheGroups: {
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
          },
          default: {
            priority: -20,
            reuseExistingChunk: true,
          },
        },
      },
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./static/index.html",
        filename: "./index.html",
      }),
      new MiniCssExtractPlugin({
        filename: "./static/css/[id].[contenthash].css",
        chunkFilename: "./static/css/[id].[contenthash].css",
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: "./static/favicons",
            to: "./static/favicons",
          },
          { from: "./deepscatter-tiles", to: "./deepscatter-tiles" },
        ],
      }),
    ],
    experiments: {
      asyncWebAssembly: true,
    },
  };
}
