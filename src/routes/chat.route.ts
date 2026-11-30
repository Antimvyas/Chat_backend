import express from "express";

import { createChatController, sendMessageController, getMessageController, markMessageAsReadController, updateLastSeenController, editMessageController, deleteMessageController } from "../controller/chat.controller.js";

const router = express.Router();

router.post("/create", createChatController);
router.post("/:chatId/message/send", sendMessageController)
router.get("/:chatId/messages", getMessageController);
router.post("/:chatId/message/:messageId/read", markMessageAsReadController);
router.post("/:chatId/lastseen", updateLastSeenController);
router.put("/:chatId/message/:messageId/edit", editMessageController);
router.delete("/:chatId/message/:messageId", deleteMessageController);

export default router;