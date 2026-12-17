import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAH0wwi0VSeq-GQYG5NayZnoYxFo0LIWgM",
  authDomain: "gen-lang-client-0546000058.firebaseapp.com",
  projectId: "gen-lang-client-0546000058",
  storageBucket: "gen-lang-client-0546000058.firebasestorage.app",
  messagingSenderId: "271243398616",
  appId: "1:271243398616:web:f0fdfe48b4a0e9c26ff6ad"
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Firestore with the specific databaseId from config
export const db = getFirestore(app, "ai-studio-evolvemarketinga-523f3f46-d8b5-4293-8ab7-b632d6c6002c");

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

/**
 * Saves or updates user profile information in Firestore upon login
 */
export async function saveUserToBackend(user: any) {
  try {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || 'Client Partner',
      photoURL: user.photoURL || '',
      lastLogin: new Date().toISOString(),
      role: 'client'
    }, { merge: true });
    console.log("User successfully saved to backend");
  } catch (error) {
    console.error("Error saving user to backend: ", error);
  }
}
