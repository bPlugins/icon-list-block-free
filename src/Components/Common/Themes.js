const Themes = ({ attributes, list, textEl }) => {


	const { themes = {}, iconUploadButton = {} } = attributes;
	const { setIconUpload = "" } = iconUploadButton;
	const { theme } = themes;

	const { icon = {}, uploadIconUrl = '' } = list;

	const iconEl = icon?.class && <i className={`ilbIconList__icon ${icon?.class}`} />


	switch (theme) {
		default:
			return <>

				{
					"select" === setIconUpload && <>
						{iconEl}
					</>
				}

				{
					"upload" === setIconUpload && uploadIconUrl && <>
						<img src={uploadIconUrl} alt="" />
					</>
				}

				{textEl}
			</>
	}
}

export default Themes;
