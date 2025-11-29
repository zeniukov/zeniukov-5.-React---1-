import styles from './App.module.css';
import { Task1App } from './task1/task1App';
import { Task2App } from './task2/task2App';
import { Task3App } from './task3/task3App';

export const AppLayout = ({ setTodos1, task1, setTodos2, task2, setTodos3, task3 }) => {
	return (
		<>
			<button className={styles.switchLists} onClick={setTodos1}>
				{`${task1 ? 'Скрыть' : 'Показать'} список дел через JSON Placeholder`}
			</button>

			{task1 && <Task1App />}

			<button className={styles.switchLists} onClick={setTodos2}>
				{`${task2 ? 'Скрыть' : 'Показать'} список дел через JSON Server`}
			</button>

			{task2 && <Task2App />}

			<button className={styles.switchLists} onClick={setTodos3}>
				{`${task3 ? 'Скрыть' : 'Показать'} список дел через Firebase`}
			</button>

			{task3 && <Task3App />}
		</>
	);
};
