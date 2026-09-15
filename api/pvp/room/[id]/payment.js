```js
import {
  recordPayment
} from "../../../../../backend/src/store.js";

import {
  getConfig,
  paymentStatus
} from "../../../../../backend/src/payments.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    if (!getConfig().demoMode) {
      return res.status(501).json({
        error: "REAL_PKOIN_NOT_CONFIGURED",
        message: "Real PKOIN verification is not configured yet."
      });
    }

    const { userId } = req.body || {};

    if (!userId) {
      return res.status(400).json({
        error: "userId is required"
      });
    }

    const room = recordPayment(
      req.query.id,
      String(userId)
    );

    if (!room) {
      return res.status(404).json({
        error: "Room not found"
      });
    }

    return res.status(200).json({
      room,
      payment: paymentStatus(room)
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "SERVER_ERROR",
      message: error.message
    });
  }
}
```
