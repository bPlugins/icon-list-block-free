// First: the "Load Google Fonts" setting, before any block CSS is built.
import './utils/googleFonts';

import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import IconList from './Components/FrontEnd/IconList';

// Icon List block
document.addEventListener('DOMContentLoaded', () => {
	const iconListEls = document.querySelectorAll('.wp-block-ilb-icon-list');
	iconListEls.forEach(iconListEl => {
		// One broken block must not stop the other blocks on the page.
		let attributes;
		try {
			attributes = JSON.parse(iconListEl.dataset.attributes);
		} catch (e) {
			// eslint-disable-next-line no-console
			console.warn('Icon List Block: invalid block data', e);
			return;
		}

		if (!attributes || 'object' !== typeof attributes) {
			return;
		}

		createRoot(iconListEl).render(<>
			<Style attributes={attributes} id={iconListEl.id} />

			{
				<IconList attributes={attributes} />
			}
		</>);

		iconListEl?.removeAttribute('data-attributes');
	});
});
