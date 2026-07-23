import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  confirmPasswordReset,
  updatePassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  sendEmailVerification,
} from 'firebase/auth'
import { auth, googleProvider } from './firebase'

export const registerWithEmailAndPassword = async (email, password) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password)
  await sendEmailVerification(userCredential.user)
  return userCredential
}

export const logInWithEmailAndPassword = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password)
}

export const signInWithGoogle = async () => {
  return signInWithPopup(auth, googleProvider)
}

export const resetPassword = async (email) => {
  return sendPasswordResetEmail(auth, email)
}

export const completePasswordReset = async (oobCode, newPassword) => {
  return confirmPasswordReset(auth, oobCode, newPassword)
}

export const changePassword = async (newPassword) => {
  return updatePassword(auth.currentUser, newPassword)
}

export const logout = async () => {
  return signOut(auth)
}

export const observeAuth = (callback) => {
  return onAuthStateChanged(auth, callback)
}
