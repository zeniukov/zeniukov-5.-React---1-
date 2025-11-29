import { useEffect, useState } from 'react';
import { query, get, orderByChild, ref, onValue, push, update, remove } from 'firebase/database';
import { db } from '../firebase';

export const useData = (order, searchText) => {
	const [todos, setTodos] = useState({});
	const [filteredTodos, setFilteredTodos] = useState({});
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);
	const todosDbRef = ref(db, 'todos');
	const sortedTodosDb = query(ref(db, 'todos'), orderByChild('title'))

	const fetchData = async () => {
		if (!order) {
			return onValue(
				todosDbRef,
				(snapshot) => {
					setTodos(snapshot.val() || {}),
					setIsLoading(false);
				},
				(error) => {
					console.error('Ошибка при получении данных:', error.message);
					setError(error.message);
					setIsLoading(false);
				}
			)} else {
				try {
					const snapshot = await get(sortedTodosDb);
					if (snapshot.exists()) {
						const sortedTodos = {};
						snapshot.forEach((childSnapshot) => {
							const childKey = childSnapshot.key;
							const childData = childSnapshot.val();
							Object.assign(sortedTodos, {[childKey]: childData});
						});
						setTodos(sortedTodos);
					} else setTodos({})
					setIsLoading(false);
				} catch (error) {
					console.error('Ошибка при получении данных:', error.message);
					setError(error.message);
					setIsLoading(false);
				}
			}
		}

	const createTodo = async (payload) => {
		try {
			await push(todosDbRef, { title: payload });
			setIsLoading(false);
		} catch (error) {
			console.error('Ошибка при создании задачи:', error);
			setError(error.message);
			setIsLoading(false);
		}
	};

	const updateTodo = async (id, payload) => {
		const dbRefTodo = ref(db, `todos/${id}`);
		try {
			await update(dbRefTodo, { title: payload });
			setIsLoading(false);
		} catch (error) {
			console.error('Ошибка при обновлении задачи:', error);
			setError(error.message);
			setIsLoading(false);
		}
	};

	const deleteTodo = async (id) => {
		const dbRefTodo = ref(db, `todos/${id}`);
		try {
			await remove(dbRefTodo);
			setIsLoading(false);
		} catch (error) {
			console.error('Ошибка при удалении задачи:', error);
			setError(error.message);
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchData();
	}, [order]);

	useEffect(() => {
		if (searchText) {
			const filteredList = Object.entries(todos).reduce((acc, [key, todo]) => {
				if (todo.title.includes(searchText)) acc[key] = todo;
				return acc;
			}, {});
			setFilteredTodos(filteredList)
		};
	}, [searchText, todos])

	return {
		todos,
		filteredTodos,
		isLoading,
		error,
		createTodo,
		updateTodo,
		deleteTodo,
	};
};
