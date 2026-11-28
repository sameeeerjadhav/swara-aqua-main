import type { Messaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId:     import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

/** True only when all required config values are present (env vars set on server). */
const isConfigValid = !!(
  firebaseConfig.projectId &&
  firebaseConfig.apiKey &&
  firebaseConfig.messagingSenderId &&
  firebaseConfig.appId
);

/**
 * Firebase is loaded on demand (dynamic import) so the Firebase SDK is NOT part of
 * the first download. It is only fetched when push notifications are actually enabled.
 */
export const getFirebaseMessaging = async (): Promise<Messaging | null> => {
  if (!isConfigValid) {
    console.warn('[Firebase] Missing config — push notifications disabled. Set VITE_FIREBASE_* env vars on the server.');
    return null;
  }
  try {
    const { isSupported, getMessaging } = await import('firebase/messaging');
    const supported = await isSupported();
    if (!supported) return null;

    const { initializeApp, getApps } = await import('firebase/app');
    const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    return getMessaging(app);
  } catch (err) {
    console.warn('[Firebase] getFirebaseMessaging failed:', err);
    return null;
  }
};
