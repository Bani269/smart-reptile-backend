const express = require("express");
const router = express.Router();

const db = require("../config/firebase");

router.get("/", async (req, res) => {
  try {

    const snapshot =
      await db.ref("control").get();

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

    const {
      target_cage,
      fan,
      lamp,
      sprinkler,
      mode
    } = req.body;

    const timestamp =
      Date.now();

    /*
      UPDATE CONTROL
    */

    await db.ref("control").update({

      target_cage,
      fan,
      lamp,
      sprinkler,
      mode,

      updated_at:
        timestamp

    });

    /*
      UPDATE CAGE YANG DIPILIH
    */

    await db
      .ref(
        `cages/cage${target_cage}`
      )
      .update({

        fan,
        lamp,
        sprinkler,
        mode,

        last_update:
          timestamp

      });

    res.status(200).json({

      success: true,

      message:
        `Control kandang ${target_cage} berhasil diperbarui`

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      error:
        error.message

    });

  }

});

module.exports = router;