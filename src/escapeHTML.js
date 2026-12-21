/**
 * Sanitises the HTML of the list title, description and item texts before it is rendered.
 *
 * Same result as before for every safe text: the tags b, strong, i, em, span, a and br are kept with their
 * quoted style, href, target, rel and class attributes (other attributes are removed); every other opening
 * tag is shown as text (&lt;tag …&gt;), closing tags are left as they are.
 *
 * Also removed (version 1.2.13): unquoted and valueless attributes (onclick=…), links whose address is not
 * http(s), mailto, tel, relative or #, and styles that load or run something (url(), expression(), @import,
 * javascript:, and since the release after 1.2.13 also src(), image(), cross-fade(), element() and paint()).
 */
const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
const allowedAttrs = ['style', 'href', 'target', 'rel', 'class'];
const safeProtocols = ['http', 'https', 'mailto', 'tel'];

// Decodes the character references a browser would decode in an attribute value (enough to spot a
// hidden "javascript:"), so the checks below see what the browser sees.
const decodeEntities = (value) => value
	.replace(/&#x([0-9a-f]+);?/gi, (m, hex) => String.fromCodePoint(parseInt(hex, 16) || 0))
	.replace(/&#(\d+);?/g, (m, dec) => String.fromCodePoint(parseInt(dec, 10) || 0))
	.replace(/&(colon|tab|newline|lpar|rpar|sol|period|amp);/gi, (m, name) => ({ colon: ':', tab: '\t', newline: '\n', lpar: '(', rpar: ')', sol: '/', period: '.', amp: '&' })[name.toLowerCase()]);

const isSafeHref = (value) => {
	// eslint-disable-next-line no-control-regex
	const url = decodeEntities(value).replace(/[\u0000-\u0020\u007F]+/g, '');
	const scheme = url.match(/^([^/?#]*?):/);

	return !scheme || safeProtocols.includes(scheme[1].toLowerCase());
};

const isSafeStyle = (value) => !/(?:url|src|image|image-set|cross-fade|element|paint|expression|-moz-binding|behavior)\s*\(|@import|javascript:|behavior\s*:/i.test(decodeEntities(value).replace(/\\/g, ''));

const isSafeAttr = (name, value) => {
	switch (name) {
		case 'href':
			return isSafeHref(value);
		case 'style':
			return isSafeStyle(value);
		default:
			return true;
	}
};

export const escapeHTML = (input = '') => {
	if (!input) {
		return '';
	}

	// Regular expression to match all HTML tags and their attributes
	return input?.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (match, tagName, attrs) => {
		// If the tag is allowed, keep it, but sanitize its attributes
		if (allowedTags.includes(tagName.toLowerCase())) {
			// Quoted attributes are kept only when allowed and safe; anything else (unquoted or valueless
			// attributes) is removed. The spaces between attributes and a closing "/" are kept as they are.
			const sanitizedAttrs = attrs.replace(/([a-z0-9-]+)\s*=\s*("[^"]*"|'[^']*')|[^\s/]+/gi, (attrMatch, attrName, quoted) => {
				if (!attrName) {
					return '';
				}

				const name = attrName.toLowerCase();

				return allowedAttrs.includes(name) && isSafeAttr(name, quoted.slice(1, -1)) ? attrMatch : '';
			});

			return `<${tagName}${sanitizedAttrs}>`;
		}

		return match?.replace(/</g, '&lt;').replace(/>/g, '&gt;');
	});
}
