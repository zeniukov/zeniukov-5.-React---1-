import { useState } from 'react';

export const useOpenModule = () => {
	const [openedDeleteModule, setOpenedDeleteModule] = useState(false);
	const [openedUpdateModule, setOpenedUpdateModule] = useState(false);
	const [id, setId] = useState('');

	const initiateDeleting = (id) => {
		setOpenedDeleteModule(!openedDeleteModule);
		setId(id);
	};

	const cancelDelete = () => {
		setOpenedDeleteModule(!openedDeleteModule);
		setId('');
	};

	const initiateUpdating = (id) => {
		setOpenedUpdateModule(!openedUpdateModule);
		setId(id);
	};

	const cancelUpdate = () => {
		setOpenedUpdateModule(!openedUpdateModule);
		setId('');
	};

	return {
		id,
		initiateDeleting,
		openedDeleteModule,
		cancelDelete,
		initiateUpdating,
		openedUpdateModule,
		cancelUpdate,
	};
};
