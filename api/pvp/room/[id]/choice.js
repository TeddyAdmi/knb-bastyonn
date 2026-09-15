```js
import {
  getRoom,
  makeChoice
} from "../../../../../backend/src/store.js";

import { gameResult } from "../../../../../backend/src/game.js";

import { getConfig } from "../../../../../backend/src/payments.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { userId, choice } = req.body || {};

    if (
      !userId ||
      !["stone", "scissors", "paper"].includes(choice)
    ) {
      return res.status(400).json({
        error: "Invalid userId or choice"
      });
    }

    const room = getRoom(req.query.id);

    if (!room) {
      return res.status(404).json({
        error: "Room not found"
      });
    }

    if (
      !getConfig().demoMode &&
      !room.players.every(player => player.paid)
    ) {
      return res.status(402).json({
        error: "Both players must be verified as paid."
      });
    }

    const result = makeChoice(
      req.query.id,
      String(userId),
      choice
    );

    if (!result) {
      return res.status(400).json({
        error: "Choice rejected"
      });
    }

    if (result.finished) {
      result.outcome = gameResult(
        result.choices[0],
        result.choices[1]
      );

      const pot = getConfig().stake * 2;

      result.commission = Number(
        (
          pot *
          getConfig().commissionBps /
          10000
        ).toFixed(8)
      );

      result.payout = Number(
        (
          pot -
          result.commission
        ).toFixed(8)
      );
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "SERVER_ERROR",
      message: error.message
    });
  }
}
```
