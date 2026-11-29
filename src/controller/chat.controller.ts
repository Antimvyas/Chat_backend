import { Request, Response } from "express";

import { createChat, addChatMembers, sendMessage, getMessage, markMessageAsRead, updateLastSeen, getUserChats } from "../model/chat.model.js";
import { get } from "node:http"


export async function createChatController(req: Request, res: Response) {
    try {
        const { userAId, userBId } = req.body;

        const result: any = await createChat(userAId, userBId);

        const chatId = result.insertId;


        await addChatMembers(chatId, userAId, userBId);

        res.status(201).json({
            message: "Chat created successfully",
            chatId
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating chat",
            error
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