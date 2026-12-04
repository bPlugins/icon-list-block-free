import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { PanelBody, PanelRow, TabPanel, RangeControl, TextControl, ToggleControl, __experimentalUnitControl as UnitControl, Button, Dashicon } from '@wordpress/components';
import { withSelect } from '@wordpress/data';


// Settings Components
import { Label, Background, ColorControl, ColorsControl, HelpPanel, IconControl, SeparatorControl, Typography, InlineMediaUpload } from '../../../../../bpl-tools/Components';
import { BorderControl, ShadowControl, SpaceControl } from '../../../../../bpl-tools/Components/Deprecated';
import { gearIcon } from '../../../../../bpl-tools/utils/icons';
import { pxUnit, perUnit, emUnit } from '../../../../../bpl-tools/utils/options';
import AdvertiseCard from '../../../../../bpl-tools/ProControls/AdvertiseCard';


import { generalStyleTabs } from '../../../utils/options';
import { produce } from 'immer';

const Settings = ({ attributes, setAttributes, updateList, activeIndex, setActiveIndex }) => {
	const { isTitle = true, isDesc = true, lists = [], isListLinkInNewTab = false, width = "", background = {}, padding = {}, border = {}, shadow = {}, position = "", headerMargin = {}, titleColor = "", descTypo = {}, descColor = "", isHeaderSep = true, headerSep = {}, listIconSize = 22, listIconColors = {}, listTextTypo = {}, themes = {},  featureTypo = {}, iconUploadButton = {}, uploadListIconSize = 36 ,listTextColor} = attributes;

	
	const { setIconUpload = "" } = iconUploadButton;



	const { theme } = themes;

	const addList = () => {
		setAttributes({
			lists: [...lists, {
				icon: {
					class: 'fas fa-check-square'
				},
				text: 'List item with square check',
				des: "Type your description here",
				featureDes: "Feature with star",
				link: "",
				badgeTitle: "Popular",
				theme6BtnTitle: "action",
				uploadIconUrl: "https://static.vecteezy.com/system/resources/previews/016/716/467/non_2x/twitter-icon-free-png.png"

			}]
		});
		setActiveIndex(lists.length);
	}

	const uploadUrl = "https://static.vecteezy.com/system/resources/previews/016/716/467/non_2x/twitter-icon-free-png.png";

	const duplicateList = e => {
		e.preventDefault();

		setAttributes({ lists: [...lists.slice(0, activeIndex), { ...lists[activeIndex] }, ...lists.slice(activeIndex)] });

		setActiveIndex(activeIndex + 1);
	}

	const removeList = e => {
		e.preventDefault();

		setAttributes({ lists: [...lists.slice(0, activeIndex), ...lists.slice(activeIndex + 1)] });

		setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
	}

	const { icon = {}, link = '', uploadIconUrl = uploadUrl } = lists[activeIndex] || {};


	return <>
		<InspectorControls>
			<div className='ilbInspectorInfo'>
				Need more block like this? Checkout the bundle ➡ <a href='https://wordpress.org/plugins/b-blocks' target='_blank' rel='noopener noreferrer'>B Blocks</a>
			</div>

			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs}>{tab => <>
				{'general' === tab.name && <>
					<HelpPanel slug='icon-list-block' docsLink='https://bblockswp.com/docs/icon-list-block' />


					<PanelBody className='bPlPanelBody addRemoveItems editItem' title={__('Add or Remove Lists', 'icon-list')}>
						{null !== activeIndex && <>
							<h3 className='bplItemTitle'>{__(`List item ${activeIndex + 1}:`, 'icon-list')}</h3>

							<Label>{__('Icon Type')}</Label>
							
							<AdvertiseCard planLink="/wp-admin/edit.php?post_type=icon-list-block&page=ilb_demo_page#/pricing" />

							{
								"upload" === setIconUpload && <>
									<InlineMediaUpload
										label={__("Upload Image URL", "icon-list")}
										className='mt10'
										value={uploadIconUrl}
										onChange={val => {
											const newUploadIcon = produce(lists, draft => {
												draft[activeIndex].uploadIconUrl = val
											})
											setAttributes({ lists: newUploadIcon })
										}}
									/>
								</>
							}

							{
								"select" === setIconUpload && <>
									<IconControl value={icon} onChange={val => updateList('icon', val)} defaults={{ class: 'fas fa-check-square' }} isSize={false} isColor={false} />
								</>
							}




							<Label>{__('Link:', 'icon-list')}</Label>
							<TextControl value={link} onChange={val => updateList('link', val)} />
							<small>{__('If you want to link the list, enter the link here. Otherwise, leave as blank.', 'icon-list')}</small>


							{/* Premium TextControl for Badge Title */}
						


							<PanelRow className='itemAction mt20 mb15'>
								{1 < lists?.length && <Button className='removeItem' label={__('Remove', 'icon-list')} onClick={removeList} ><Dashicon icon='no' />{__('Remove', 'icon-list')}</Button>}

								<Button className='duplicateItem' label={__('Duplicate', 'icon-list')} onClick={duplicateList} >{gearIcon}{__('Duplicate', 'icon-list')}</Button>
							</PanelRow>
						</>}

						<div className='addItem'>
							<Button label={__('Add New List', 'icon-list')} onClick={addList}><Dashicon icon='plus' />{__('Add New List', 'icon-list')}</Button>
						</div>
					</PanelBody>

					<PanelBody className='bplPanelBody' title={__('Themes', 'icon-list')} initialOpen={false}>
													<AdvertiseCard planLink="/wp-admin/edit.php?post_type=icon-list-block&page=ilb_demo_page#/pricing" />

					</PanelBody>


					<PanelBody className='bPlPanelBody' title={__('List Settings', 'icon-list')} initialOpen={false}>
						<ToggleControl label={__('Open list link in new tab', 'icon-list')} checked={isListLinkInNewTab} onChange={val => setAttributes({ isListLinkInNewTab: val })} />


						

						
					

					</PanelBody>
				</>}

				{'style' === tab.name && <>
					<PanelBody className='bPlPanelBody' title={__('Card', 'icon-list')}>

						<UnitControl label={__('Width:', 'icon-list')} labelPosition='left' value={width} onChange={val => setAttributes({ width: val })} units={[pxUnit(), perUnit(), emUnit()]} />
						<small>{__('Keep width set your align wide', 'icon-list')}</small>

						<Background className='mt20' label={__('Background:', 'icon-list')} value={background} onChange={val => setAttributes({ background: val })} defaults={{ color: '#0000' }} />

						<SpaceControl className='mt20' label={__('Padding:', 'icon-list')} value={padding} onChange={val => setAttributes({ padding: val })} defaults={{ vertical: '30px', horizontal: '25px' }} />

						<BorderControl label={__('Border:', 'icon-list')} value={border} onChange={val => setAttributes({ border: val })} />

						<ShadowControl label={__('Shadow:', 'icon-list')} value={shadow} onChange={val => setAttributes({ shadow: val })} defaults={{ blur: '10px', color: '#4527a480' }} />
					</PanelBody>

					<PanelBody className='bPlPanelBody' title={__('Header', 'icon-list')} initialOpen={false}>
						<SpaceControl className='mt20' label={__('Margin:', 'icon-list')} value={headerMargin} onChange={val => setAttributes({ headerMargin: val })} defaults={{ side: 4, bottom: '30px' }} />

						<ToggleControl className='mt20' label={__('Show Title', 'icon-list')} checked={isTitle} onChange={val => setAttributes({ isTitle: val })} />

						{isTitle && <>
							<Typography label={__('Title Typography:', 'icon-list')} value={featureTypo} onChange={val => setAttributes({ titleTypo: val })} defaults={{ fontSize: { desktop: 30, tablet: 26, mobile: 22 }, fontWeight: 700, textTransform: 'uppercase' }} />

							<ColorControl label={__('Title Color:', 'icon-list')} value={titleColor} onChange={val => setAttributes({ titleColor: val })} defaultColor='#4527a4' />
						</>}

						<ToggleControl className='mt20' label={__('Show Description', 'icon-list')} checked={isDesc} onChange={val => setAttributes({ isDesc: val })} />

						{isDesc && <>
							<Typography label={__('Description Typography:', 'icon-list')} value={descTypo} onChange={val => setAttributes({ descTypo: val })} defaults={{ fontSize: { desktop: 18, tablet: 17, mobile: 16 } }} />

							<ColorControl label={__('Description Color:', 'icon-list')} value={descColor} onChange={val => setAttributes({ descColor: val })} defaultColor='#828282' />
						</>}

						<ToggleControl className='mt20' label={__('Show Separator', 'icon-list')} checked={isHeaderSep} onChange={val => setAttributes({ isHeaderSep: val })} />

						{isHeaderSep && <SeparatorControl value={headerSep} onChange={val => setAttributes({ headerSep: val })} defaults={{ width: '20%', height: '2px', style: 'solid', color: '#828282' }} />}
					</PanelBody>

					<PanelBody className='bPlPanelBody' title={__('List', 'icon-list')} initialOpen={false}>

						{/* Grid template Column styles setting */}
						



						
							<AdvertiseCard planLink="/wp-admin/edit.php?post_type=icon-list-block&page=ilb_demo_page#/pricing" />



						{
							("default" === theme ) && <>

								{
									"select" === setIconUpload && <>
										<Label>{__('Icon Size:', 'icon-list')}</Label>
										<RangeControl value={listIconSize} onChange={val => setAttributes({ listIconSize: val })} min={0} max={120} step={1} allowReset={true} resetFallbackValue={22} initialPosition={22} />

										<ColorsControl label={__('Icon Colors', 'icon-list')} value={listIconColors} onChange={val => setAttributes({ listIconColors: val })} defaults={{ color: '#fff', bg: '#4527A4' }} />
									</>
								}

								{
									"upload" === setIconUpload && <>
										<Label>{__('Upload Icon Size:', 'icon-list')}</Label>
										<RangeControl value={uploadListIconSize} onChange={val => setAttributes({ uploadListIconSize: val })} min={0} max={120} step={1} allowReset={true} resetFallbackValue={36} initialPosition={36} />
									</>
								}
							</>
						}


						{
							"default" === theme && <Typography label={__('Text Typography:', 'icon-list')} value={listTextTypo} onChange={val => setAttributes({ listTextTypo: val })} defaults={{ fontSize: { desktop: 18, tablet: 15, mobile: 15 }, fontWeight: 500 }} />
						}
{
							"default" === theme && <ColorControl label={__('Text Color:', 'icon-list')} value={listTextColor} onChange={val => setAttributes({ listTextColor: val })} defaultColor='#828282' />
						}
						

					</PanelBody>
				</>}
			</>}</TabPanel>
		</InspectorControls>


		<BlockControls>
			<AlignmentToolbar value={position} onChange={val => setAttributes({ position: val })} describedBy={__('Content Position')} />

		
		</BlockControls>


	</>;
};



export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');
	const { getSite } = select('core');

	return {
		device: getDeviceType()?.toLowerCase(),
		siteURL: getSite()?.url || 'hello'
	}
})(Settings);