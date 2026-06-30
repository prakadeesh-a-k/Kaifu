// firebaseConfig.js

import firebase from 'firebase/app';
import 'firebase/auth';  // Import only Firebase authentication

// Your Firebase config copied from the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyA3-VdwatXqh8MfSzYrtbxcmvhLo1H_6Z8",
  authDomain: "kaifu-c06b5.firebaseapp.com",
  projectId: "kaifu-c06b5",
  storageBucket: "kaifu-c06b5.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
} else {
  firebase.app(); // If already initialized, use the existing app
}

export { firebase };
