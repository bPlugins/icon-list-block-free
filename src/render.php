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

/*
 * view.js reads data-attributes with JSON.parse. The JSON_HEX_* flags keep every character of the stored
 * strings, so a character reference stored as text (&lt;span&gt;) stays text and is not turned into markup.
 * The title, description and item texts are HTML and reach the browser exactly as stored (as in the editor).
 * Every other string (links, image addresses, colours, sizes…) gets its character references decoded once,
 * as the browser did before (esc_attr() does not encode an existing reference), so it works as it did.
 */
$iconlistblock_decode = static function ( $value ) use ( &$iconlistblock_decode ) {
	if ( is_string( $value ) ) {
		return html_entity_decode( $value, ENT_QUOTES | ENT_HTML401, 'UTF-8' );
	}
	if ( is_array( $value ) ) {
		foreach ( $value as $iconlistblock_part_key => $iconlistblock_part ) {
			$value[ $iconlistblock_part_key ] = $iconlistblock_decode( $iconlistblock_part );
		}
	}
	return $value;
};
foreach ( $iconlistblock_attributes as $iconlistblock_key => $iconlistblock_value ) {
	if ( in_array( $iconlistblock_key, [ 'title', 'desc' ], true ) ) {
		continue;
	}
	if ( 'lists' === $iconlistblock_key && is_array( $iconlistblock_value ) ) {
		foreach ( $iconlistblock_value as $iconlistblock_index => $iconlistblock_list ) {
			if ( is_array( $iconlistblock_list ) ) {
				foreach ( $iconlistblock_list as $iconlistblock_list_key => $iconlistblock_list_value ) {
					if ( 'text' !== $iconlistblock_list_key ) {
						$iconlistblock_attributes['lists'][ $iconlistblock_index ][ $iconlistblock_list_key ] = $iconlistblock_decode( $iconlistblock_list_value );
					}
				}
			}
		}
		continue;
	}
	$iconlistblock_attributes[ $iconlistblock_key ] = $iconlistblock_decode( $iconlistblock_value );
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $iconlistblock_id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $iconlistblock_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'>
</div>