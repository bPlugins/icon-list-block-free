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
					const { text = "", link = "" } = list;

					const textEl = <p className='text' dangerouslySetInnerHTML={{ __html: escapeHTML(text) }} />

					return <LinkChecker key={index} {...{ link, isListLinkInNewTab }}>
						<li className='list'>
							<Themes {...{ attributes, list, textEl }} />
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