import { __ } from '@wordpress/i18n';

import Button from '../../../../../bpl-tools/Components/Button/Button';

import '../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

/**
 * Pro card at the end of the General tab. Same markup and style as bpl-tools ProControls/AdvertiseCard
 * (free branch), without its unused premium branch and with neutral wording (WordPress.org guideline 5).
 * The badge has its own class (iconListBlockProBadge, styled in src/editor.scss like bpl-tools' .badge), so
 * theme or plugin CSS for a generic .badge cannot change it.
 */
const ProCard = ({ planLink }) => <div className='bPlAdvertiseCard'>
	<div className='iconListBlockProBadge'>{__('Recommended', 'icon-list-block')}</div>

	<h4>{__('Go for Pro Plan', 'icon-list-block')}</h4>
	<p>{__('Get more with Icon List Block Pro: themes, badges, item backgrounds and custom images.', 'icon-list-block')}</p>

	<Button variant='primary' href={planLink} target='_blank' rel='noopener noreferrer'>
		{__('Get Pro Access', 'icon-list-block')}
	</Button>
</div>;

export default ProCard;
