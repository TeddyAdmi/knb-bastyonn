```js
import { joinRoom } from "../../backend/src/store.js";
import { getConfig } from "../../backend/src/payments.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { userId, nickname } = req.body || {};

    if (!userId) {
      return res.status(400).json({
        error: "userId is required"
      });
    }

    const room = joinRoom(
      String(userId),
      String(nickname || "Player")
    );

    return res.status(200).json({
      room,
      paymentRequired: !getConfig().demoMode,
      stake: getConfig().stake,
      waitHours: getConfig().waitHours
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
