import { useEffect, useState } from 'react';
import useWPAjax from '../../../bpl-tools/hooks/useWPAjax';

/**
 * Reads and writes the list of DISABLED block folder names via the ilbGetBlocks
 * AJAX action (see ILBPlugin::ilbGetBlocks in index.php).
 *
 * A request with no `data` payload reads the option; one with `data` overwrites it.
 * `internalStatus` drives the toast in bpl-tools' Admin/Blocks.
 */
const useBlocksSettings = (action, nonce) => {
	const [internalStatus, setInternalStatus] = useState(null);

	const { data = [], saveData = () => {}, refetch = () => {}, isLoading = false } = useWPAjax(
		action,
		{ _wpnonce: nonce },
		true
	) || {};

	useEffect(() => {
		if (nonce && action) {
			refetch();
		}
	}, [nonce, action]);

	useEffect(() => {
		if (!isLoading && data) {
			setInternalStatus('');
		}
	}, [data, isLoading]);

	const saveToBackend = async (updatedBlocksName) => {
		try {
			setInternalStatus('loading');

			const response = await saveData({
				_wpnonce: nonce,
				data: JSON.stringify(updatedBlocksName)
			});

			setInternalStatus('success');
			return response;
		} catch (error) {
			console.error('Save failed:', error);
			setInternalStatus('error');
		}
	};

	return {
		data,
		internalStatus,
		saveToBackend,
		isLoading
	};
};

export default useBlocksSettings;
