const path = require("path");
const Dotenv = require("dotenv-webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
	externals: {"node:path": "commonjs path"},
	entry: path.resolve(__dirname, "./src/index.tsx"),
	output: {
		path: path.resolve(__dirname, "./dist"),
		filename: "bundle.js",
		publicPath: "/"
	},
	mode: "development",
	resolve: {
		extensions: [".ts", ".tsx", ".js"],
	},
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				use: "ts-loader",
				exclude: /node_modules/,
			},
			{
				test: /\.css$/i,
				use: ["style-loader", "css-loader"],
			},
			{
				test: /\.(png|jpe?g|gif|svg)$/i,
				use: [
					{
						loader: "file-loader",
					},
				],
			},
		],
	},
	plugins: [
		new Dotenv({
			path: path.resolve(__dirname, ".env")
		}),
		new HtmlWebpackPlugin({
			template: "./src/index.html",
		}),
	],
	devServer: {
		proxy: [{
			context: ['/api'],
			target: 'http://localhost:5200',
		}],
		historyApiFallback: true,
		static: {
			directory: path.join(__dirname, "public"),
		},
		compress: true,
		port: 9000,
		hot: true,
		open: true
	},
};
