<?php
/**
 * Plugin Name:       Icon List Block
 * Description:       Show your icon list in web.
 * Version:           1.2.13
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            bPlugins
 * Author URI:        https://bplugins.com
 * License:           GPLv3 or later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       icon-list-block
 *
 * @package IconListBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * Whether Icon List Block Pro is active on this site (single site or network-wide).
 * Pro replaces this free plugin and registers the same block, post type and shortcode, so while it is
 * active the free code does not load at all. Pro defines ilb_fs() when it loads first; the folder check
 * covers every load order (and a network-active free plugin, which loads before a site-active Pro).
 * A closure, so no global function is declared just for this check.
 */
$iconlistblock_pro_active = ( static function () {
	if ( function_exists( 'ilb_fs' ) ) {
		return true;
	}

	$active = (array) get_option( 'active_plugins', [] );

	if ( is_multisite() ) {
		$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
	}

	foreach ( $active as $plugin ) {
		if ( is_string( $plugin ) && 0 === strpos( $plugin, 'icon-list-block-pro/' ) ) {
			return true;
		}
	}

	return false;
} )();

if ( ! $iconlistblock_pro_active && ! defined( 'ICONLISTBLOCK_VERSION' ) ) {
	define( 'ICONLISTBLOCK_VERSION', '1.2.13' );
	define( 'ICONLISTBLOCK_FILE', __FILE__ );
	define( 'ICONLISTBLOCK_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'ICONLISTBLOCK_DIR_PATH', plugin_dir_path( __FILE__ ) );

	// Names used by version 1.2.12 and earlier, kept for code that reads them.
	if ( ! defined( 'ILB_VERSION' ) ) {
		define( 'ILB_VERSION', ICONLISTBLOCK_VERSION );
	}
	if ( ! defined( 'ILB_DIR_URL' ) ) {
		define( 'ILB_DIR_URL', ICONLISTBLOCK_DIR_URL );
	}
	if ( ! defined( 'ILB_DIR_PATH' ) ) {
		define( 'ILB_DIR_PATH', ICONLISTBLOCK_DIR_PATH );
	}

	require_once ICONLISTBLOCK_DIR_PATH . 'includes/class-iconlistblock-settings.php';

	/**
	 * Registers the block, the "Icon List" shortcode post type, the shortcode and the dashboard.
	 */
	class IconListBlock_Plugin {

		/**
		 * Post type of the shortcode generator (stored in the database: never rename).
		 */
		const POST_TYPE = 'icon-list-block';

		/**
		 * Block name (stored in post content: never rename).
		 */
		const BLOCK = 'ilb/icon-list';

		/**
		 * Dashboard page slug (unchanged since 1.2.0, so bookmarks keep working).
		 */
		const DASHBOARD_SLUG = 'ilb_demo_page';

		/**
		 * Hooks.
		 */
		public function __construct() {
			add_action( 'init', [ $this, 'register_post_type' ] );
			add_action( 'init', [ $this, 'register_block' ] );
			add_shortcode( 'icon-list', [ $this, 'shortcode' ] );

			add_action( 'admin_menu', [ $this, 'add_submenu' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'admin_enqueue_scripts' ] );

			add_filter( 'manage_icon-list-block_posts_columns', [ $this, 'manage_columns' ], 10 );
			add_action( 'manage_icon-list-block_posts_custom_column', [ $this, 'manage_custom_column' ], 10, 2 );
		}

		/**
		 * Registers the block, its Font Awesome style and the settings its scripts need.
		 *
		 * @return void
		 */
		public function register_block() {
			// Font Awesome Free 6.4.2 (icons used by the list items). Registered before the block so the
			// block.json "style" can depend on it, on the front end and inside the editor iframe.
			wp_register_style( 'icon-list-block-fontawesome', ICONLISTBLOCK_DIR_URL . 'assets/css/font-awesome.min.css', [], '6.4.2' );

			register_block_type( ICONLISTBLOCK_DIR_PATH . 'build' );

			$editor_handle = generate_block_asset_handle( self::BLOCK, 'editorScript' );
			$view_handle   = generate_block_asset_handle( self::BLOCK, 'viewScript' );

			wp_set_script_translations( $editor_handle, 'icon-list-block', ICONLISTBLOCK_DIR_PATH . 'languages' );

			$google_fonts = IconListBlock_Settings::google_fonts();
			$can_manage   = current_user_can( 'manage_options' );

			// "Load Google Fonts" setting, read by src/utils/googleFonts.js before any block CSS is printed.
			wp_add_inline_script(
				$view_handle,
				'window.iconListBlockGoogleFonts = ' . wp_json_encode( [ 'enabled' => $google_fonts ] ) . ';',
				'before'
			);

			wp_add_inline_script(
				$editor_handle,
				'window.iconListBlockGoogleFonts = ' . wp_json_encode(
					[
						'enabled'     => $google_fonts,
						'settingsUrl' => $can_manage ? $this->dashboard_url( 'settings' ) : '',
					]
				) . ';' .
				'window.iconListBlockEditor = ' . wp_json_encode(
					[
						'pricingUrl' => $can_manage ? $this->dashboard_url( 'pricing' ) : 'https://bplugins.com/products/icon-list-block/pricing/',
					]
				) . ';',
				'before'
			);
		}

		/**
		 * Address of a dashboard page.
		 *
		 * @param string $route Dashboard route, e.g. "pricing".
		 * @return string
		 */
		private function dashboard_url( $route ) {
			return admin_url( 'edit.php?post_type=' . self::POST_TYPE . '&page=' . self::DASHBOARD_SLUG . '#/' . $route );
		}

		/**
		 * Registers the "Icon List" post type: the shortcode generator, locked to one Icon List block.
		 *
		 * @return void
		 */
		public function register_post_type() {
			register_post_type(
				self::POST_TYPE,
				[
					'label'         => __( 'Icon List', 'icon-list-block' ),
					'labels'        => [
						'name'           => __( 'Icon List', 'icon-list-block' ),
						'singular_name'  => __( 'Icon List', 'icon-list-block' ),
						'menu_name'      => __( 'Icon List', 'icon-list-block' ),
						'all_items'      => __( 'ShortCode Generator', 'icon-list-block' ),
						'add_new'        => __( 'Add New ShortCode', 'icon-list-block' ),
						'add_new_item'   => __( 'Add New ShortCode', 'icon-list-block' ),
						'edit_item'      => __( 'Edit Icon List', 'icon-list-block' ),
						'not_found'      => __( 'No icon lists found.', 'icon-list-block' ),
						'item_published' => __( 'Icon List Published', 'icon-list-block' ),
						'item_updated'   => __( 'Icon List Updated', 'icon-list-block' ),
					],
					'public'        => false,
					'show_ui'       => true,
					'show_in_rest'  => true,
					'rewrite'       => false,
					'menu_icon'     => 'dashicons-editor-ul',
					'template'      => [ [ self::BLOCK ] ],
					'template_lock' => 'all',
				]
			);
		}

		/**
		 * [icon-list id="N"]: renders the Icon List block saved in post N.
		 *
		 * N is normally an "Icon List" shortcode post; a post of another viewable post type also works, as
		 * before. Drafts, private and scheduled posts render only for users who may read them.
		 *
		 * @param array|string $atts Shortcode attributes.
		 * @return string
		 */
		public function shortcode( $atts ) {
			$atts    = shortcode_atts( [ 'id' => 0 ], $atts, 'icon-list' );
			$post_id = absint( $atts['id'] );
			$post    = $post_id ? get_post( $post_id ) : null;

			if ( ! $post ) {
				return '';
			}

			if ( self::POST_TYPE !== $post->post_type && ! is_post_type_viewable( $post->post_type ) ) {
				return '';
			}

			if ( post_password_required( $post ) ) {
				return get_the_password_form( $post );
			}

			if ( 'publish' !== $post->post_status && ! current_user_can( 'read_post', $post_id ) ) {
				return '';
			}

			foreach ( parse_blocks( $post->post_content ) as $block ) {
				if ( self::BLOCK === ( $block['blockName'] ?? '' ) ) {
					return render_block( $block );
				}
			}

			return '';
		}

		/**
		 * Adds the ShortCode column to the "Icon List" list table.
		 *
		 * @param array $columns Columns.
		 * @return array
		 */
		public function manage_columns( $columns ) {
			unset( $columns['date'] );
			$columns['shortcode'] = __( 'ShortCode', 'icon-list-block' );
			$columns['date']      = __( 'Date', 'icon-list-block' );

			return $columns;
		}

		/**
		 * Prints the click-to-copy shortcode (handled by build/shortcode-js.js).
		 *
		 * @param string $column  Column name.
		 * @param int    $post_id Post ID.
		 * @return void
		 */
		public function manage_custom_column( $column, $post_id ) {
			if ( 'shortcode' !== $column ) {
				return;
			}

			printf(
				'<div class="iconListBlockAdminShortcode"><input value="%1$s" readonly aria-label="%2$s"><span class="iconListBlockTooltip">%3$s</span></div>',
				esc_attr( '[icon-list id=' . absint( $post_id ) . ']' ),
				esc_attr__( 'Shortcode', 'icon-list-block' ),
				esc_html__( 'Copy To Clipboard', 'icon-list-block' )
			);
		}

		/**
		 * Adds the "Help & Demos" dashboard.
		 *
		 * @return void
		 */
		public function add_submenu() {
			add_submenu_page(
				'edit.php?post_type=' . self::POST_TYPE,
				__( 'Help & Demos', 'icon-list-block' ),
				__( 'Help & Demos', 'icon-list-block' ),
				'manage_options',
				self::DASHBOARD_SLUG,
				[ $this, 'render_dashboard' ]
			);
		}

		/**
		 * Container of the dashboard React app (build/dashboard.js).
		 *
		 * @return void
		 */
		public function render_dashboard() {
			$info = [
				'version'          => ICONLISTBLOCK_VERSION,
				'adminUrl'         => admin_url(),
				'googleFonts'      => IconListBlock_Settings::google_fonts(),
				'googleFontsNonce' => wp_create_nonce( IconListBlock_Settings::NONCE ),
			];
			?>
			<div id="ilbDashboard" data-info="<?php echo esc_attr( wp_json_encode( $info ) ); ?>"></div>
			<?php
		}

		/**
		 * Admin assets: the shortcode column on the "Icon List" screens, the dashboard on its own page.
		 *
		 * @param string $hook Current admin page.
		 * @return void
		 */
		public function admin_enqueue_scripts( $hook ) {
			$screen = get_current_screen();

			if ( $screen && self::POST_TYPE === $screen->post_type && 'edit' === $screen->base ) {
				$this->enqueue_build_asset( 'shortcode-js', 'icon-list-block-shortcode' );
			}

			if ( 'icon-list-block_page_' . self::DASHBOARD_SLUG === $hook ) {
				// wp-util provides wp.ajax (used by the Settings page through bpl-tools useWPAjax). It is a
				// runtime global, not an import, so it is not in build/dashboard.asset.php.
				$this->enqueue_build_asset( 'dashboard', 'icon-list-block-dashboard', [ 'wp-util' ] );
				wp_set_script_translations( 'icon-list-block-dashboard', 'icon-list-block', ICONLISTBLOCK_DIR_PATH . 'languages' );
			}
		}

		/**
		 * Enqueues build/{name}.js and build/{name}.css with the dependencies and version from build/{name}.asset.php.
		 *
		 * @param string $name       Build entry name.
		 * @param string $handle     Script and style handle.
		 * @param array  $extra_deps Script dependencies not listed in the asset file.
		 * @return void
		 */
		private function enqueue_build_asset( $name, $handle, $extra_deps = [] ) {
			$asset_file = ICONLISTBLOCK_DIR_PATH . 'build/' . $name . '.asset.php';
			$asset      = file_exists( $asset_file ) ? require $asset_file : [];
			$deps       = array_values( array_unique( array_merge( isset( $asset['dependencies'] ) ? $asset['dependencies'] : [], $extra_deps ) ) );
			$version    = isset( $asset['version'] ) ? $asset['version'] : ICONLISTBLOCK_VERSION;

			wp_enqueue_script( $handle, ICONLISTBLOCK_DIR_URL . 'build/' . $name . '.js', $deps, $version, true );

			if ( file_exists( ICONLISTBLOCK_DIR_PATH . 'build/' . $name . '.css' ) ) {
				wp_enqueue_style( $handle, ICONLISTBLOCK_DIR_URL . 'build/' . $name . '.css', [], $version );
			}
		}
	}

	new IconListBlock_Plugin();

	/**
	 * Adds the "Upgrade to Pro" link to this plugin's row on the Plugins screen.
	 *
	 * @param array  $links Action links.
	 * @param string $file  Plugin basename of the row.
	 * @return array
	 */
	function iconlistblock_plugin_action_links( $links, $file ) {
		if ( plugin_basename( __FILE__ ) === $file ) {
			$links['help-and-demos'] = sprintf(
				'<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
				esc_url( 'https://bplugins.com/products/icon-list-block/pricing/?utm_source=admin&utm_medium=plugins' ),
				esc_attr( 'color:#d63638;font-weight:bold;' ),
				esc_html__( 'Upgrade to Pro', 'icon-list-block' )
			);
		}

		return $links;
	}

	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'iconlistblock_plugin_action_links', 10, 2 );
}
