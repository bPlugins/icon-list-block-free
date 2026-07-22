<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! function_exists( 'ilb_fs' ) ) {

	function ilb_fs() {

		global $ilb_fs;

		if ( ! isset( $ilb_fs ) ) {

			require_once ILB_DIR_PATH . 'vendor/freemius/start.php';

			$ilb_fs = fs_dynamic_init( array(
				'id'                  => '17174',
				'slug'                => 'icon-list-block',
				'premium_slug'        => 'icon-list-block-pro',
				'type'                => 'plugin',
				'public_key'          => 'pk_51f816736288458da2dd37c719fd3',
				'is_premium'          => true,
				'premium_suffix'      => 'Pro',
				'has_premium_version' => true,
				'has_addons'          => false,
				'has_paid_plans'      => true,

				// VERY IMPORTANT (WP.org protection)
				'wp_org_gatekeeper'   => 'OA7#BoRiBNqdf52FvzEf!!074aRLPs8fspif$7K1#4u4Csys1fQlCecVcUTOs2mcpeVHi#C2j9d09fOTvbC0HloPT7fFee5WdS3G',

				'trial'               => array(
					'days'               => 7,
					'is_require_payment' => false,
				),

				'menu'                => array(
					'slug'       => 'edit.php?post_type=icon-list-block',
					'first-path' => 'edit.php?post_type=icon-list-block&page=ilb_demo_page',
					'support'    => false,
				),
			) );
		}

		return $ilb_fs;
	}

	ilb_fs();
	do_action( 'ilb_fs_loaded' );
}