import express from "express";

import { createChatController, sendMessageController, getMessageController, markMessageAsReadController,updateLastSeenController } from "../controller/chat.controller.js";

const router = express.Router();

router.post("/create", createChatController);
router.post("/:chatId/message/send", sendMessageController)
router.get("/:chatId/messages", getMessageController);
router.post("/:chatId/message/:messageId/read", markMessageAsReadController);
router.post("/:chatId/lastseen", updateLastSeenController);

export default router;