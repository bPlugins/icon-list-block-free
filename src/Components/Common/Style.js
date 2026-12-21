import { getBackgroundCSS, getBorderCSS, getColorsCSS, getSeparatorCSS, getShadowCSS, getSpaceCSS, getTypoCSS } from '../../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';

import { prefix } from '../../utils/data';

const Style = ({ attributes, id }) => {
	const { background = {}, padding = {}, border = {}, shadow = {}, headerMargin = {}, titleTypo = {}, descTypo = {}, headerSep = true, listIconColors = {}, listTextTypo = {}, listItemsBgColor = {}, iconUploadButton = {} } = attributes

	// Values printed as they are into the CSS: anything that could end the rule ({ } ; < >, url(), @import) is
	// removed. Every real width, alignment and colour stays the same. Numbers fall back to the block.json defaults.
	const alignment = sanitizeCSSValue(attributes.alignment ?? "");
	const width = sanitizeCSSValue(attributes.width ?? "");
	const titleColor = sanitizeCSSValue(attributes.titleColor ?? "");
	const descColor = sanitizeCSSValue(attributes.descColor ?? "");
	const listTextColor = sanitizeCSSValue(attributes.listTextColor ?? "");
	const listIconSize = Number.isFinite(attributes.listIconSize) ? attributes.listIconSize : 22;
	const uploadListIconSize = Number.isFinite(attributes.uploadListIconSize) ? attributes.uploadListIconSize : 36;
	const { setIconUpload = "" } = iconUploadButton;

	const mainSl = `#${id}`;
	const iconListSl = `${mainSl} .${prefix}`;


	const headerSl = `${iconListSl} .header`;

	const listItemsBgSl = `${iconListSl} ul.lists li.list`;

	const defaultImgSl = `${iconListSl} ul.lists li.list`;


	const iconSize = 30 < listIconSize ? listIconSize + listIconSize / 2 : listIconSize + listIconSize / 1.5;


	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS('', titleTypo)?.googleFontLink}
		${getTypoCSS('', descTypo)?.googleFontLink}
		${getTypoCSS('', listTextTypo)?.googleFontLink}
		${getTypoCSS(`${headerSl} .title`, titleTypo)?.styles}
		${getTypoCSS(`${headerSl} .description`, descTypo)?.styles}
		${getTypoCSS(`${iconListSl} ul.lists .text`, listTextTypo)?.styles}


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
			box-shadow: ${getShadowCSS(shadow)};
		}
		${listItemsBgSl}{
			${getBackgroundCSS(listItemsBgColor)}
		}
		${headerSl}{
			margin: ${getSpaceCSS(headerMargin)};
		}
		${headerSl} .title{
			color: ${titleColor};
		}
		${headerSl} .description{
			color: ${descColor};
		}
		${headerSl} .separator{
			${getSeparatorCSS(headerSep)}
		}
		${iconListSl} ul.lists .icon{
		    font-size: ${listIconSize}px;
			width: ${iconSize}px;
			height: ${iconSize}px;
			${setIconUpload === "select" && getColorsCSS(listIconColors)}
		}
		${iconListSl} ul.lists .text{
			max-width: calc(100% - ${iconSize + 15}px);
			color: ${listTextColor};
		}
		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;
