import { initializeApp, getApps, cert, type App } from 'firebase-admin/app'
import { getFirestore, type Firestore } from 'firebase-admin/firestore'
import { getAuth, type Auth } from 'firebase-admin/auth'

let _app: App | undefined
let _adminDb: Firestore | undefined
let _adminAuth: Auth | undefined

function getAdminApp(): App | undefined {
  if (_app) return _app

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!projectId || !clientEmail || !privateKey) {
    return undefined
  }

  try {
    if (!getApps().length) {
      _app = initializeApp({
        credential: cert({ projectId, clientEmail, privateKey }),
        projectId,
      })
    } else {
      _app = getApps()[0]
    }
    return _app
  } catch (err) {
    console.error('Firebase Admin init error:', err)
    return undefined
  }
}

export function getAdminDb(): Firestore | undefined {
  if (_adminDb) return _adminDb
  const app = getAdminApp()
  if (app) _adminDb = getFirestore(app)
  return _adminDb
}

export function getAdminAuth(): Auth | undefined {
  if (_adminAuth) return _adminAuth
  const app = getAdminApp()
  if (app) _adminAuth = getAuth(app)
  return _adminAuth
}
