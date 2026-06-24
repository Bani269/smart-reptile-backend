const express = require("express");
const router = express.Router();

const db = require("../config/firebase");

router.get("/:id", async (req, res) => {

  try {

    const cageId = req.params.id;

    const snapshot =
      await db
        .ref(`history/cage${cageId}`)
        .get();

    const data =
      snapshot.val() || {};

    res.json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }

});

module.exports = router;