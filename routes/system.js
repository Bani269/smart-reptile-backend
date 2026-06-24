const express = require("express");
const router = express.Router();

const db = require("../config/firebase");

router.get("/", async (req, res) => {
  try {

    const snapshot = await db.ref("system").get();

    res.json({
      success: true,
      data: snapshot.val()
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }
});

module.exports = router;