import { getBackgroundCSS, getBorderCSS, getColorsCSS, getSeparatorCSS, getShadowCSS, getSpaceCSS, getTypoCSS } from '../../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';

import { prefix } from '../../utils/data';

const Style = ({ attributes, id }) => {
	const { background = {}, padding = {}, border = {}, shadow = {}, headerMargin = {}, titleTypo = {}, descTypo = {}, headerSep = true, listIconColors = {}, listTextTypo = {}, listItemsBgColor = {}, iconUploadButton = {} } = attributes

	// Values printed as they are into the CSS: anything that could end the rule ({ } ; < >, url(), @import) is
	// removed. Every real width, alignment and colour stays the same. Numbers fall back to the block.json defaults.
	// src() is refused as well (bpl-tools sanitizeCSSValue lets it through; no real value contains it).
	const cleanCSS = value => { const clean = sanitizeCSSValue(value); return /src\s*\(/i.test(clean) ? '' : clean; };
	const alignment = cleanCSS(attributes.alignment ?? "");
	const width = cleanCSS(attributes.width ?? "");
	const titleColor = cleanCSS(attributes.titleColor ?? "");
	const descColor = cleanCSS(attributes.descColor ?? "");
	const listTextColor = cleanCSS(attributes.listTextColor ?? "");
	const listIconSize = Number.isFinite(attributes.listIconSize) ? attributes.listIconSize : 22;
	const uploadListIconSize = Number.isFinite(attributes.uploadListIconSize) ? attributes.uploadListIconSize : 36;
	const { setIconUpload = "" } = iconUploadButton;

	// bpl-tools getShadowCSS() and getSeparatorCSS() print their parts as they are, so each text part is
	// cleaned like the values above. The saved attributes are not changed, and every real length, style and
	// colour prints exactly as before. A part left unset keeps the bpl-tools default.
	// The controls save only strings and numbers. A string is cleaned like the values above, a finite
	// number prints as before, and any other value (array, object, true…) becomes undefined, so the
	// bpl-tools default for that part is used: nothing but a string or a number reaches the CSS.
	const cleanPart = value => 'string' === typeof value ? cleanCSS(value) : ('number' === typeof value && Number.isFinite(value) ? value : undefined);
	// A saved part that is not a string or a number takes the block's default (fallbacks) when one is given.
	const cleanParts = (object, keys, fallbacks = {}) => keys.reduce((parts, key) => (undefined === parts[key] ? parts : { ...parts, [key]: cleanPart(parts[key]) ?? fallbacks[key] }), object);
	const isClean = (object, keys) => keys.every(key => undefined === object[key] || ('number' === typeof object[key] && Number.isFinite(object[key])) || ('string' === typeof object[key] && cleanPart(object[key]) === object[key].trim()));

	const shadowParts = ['hOffset', 'vOffset', 'blur', 'spreed', 'color'];
	const shadowObject = 'object' === typeof shadow && shadow ? shadow : {};
	// A shadow with a part that is not a CSS value prints the block's default shadow (block.json) instead.
	const shadowCSS = isClean(shadowObject, shadowParts) ? getShadowCSS(cleanParts(shadowObject, shadowParts)) : getShadowCSS({ blur: '10px', color: '#4527a480' });

	// headerSep can be `true` (no separator settings saved); getSeparatorCSS() then uses its defaults, as before.
	const separatorCSS = 'object' === typeof headerSep && headerSep ? getSeparatorCSS(cleanParts(headerSep, ['height', 'style', 'color'], { height: '2px', style: 'solid', color: '#828282' })) : getSeparatorCSS(headerSep);

	const mainSl = `#${id}`;
	const iconListSl = `${mainSl} .${prefix}`;


	const headerSl = `${iconListSl} .ilbIconList__header`;

	const listItemsBgSl = `${iconListSl} ul.ilbIconList__lists li.ilbIconList__list`;

	const defaultImgSl = `${iconListSl} ul.ilbIconList__lists li.ilbIconList__list`;


	const iconSize = 30 < listIconSize ? listIconSize + listIconSize / 2 : listIconSize + listIconSize / 1.5;


	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS('', titleTypo)?.googleFontLink}
		${getTypoCSS('', descTypo)?.googleFontLink}
		${getTypoCSS('', listTextTypo)?.googleFontLink}
		${getTypoCSS(`${headerSl} .ilbIconList__title`, titleTypo)?.styles}
		${getTypoCSS(`${headerSl} .ilbIconList__description`, descTypo)?.styles}
		${getTypoCSS(`${iconListSl} ul.ilbIconList__lists .ilbIconList__text`, listTextTypo)?.styles}


		${defaultImgSl} img{
			width: ${uploadListIconSize}px;
			height: ${uploadListIconSize}px;
		}
		${mainSl}{
			text-align: ${alignment};
		}
		${iconListSl}{
			width: ${['0px', '0%', '0em'].includes(width) ? 'auto' : width};
			${getBackgroundCSS(background)}
			padding: ${getSpaceCSS(padding)};
			${getBorderCSS(border)}
			box-shadow: ${shadowCSS};
		}
		${listItemsBgSl}{
			${getBackgroundCSS(listItemsBgColor)}
		}
		${headerSl}{
			margin: ${getSpaceCSS(headerMargin)};
		}
		${headerSl} .ilbIconList__title{
			color: ${titleColor};
		}
		${headerSl} .ilbIconList__description{
			color: ${descColor};
		}
		${headerSl} .ilbIconList__separator{
			${separatorCSS}
		}
		${iconListSl} ul.ilbIconList__lists .ilbIconList__icon{
		    font-size: ${listIconSize}px;
			width: ${iconSize}px;
			height: ${iconSize}px;
			${setIconUpload === "select" && getColorsCSS(listIconColors)}
		}
		${iconListSl} ul.ilbIconList__lists .ilbIconList__text{
			max-width: calc(100% - ${iconSize + 15}px);
			color: ${listTextColor};
		}
		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;
