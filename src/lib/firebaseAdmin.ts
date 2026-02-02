import admin from 'firebase-admin';

let db: admin.firestore.Firestore | null = null;

try {
    if (!admin.apps.length) {
        // Only initialize if we have credentials
        if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY) {
            admin.initializeApp({
                credential: admin.credential.cert({
                    projectId: process.env.FIREBASE_PROJECT_ID,
                    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
                }),
            });
            db = admin.firestore();
        } else {
            console.warn("FIREBASE_PRIVATE_KEY not found in env. DB will not work.");
        }
    } else {
        db = admin.firestore();
    }
} catch (error) {
    console.error("Firebase Admin Initialization Error:", error);
}

export { db };
