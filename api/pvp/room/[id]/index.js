```js
import { getRoom } from "../../../../backend/src/store.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const room = getRoom(req.query.id);

    if (!room) {
      return res.status(404).json({
        error: "Room not found"
      });
    }

    return res.status(200).json({
      room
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
