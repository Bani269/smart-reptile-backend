const express = require("express");
const router = express.Router();

const db = require("../config/firebase");

router.get("/", async (req, res) => {
  try {

    const snapshot =
      await db.ref("cages").get();

    const data =
      snapshot.val() || {};

    res.status(200).json({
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

router.post("/:id", async (req, res) => {

  try {

    const cageId =
      req.params.id;

    const cageRef =
      db.ref(`cages/cage${cageId}`);

    const historyRef =
      db.ref(`history/cage${cageId}`);

    const data = {
      ...req.body,
      last_update: Date.now()
    };

    await cageRef.update(data);

    const timestamp =
      Date.now().toString();

    await historyRef.child(timestamp).set({
      temperature:
        req.body.temperature,
      humidity:
        req.body.humidity
    });

    const historySnapshot =
      await historyRef.get();

    const history =
      historySnapshot.val() || {};

    const keys =
      Object.keys(history)
        .filter(
          key => key !== "init"
        )
        .sort();

    if (keys.length > 20) {

      const removeCount =
        keys.length - 20;

      for (
        let i = 0;
        i < removeCount;
        i++
      ) {

        await historyRef
          .child(keys[i])
          .remove();

      }

    }

    res.status(200).json({
      success: true,
      message:
        `Kandang ${cageId} berhasil diupdate`
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message
    });

  }

});

module.exports = router;