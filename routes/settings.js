const express = require("express");
const router = express.Router();

const db = require("../config/firebase");

router.get("/", async (req, res) => {
  try {

    const snapshot = await db.ref("settings").get();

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

router.post("/", async (req, res) => {
  try {

    await db.ref("settings").update(req.body);

    res.status(200).json({
      success: true,
      message: "Settings berhasil diperbarui"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }
});

module.exports = router;