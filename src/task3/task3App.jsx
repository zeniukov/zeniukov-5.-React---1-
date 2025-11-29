import { useState } from 'react';
import styles from '../App.module.css';
import { Todo, Update, Delete } from './components';
import { useData, useOpenModule } from './hooks';

//  npx json-server@0.17.4 --watch src/task2/db.json

const debounce = (func, delay) => {
	let timeout;
	return (...args) => {
		clearTimeout(timeout);
		timeout = setTimeout(() => func.apply(this, args), delay);
	};
};

export function Task3App() {
	const [order, setOrder] = useState(false);
	const handleOrder = () => setOrder(!order);

	const [searchText, setSearchText] = useState('');
	const delayedSetSearchText = debounce((newValue) => setSearchText(newValue), 300);
	const searchOnChange = ({ target }) => delayedSetSearchText(target.value);

	const { todos, filteredTodos, isLoading, error, deleteTodo, createTodo, updateTodo } =
		useData(order, searchText);
	const {
		id,
		prevTitle,
		initiateDeleting,
		openedDeleteModule,
		cancelDelete,
		initiateUpdating,
		openedUpdateModule,
		cancelUpdate,
	} = useOpenModule();
	const [textValue, setTextValue] = useState('');

	const onSubmit = (event) => {
		event.preventDefault();
		if (textValue.trim() === '') return;
		createTodo(textValue);
		setTextValue('');
	};

	if (error) {
		return <h1>{error}</h1>;
	}

	return (
		<>
			<div id={styles.tasks}>
				<div className={styles.tasksWrapper}>
					<form>
						<input
							className={styles.createTaskBlockInput}
							type="text"
							name="text"
							value={textValue}
							placeholder="Создайте новую задачу"
							onChange={({ target }) => setTextValue(target.value)}
						/>
						<button
							className={styles.createButton}
							onClick={onSubmit}
							type="submit"
							disabled={isLoading}
						>
							Создать
						</button>
					</form>
					{isLoading ? (
						<div className={styles.loader}></div>
					) : (
						<div className={styles.todosContainer}>
							<form className={styles.filterBlock}>
								<label className={styles.filterBlockLabel}>
									Поиск задачи:
									<input
										type="text"
										name="text"
										className={styles.filterBlockInput}
										placeholder="Начните ввод"
										onChange={searchOnChange}
									/>
								</label>
							</form>

							<h1 className={styles.todosHeader}>
								Список дел:
								<button className={styles.button} onClick={handleOrder}>
									Сортировка по алфавиту
								</button>
							</h1>

							<ul className={styles.todoList}>
								{Object.entries(searchText ? filteredTodos : todos).map(
									([id, { title }]) => (
										<Todo
											key={id}
											id={id}
											title={title}
											initiateDeleting={initiateDeleting}
											initiateUpdating={initiateUpdating}
										/>
									),
								)}
							</ul>
						</div>
					)}
				</div>
			</div>
			<Delete
				id={id}
				openedDeleteModule={openedDeleteModule}
				deleteTodo={deleteTodo}
				cancelDelete={cancelDelete}
			/>
			<Update
				id={id}
				prevTitle={prevTitle}
				openedUpdateModule={openedUpdateModule}
				updateTodo={updateTodo}
				cancelUpdate={cancelUpdate}
			/>
		</>
	);
}
