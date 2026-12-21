<?php
/**
 * Uninstall Icon List Block.
 *
 * WordPress runs this file (instead of an uninstall callback) when the plugin is deleted. Version
 * 1.2.12 and earlier loaded an SDK that could register an uninstall callback; that code is no longer
 * shipped, so a stale callback would make deleting the plugin fail. When this file exists, WordPress
 * removes that stale callback itself and runs this file instead.
 *
 * No data is deleted: blocks, "Icon List" shortcode posts and settings stay, as in every earlier version.
 *
 * @package IconListBlock
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
