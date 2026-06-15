// import { initializeApp, getApps, getApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyBI2l9BfLZrnotTqsWq0PW3IEUasXiyWYw",
//   authDomain: "indy500-16953.firebaseapp.com",
//   projectId: "indy500-16953",
//   storageBucket: "indy500-16953.firebasestorage.app",
//   messagingSenderId: "775901475023",
//   appId: "1:775901475023:web:80d6c80a872465e613c7ba",
//   measurementId: "G-M8ES5QGTPC",
// };

// const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// export const db = getFirestore(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA7vjzPXL-aLzh8jPIuMg6kELwZRmU6rW8",
  authDomain: "pushup-counter-expo.firebaseapp.com",
  projectId: "pushup-counter-expo",
  storageBucket: "pushup-counter-expo.firebasestorage.app",
  messagingSenderId: "786302941189",
  appId: "1:786302941189:web:da1b5fc3bd6ed697c8046c",
  measurementId: "G-9932R8VW9L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
//const analytics = getAnalytics(app);  