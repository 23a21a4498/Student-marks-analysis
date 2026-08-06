import { auth } from '../firebase.js'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  signOut,
} from 'firebase/auth'

export async function signUpWithFirebase(email, password, name, role) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    if (name) {
      await updateProfile(userCredential.user, { displayName: name })
    }
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      name: name || userCredential.user.email.split('@')[0],
      role: role || 'student',
    }
  } catch (err) {
    console.error("Firebase Sign Up Error:", err)
    throw err
  }
}

export async function signInWithFirebase(email, password, role) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      name: userCredential.user.displayName || email.split('@')[0],
      role: role || 'student',
    }
  } catch (err) {
    console.error("Firebase Sign In Error:", err)
    throw err
  }
}

export async function resetFirebasePassword(email) {
  try {
    await sendPasswordResetEmail(auth, email)
    return true
  } catch (err) {
    console.error("Firebase Password Reset Error:", err)
    throw err
  }
}

export async function signOutFirebase() {
  try {
    await signOut(auth)
  } catch (err) {
    console.error("Firebase Sign Out Error:", err)
  }
}
