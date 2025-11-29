import styles from '../../App.module.css';

export const Todo = ({ title, id, initiateDeleting, initiateUpdating }) => {
	return (
		<li className={styles.taskItem}>
			{title}
			<button
				className={styles.button}
				// disabled={isLoading}
				onClick={initiateDeleting.bind(null, id)}
			>
				Удалить
			</button>

			<button
				className={styles.button}
				// disabled={isLoading}
				onClick={initiateUpdating.bind(null, id)}
			>
				Обновить
			</button>
		</li>
	);
};
