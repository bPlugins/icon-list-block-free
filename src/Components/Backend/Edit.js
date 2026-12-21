import { RichText, useBlockProps } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
import { produce } from 'immer';
import { useEffect, useState } from 'react';
import { tabController } from '../../../../bpl-tools/utils/functions';
import Style from '../Common/Style';
import Settings from './Settings/Settings';
import Themes from '../Common/Themes';
import { prefix } from '../../utils/data';

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected } = props;
	const { isTitle = true, title = '', isDesc = true, desc = '', lists = [], position = "", isHeaderSep = true, themes = {} } = attributes;
	const { theme } = themes;




	useEffect(() => tabController(), [isSelected]);

	const [activeIndex, setActiveIndex] = useState(0);

	const updateList = (type, val, otherType = false) => {
		const newLists = produce(lists, draft => {
			if (otherType) {
				draft[activeIndex][type][otherType] = val;
			} else {
				draft[activeIndex][type] = val;
			}
		});
		setAttributes({ lists: newLists });
	}

	const id = `${prefix}-${clientId}`;

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} updateList={updateList} activeIndex={activeIndex} setActiveIndex={setActiveIndex} />

		<div {...useBlockProps()} id={id}>
			<Style attributes={attributes} id={id} />


			<div className={`${prefix} ${position}`}>

				{isTitle || isDesc ? <div className='header'>
					{isTitle && <RichText className='title' tagName='h3' value={title} onChange={val => setAttributes({ title: val })} placeholder={__('Title', 'icon-list-block')} inlineToolbar />}

					{isDesc && <RichText className='description' tagName='p' value={desc} onChange={val => setAttributes({ desc: val })} placeholder={__('Description', 'icon-list-block')} inlineToolbar />}

					{isHeaderSep && <span className='separator' />}
				</div> : null}

				<ul className={`lists ${theme}`}>
					{lists?.map((list, index) => {
						const { text = '' } = list;

						const textEl = <RichText className='text' tagName='p' value={text} onChange={val => updateList('text', val)} placeholder={__('Text', 'icon-list-block')} inlineToolbar allowedFormats={['core/bold', 'core/italic', 'core/link']} />


						return <li key={index} className={`list ${index === activeIndex ? 'ilbNowEditing' : ''}`} onClick={() => setActiveIndex(index)}>
							<Themes {...{ attributes, list, textEl }} />
						</li>
					})}
				</ul>
			</div>
		</div>
	</>;
};
export default Edit;