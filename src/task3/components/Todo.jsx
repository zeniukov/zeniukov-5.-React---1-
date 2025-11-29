import styles from '../../App.module.css';

export const Todo = ({ title, id, initiateDeleting, initiateUpdating }) => {
	return (
		<li className={styles.taskItem}>
			{title}
			<button className={styles.button} onClick={initiateDeleting.bind(null, id)}>
				Удалить
			</button>

			<button className={styles.button} onClick={initiateUpdating.bind(null, id, title)}>
				Обновить
			</button>
		</li>
	);
};
