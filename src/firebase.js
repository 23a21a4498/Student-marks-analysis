import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

export const firebaseConfig = {
  apiKey: "AIzaSyBnYKhYFFtdmWXQ1T8-iHaoI1nph3StfyA",
  authDomain: "student-ea52f.firebaseapp.com",
  projectId: "student-ea52f",
  storageBucket: "student-ea52f.firebasestorage.app",
  messagingSenderId: "314194007357",
  appId: "1:314194007357:web:811441d9cdccfb19d06154",
  measurementId: "G-9ZX04ZY6KG"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
