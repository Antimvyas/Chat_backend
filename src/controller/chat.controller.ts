import { Request, Response } from "express";

import { createChat, addChatMembers, sendMessage, getMessage, markMessageAsRead, updateLastSeen, getUserChats, editMessage, deleteMessage } from "../model/chat.model.js";
import { get } from "node:http"


export async function createChatController(req: Request, res: Response) {
    try {

        const { members } = req.body;

        if (!Array.isArray(members) || members.length < 2) {
            return res.status(400).json({
                success: false,
                message: "At least two members are required"
            });
        }

        const chatResult: any = await createChat();

        const chatId = chatResult.insertId;

        await addChatMembers(chatId, members);

        return res.status(201).json({
            success: true,
            message: "Chat created successfully",
            chatId: chatId,
            members: members
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Failed to create chat"
        });

    }
}
export async function sendMessageController(req: Request, res: Response) {
    try {
        const chatId = String(req.params.chatId)
        const { senderId, text } = req.body
        const messageId = await sendMessage(chatId, senderId, text)
        res.status(201).json({ message: "Message Sent Successfully", messageId })
    } catch (error) {

    }
}

export async function getMessageController(req: Request, res: Response) {
    try {
        const chatId = String(req.params.chatId);
        const limit = Number(req.query.limit) || 50;
        const messages = await getMessage(chatId, limit)
        console.log(messages)
        res.status(200).json({
            messages
        })
    } catch (error) {
        res.status(500).json({ message: "Failed to get the message", error })
    }
}

export async function markMessageAsReadController(req: Request, res: Response) {
    try {
        const chatId = String(req.params.chatId)
        const messageId = String(req.params.messageId)
        const { userId } = req.body
        await markMessageAsRead(chatId, messageId, userId);
        res.status(200).json({ message: "Message marks a read now " })
    } catch (error) {
        res.status(500).json({ message: "error to mark message", error })
    }
}

export async function updateLastSeenController(req: Request, res: Response) {
    try {
        const chatId = String(req.params.chatId);
        const { userId, messageId } = req.body
        await updateLastSeen(chatId, userId, messageId)
        res.status(200).json({ message: "Last Seen Updated SuccessFully" })
    } catch (error) {
        res.status(400).json({ message: "Failed to update last seen", error })
    }
}

export async function getUserChatsController(req: Request, res: Response) {
    try {

        const userId = Number(req.params.userId);

        const chats = await getUserChats(userId);

        res.status(200).json({
            success: true,
            chats: chats
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Failed to get user chats"
        });

    }
}
export async function editMessageController(req: Request, res: Response) {
    try {
        const chatId = String(req.params.chatId);
        const messageId = String(req.params.messageId);

        const { senderId, text } = req.body;

        if (!senderId || !text || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "senderId and text are required"
            });
        }

        await editMessage(chatId, messageId, senderId, text);

        return res.status(200).json({
            success: true,
            message: "Message updated successfully"
        });

    } catch (error) {
        console.log(error);

        const message = error instanceof Error ? error.message : "";

        if (message === "Message not found") {
            return res.status(404).json({
                success: false,
                message
            });
        }

        if (message === "You can only edit your own messages") {
            return res.status(403).json({
                success: false,
                message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update message"
        });
    }
}

export async function deleteMessageController(req: Request, res: Response) {
    try {
        const chatId = String(req.params.chatId);
        const messageId = String(req.params.messageId);

        const { senderId } = req.body;

        if (!senderId) {
            return res.status(400).json({
                success: false,
                message: "senderId is required"
            });
        }

        await deleteMessage(chatId, messageId, senderId);

        return res.status(200).json({
            success: true,
            message: "Message deleted successfully"
        });

    } catch (error) {
        console.log(error);

        const message = error instanceof Error ? error.message : "";

        if (message === "Message not found") {
            return res.status(404).json({
                success: false,
                message
            });
        }

        if (message === "You can only delete your own messages") {
            return res.status(403).json({
                success: false,
                message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete message"
        });
    }
}