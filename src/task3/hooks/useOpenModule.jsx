import { useState } from 'react';

export const useOpenModule = () => {
	const [openedDeleteModule, setOpenedDeleteModule] = useState(false);
	const [openedUpdateModule, setOpenedUpdateModule] = useState(false);
	const [id, setId] = useState('');
	const [prevTitle, setPrevTitle] = useState('');

	const initiateDeleting = (id) => {
		setOpenedDeleteModule(true);
		setId(id);
	};

	const cancelDelete = () => {
		setOpenedDeleteModule(false);
		setId('');
	};

	const initiateUpdating = (id, title) => {
		setOpenedUpdateModule(true);
		setPrevTitle(title);
		setId(id);
	};

	const cancelUpdate = () => {
		setOpenedUpdateModule(false);
		setId('');
	};

	return {
		id,
		prevTitle,
		initiateDeleting,
		openedDeleteModule,
		cancelDelete,
		initiateUpdating,
		openedUpdateModule,
		cancelUpdate,
	};
};
