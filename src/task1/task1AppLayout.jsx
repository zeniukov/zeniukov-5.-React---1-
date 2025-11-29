import styles from '../App.module.css';

export const Task1AppLayout = ({ todos, isLoading }) => {
	return (
		<div className={styles.app}>
			<h1 style={{ marginBottom: '20px', paddingLeft: '30px' }}>Список дел:</h1>
			{isLoading ? (
				<div className={styles.loader}></div>
			) : (
				<ul className={styles.todoList}>
					{todos.map(({ id, title }) => (
						<li key={id} className={styles.taskItem}>
							{title}
						</li>
					))}
				</ul>
			)}
		</div>
	);
};
