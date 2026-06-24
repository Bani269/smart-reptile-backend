const { initializeApp, cert } =
require("firebase-admin/app");

const { getDatabase } =
require("firebase-admin/database");

require("dotenv").config();

const app = initializeApp({

  credential: cert({

    projectId:
      process.env.FIREBASE_PROJECT_ID,

    clientEmail:
      process.env.FIREBASE_CLIENT_EMAIL,

    privateKey:
      process.env.FIREBASE_PRIVATE_KEY
        .replace(/\\n/g, "\n")

  }),

  databaseURL:
    "https://smart-reptile-iot-default-rtdb.asia-southeast1.firebasedatabase.app"

});

const db = getDatabase(app);

module.exports = db;