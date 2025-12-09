import { initializeApp, getApps, getApp } from "firebase/app"
import type { FirebaseApp } from "firebase/app"
import { getAnalytics } from "firebase/analytics"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
}

export function getFirebaseApp(): FirebaseApp {
  if (!getApps().length) {
    return initializeApp(firebaseConfig)
  }
  return getApp()
}

export function getAnalyticsClient() {
  if (typeof window === "undefined") return null
  const app = getFirebaseApp()
  try {
    return getAnalytics(app)
  } catch (e) {
    return null
  }
}

export function getAuthClient() {
  if (typeof window === "undefined") return null
  const app = getFirebaseApp()
  return getAuth(app)
}

export function getFirestoreClient() {
  const app = getFirebaseApp()
  return getFirestore(app)
}

export default getFirebaseApp
