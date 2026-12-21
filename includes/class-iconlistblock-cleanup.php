<?php
/**
 * One-time removal of data that version 1.2.12 and earlier stored and nothing reads any more.
 *
 * @package IconListBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Version 1.2.12 and earlier loaded the Freemius Lite SDK, which stored:
 *
 * - option `icon-list-block-redirect`: whether the opt-in page had already been opened;
 * - this plugin's entries in option `fs_lite_accounts`: `fs_lite_accounts[ <section> ]['icon-list-block']`.
 *
 * The SDK is no longer shipped, so both are left over after an update. This removes them once, the
 * first time an administrator opens a wp-admin page. `fs_lite_accounts` is shared by every plugin that
 * uses Freemius Lite: only the `icon-list-block` entries go; other plugins' entries and the shared
 * `users` section stay as they are. Posts, blocks, "Icon List" posts and the plugin settings are never
 * touched, nor are the other options of 1.2.12 (opt-in state, `ilbBlocks`, `ilbDeleteDataOnUninstall`).
 */
class IconListBlock_Cleanup {

	/**
	 * Option that records which cleanup ran. Raise VERSION to run a new cleanup once more.
	 */
	const OPTION = 'iconlistblock_cleanup_version';

	const VERSION = 1;

	/**
	 * Freemius Lite slug of this plugin (its key in fs_lite_accounts).
	 */
	const SLUG = 'icon-list-block';

	/**
	 * Hooks.
	 */
	public function __construct() {
		add_action( 'admin_init', [ $this, 'maybe_clean_up' ] );
	}

	/**
	 * Runs the cleanup once per site, for an administrator on a normal wp-admin page.
	 *
	 * @return void
	 */
	public function maybe_clean_up() {
		if ( wp_doing_ajax() || ! current_user_can( 'manage_options' ) ) {
			return;
		}

		if ( (int) get_option( self::OPTION, 0 ) >= self::VERSION ) {
			return;
		}

		delete_option( self::SLUG . '-redirect' );
		$this->remove_fs_lite_entries();

		update_option( self::OPTION, self::VERSION );
	}

	/**
	 * Removes this plugin's entries from fs_lite_accounts and keeps everything else.
	 *
	 * @return void
	 */
	private function remove_fs_lite_entries() {
		$accounts = get_option( 'fs_lite_accounts' );

		if ( ! is_array( $accounts ) ) {
			return;
		}

		$changed = false;

		foreach ( $accounts as $section => $entries ) {
			// "users" is keyed by Freemius user id and shared by all plugins.
			if ( 'users' === $section || ! is_array( $entries ) || ! array_key_exists( self::SLUG, $entries ) ) {
				continue;
			}

			unset( $accounts[ $section ][ self::SLUG ] );
			$changed = true;
		}

		if ( $changed ) {
			update_option( 'fs_lite_accounts', $accounts );
		}
	}
}

new IconListBlock_Cleanup();
