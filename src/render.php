<?php
/**
 * Front-end markup of the Icon List block: an empty container that build/view.js fills from data-attributes.
 *
 * @package IconListBlock
 *
 * @var array $attributes Block attributes.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$iconlistblock_id         = wp_unique_id( 'ilbIconList-' );
$iconlistblock_attributes = $attributes;

// Sanitize all links.
if ( isset( $iconlistblock_attributes['lists'] ) && is_array( $iconlistblock_attributes['lists'] ) ) {
	foreach ( $iconlistblock_attributes['lists'] as $iconlistblock_key => $iconlistblock_list ) {
		if ( is_array( $iconlistblock_list ) && isset( $iconlistblock_list['link'] ) ) {
			$iconlistblock_attributes['lists'][ $iconlistblock_key ]['link'] = esc_url_raw(
				$iconlistblock_list['link'],
				[ 'http', 'https', 'mailto', 'tel' ] // Only allow safe protocols.
			);
		}
	}
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $iconlistblock_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $iconlistblock_attributes ) ); ?>'>
</div>