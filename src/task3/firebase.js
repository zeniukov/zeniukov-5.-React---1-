import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
	apiKey: 'AIzaSyDotM0jz-ohuFhP5utJ64iPtwUWmwl0gD4',
	authDomain: 'react-theme5-task1.firebaseapp.com',
	projectId: 'react-theme5-task1',
	storageBucket: 'react-theme5-task1.firebasestorage.app',
	messagingSenderId: '967903242878',
	appId: '1:967903242878:web:e770f1f3f4ec1b092bc62f',
	databaseURL:
		'https://react-theme5-task1-default-rtdb.europe-west1.firebasedatabase.app/',
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
