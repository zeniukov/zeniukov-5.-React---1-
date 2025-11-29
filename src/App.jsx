import { useState } from 'react';
import { AppLayout } from './AppLayout';

export function App() {
	const [task1, setTask1] = useState(false);
	const [task2, setTask2] = useState(false);
	const [task3, setTask3] = useState(false);

	const setTodos1 = () => {
		setTask1(!task1);
	};

	const setTodos2 = () => {
		setTask2(!task2);
	};

	const setTodos3 = () => {
		setTask3(!task3);
	};

	const props = { task1, setTodos1, task2, setTodos2, task3, setTodos3 };

	return (
		<>
			<AppLayout {...props} />
		</>
	);
}
