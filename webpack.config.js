const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const AssetPhpGuardPlugin = require('./tools/asset-php-guard-plugin');
const ScopeEditorCssPlugin = require('./tools/scope-editor-css-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'dashboard': './dashboard/admin.js',
		// The "Icon List" list table: click-to-copy shortcode (dashboard/post.js imports post.scss).
		'shortcode-js': './dashboard/post.js'
	},
	resolve: {
		...defaultConfig.resolve,
		// bpl-tools (../bpl-tools, outside this folder) resolves its packages from this plugin's node_modules,
		// so `npm ci && npm run build` works from a clean clone. One immer for the plugin and bpl-tools.
		modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
		alias: {
			...defaultConfig.resolve?.alias,
			immer: path.resolve(__dirname, 'node_modules/immer'),
		},
	},
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules.map(rule => {
				if (String(rule.test) !== String(/\.(sc|sa)ss$/) || !Array.isArray(rule.use)) {
					return rule;
				}
				// The dashboard fonts (Lato, Roboto) are bundled (dashboard/fonts.scss): any Google Fonts
				// @import in the compiled Sass is dropped. See tools/strip-google-fonts-loader.js.
				const use = [...rule.use];
				use.splice(use.length - 1, 0, path.resolve(__dirname, 'tools/strip-google-fonts-loader.js'));
				return { ...rule, use };
			}),
			// bpl-tools strings have no text domain: add 'icon-list-block' to every __() / _x() / _n() / _nx()
			// call that lacks one (English text unchanged). See tools/add-text-domain-loader.js.
			{
				test: /\.js$/,
				include: path.resolve(__dirname, '../bpl-tools'),
				exclude: /node_modules/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/add-text-domain-loader.js')],
			},
			// bpl-tools ColorsControl swatches: saved colours pass sanitizeCSSValue() before they reach
			// ColorIndicator's style="background: …". See tools/safe-color-indicator-loader.js.
			{
				test: /[\\/]Components[\\/]ColorsControl[\\/]ColorsControl\.js$/,
				include: path.resolve(__dirname, '../bpl-tools'),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/safe-color-indicator-loader.js')],
			},
		],
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		// ABSPATH guard in every generated *.asset.php.
		new AssetPhpGuardPlugin(),
		// bpl-tools' global editor rules scoped to this block; unused rules dropped. See tools/scope-editor-css-plugin.js.
		new ScopeEditorCssPlugin(),
		// Licence texts of the bundled dashboard fonts, next to the font files.
		new CopyWebpackPlugin({ patterns: [{ from: 'dashboard/fonts/OFL-*.txt', to: 'fonts/[name][ext]' }] }),
	],
	optimization: {}
};
