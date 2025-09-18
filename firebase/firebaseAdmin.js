const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

function initFirebase() {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './serviceAccountKey.json';
  const databaseURL = process.env.FIREBASE_DATABASE_URL;

  if (!fs.existsSync(serviceAccountPath)) {
    console.error('Firebase service account file not found at', serviceAccountPath);
    console.error('Place your service account JSON there or update FIREBASE_SERVICE_ACCOUNT_PATH in .env');
    process.exit(1);
  }

  const serviceAccount = require(path.resolve(serviceAccountPath));

  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL
    });
    console.log('Firebase admin initialized');
  }
}

module.exports = { initFirebase, admin };
