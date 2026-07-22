import { createRoot } from 'react-dom/client';

import './style.scss';
import Style from './Components/Common/Style';
import IconList from './Components/FrontEnd/IconList';
import ProNotice from './utils/ProNotice/ProNotice';

// Icon List block
document.addEventListener('DOMContentLoaded', () => {
	const iconListEls = document.querySelectorAll('.wp-block-ilb-icon-list');
	iconListEls.forEach(iconListEl => {
		const attributes = JSON.parse(iconListEl.dataset.attributes);
		const isPremium = iconListEl.dataset.ispremium==1;
		

		const { themes } = attributes;
		const { theme } = themes;

		const proThemes = ['theme2', 'theme3', 'theme4', 'theme5', 'theme6', 'theme7'];
		const premiumTheme = !isPremium && proThemes.includes(theme);

		createRoot(iconListEl).render(<>
			<Style attributes={attributes} id={iconListEl.id} />

			{/* <IconList attributes={attributes} /> */}

			{
				premiumTheme ? <ProNotice /> : <IconList attributes={attributes} />
			}
		</>);

		iconListEl?.removeAttribute('data-attributes');
		iconListEl.removeAttribute('data-ispremium')
	});
});