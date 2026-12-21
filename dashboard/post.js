import { __ } from '@wordpress/i18n';

import './post.scss';

// "Icon List" list table: a click on a shortcode copies it (markup printed by IconListBlock_Plugin::manage_custom_column).
document.addEventListener('click', e => {
	const input = e.target?.closest?.('.iconListBlockAdminShortcode input');

	if (!input) {
		return;
	}

	const tooltip = input.parentElement.querySelector('.iconListBlockTooltip');
	const done = () => {
		if (tooltip) {
			tooltip.textContent = __('Copied Successfully!', 'icon-list-block');
			setTimeout(() => {
				tooltip.textContent = __('Copy To Clipboard', 'icon-list-block');
			}, 1500);
		}
	};

	input.select();
	input.setSelectionRange(0, 99999); // For mobile devices

	if (window.navigator?.clipboard?.writeText && window.isSecureContext) {
		window.navigator.clipboard.writeText(input.value).then(done, () => {
			document.execCommand('copy');
			done();
		});
	} else {
		document.execCommand('copy');
		done();
	}
});
