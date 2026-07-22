import Themes from '../Common/Themes';
import { prefix } from '../../utils/data';
import { escapeHTML } from '../../escapeHTML';

const IconList = ({ attributes }) => {
	const { isTitle = true, title = "", isDesc = true, desc = "", lists = [], isListLinkInNewTab = false, position = "", isHeaderSep = true, themes = {} } = attributes;
	const { theme = 'default' } = themes;
	return <>
		<div className={`${prefix} ${position}`}>

			{isTitle || isDesc ? <div className='header'>
				{isTitle && title && <h3 className='title' dangerouslySetInnerHTML={{ __html: escapeHTML(title) }} />}

				{isDesc && desc && <p className='description' dangerouslySetInnerHTML={{ __html: escapeHTML(desc) }} />}

				{isHeaderSep && <span className='separator' />}
			</div> : null}

			<ul className={`lists ${theme}`}>
				{lists?.map((list, index) => {
					const { text = "", link = "", des = "", badgeTitle = "", theme6BtnTitle = "" } = list;

					const textEl = 'theme2' === theme ? <h3 className='text' dangerouslySetInnerHTML={{ __html: escapeHTML(text) }} /> : <p className='text' dangerouslySetInnerHTML={{ __html: escapeHTML(text) }} />

					const desEl = <p className='description' dangerouslySetInnerHTML={{ __html: escapeHTML(des) }} />

					const featureDesEl = <p className='featureDescription' dangerouslySetInnerHTML={{ __html: escapeHTML(text) }} />

					const theme5TextSl = <h3 className='card-title' dangerouslySetInnerHTML={{ __html: escapeHTML(text) }} />

					const theme5DesSl = <p className='card-description' dangerouslySetInnerHTML={{ __html: escapeHTML(des) }} />

					const theme6DesSl = <p className='theme6Des' dangerouslySetInnerHTML={{ __html: escapeHTML(des) }} />

					return <LinkChecker key={index} {...{ link, isListLinkInNewTab }}>
						<li className='list'>
							<Themes {...{ attributes, list, textEl, desEl, featureDesEl, badgeTitle, link, theme5TextSl, theme5DesSl, theme6BtnTitle, theme6DesSl }} />
						</li>
					</LinkChecker>
				})}
			</ul>
		</div>
	</>
}
export default IconList;


const isSafeLink = (url) => {
	if (!url) return false;
	try {
		const parsed = new URL(url, window.location.origin);
		return ['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol);
	} catch {
		return false;
	}
};

const LinkChecker = ({ link, isListLinkInNewTab, children }) => {
	if (!isSafeLink(link)) return children;
	return link ? <a className='link' href={link} target={isListLinkInNewTab ? '_blank' : '_self'} rel='noreferrer'>
		{children}
	</a> : children;
}