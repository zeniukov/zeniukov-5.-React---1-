// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
	apiKey: 'AIzaSyBX98P2QGqjITmfu7HffTFFQvTZ_Q2hsnc',
	authDomain: 'productsproject-ae8a7.firebaseapp.com',
	projectId: 'productsproject-ae8a7',
	storageBucket: 'productsproject-ae8a7.firebasestorage.app',
	messagingSenderId: '1062242744242',
	appId: '1:1062242744242:web:88866f25eb86aa6ded96ab',
	databaseURL:
		'https://productsproject-ae8a7-default-rtdb.europe-west1.firebasedatabase.app/',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
