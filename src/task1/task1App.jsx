import { useState, useEffect } from 'react';
import { Task1AppLayout } from './task1AppLayout';

export function Task1App() {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);

		fetch('https://jsonplaceholder.typicode.com/todos')
			.then((loadedData) => loadedData.json())
			.then((loadedTodos) => setTodos(loadedTodos))
			.finally(() => setIsLoading(false));
	}, []);

	return (
		<>
			<Task1AppLayout todos={todos} isLoading={isLoading} />
		</>
	);
}
