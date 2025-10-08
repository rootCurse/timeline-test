const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js',
    clean: true
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx']
  },
  module: {
    rules: [
      { test: /\.tsx?$/, use: 'ts-loader', exclude: /node_modules/ },
      { test: /\.s[ac]ss$/i, use: ['style-loader','css-loader','sass-loader'] },
      { test: /\.(png|jpe?g|svg|gif)$/, type: 'asset/resource' },
      { test: /\.css$/i, use: ["style-loader", "css-loader"] },
    ]
  },
  devServer: {
    static: './dist',
    port: 3000,
    hot: true
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './public/index.html' })
  ]
};
