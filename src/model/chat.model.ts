import firestore from "../config/firebase";
import db from "../config/db";
import { FieldValue } from "firebase-admin/firestore";
import { timeStamp } from "node:console";
import type { RowDataPacket } from "mysql2";

export async function createChat() {
    const [result] = await db.execute(
        "insert into chats() values()"
    );

    return result;
}

export async function addChatMembers(chatId: number, members: number[]) {

    const values = members.flatMap(userId => [chatId, userId]);

    const placeholders = members
        .map(() => "(?, ?)")
        .join(", ");

    const [result] = await db.execute(
        `INSERT INTO chat_members (chat_id, user_id)
         VALUES ${placeholders}`,
        values
    );

    return result;
}


export async function sendMessage(chatId: string, senderId: Number, text: string) {
    const messageRef = await firestore.collection("chat")
        .doc(chatId)
        .collection("message")
        .add({
            senderId: senderId,
            text: text,
            timeStamp: new Date(),
            readBy: [senderId]
        })

    return messageRef.id
}

export async function getMessage(chatId: string, limit: number) {
    const messages = await firestore.collection("chat")
        .doc(chatId)
        .collection("message")
        .orderBy("timeStamp", "asc")
        .limit(limit)
        .get();
    console.log(messages)
    return messages.docs.map(doc => ({
        messageId: doc.id,
        ...doc.data()
    }))
}

export async function markMessageAsRead(chatId: string, messageId: string, userId: number) {
    const messageRef = firestore
        .collection("chat")
        .doc(chatId)
        .collection("message")
        .doc(messageId);

    await messageRef.update({
        readBy: FieldValue.arrayUnion(userId)
    });

    return true;
}

export async function updateLastSeen(chatId: string, userId: number, messageId: string) {
    const chatRef = await firestore.collection("chat")
        .doc(chatId)

    await chatRef.set(
        {
            lastSeen: {
                [userId]: {
                    messageId: messageId,
                    timeStamp: new Date()
                }
            }
        },
        { merge: true }
    );
    return true;
}

export async function getUserChats(userId: number) {

    const [chats] = await db.execute<RowDataPacket[]>(
        `SELECT
            c.id AS chatId,
            c.created_at AS createdAt,
            GROUP_CONCAT(cm2.user_id) AS members
        FROM chats c
        INNER JOIN chat_members cm1
            ON c.id = cm1.chat_id
        INNER JOIN chat_members cm2
            ON c.id = cm2.chat_id
        WHERE cm1.user_id = ?
        GROUP BY c.id, c.created_at`,
        [userId]
    );

    return chats.map(chat => ({
        chatId: chat.chatId,
        createdAt: chat.createdAt,
        members: String(chat.members).split(",").map(Number)
    }));
}

export async function editMessage(chatId: string, messageId: string, senderId: number, newText: string) {

    const messageRef = firestore
        .collection("chat")
        .doc(chatId)
        .collection("message")
        .doc(messageId);

    const message = await messageRef.get();

    if (!message.exists) {
        throw new Error("Message not found");
    }

    const messageData = message.data();

    if (messageData?.senderId !== senderId) {
        throw new Error("You can only edit your own messages");
    }

    await messageRef.update({
        text: newText,
        updatedAt: new Date()
    });

    return true;
}

export async function deleteMessage(chatId: string, messageId: string, senderId: number) {
    const messageRef = await firestore.collection("chat")
        .doc(chatId)
        .collection("message")
        .doc(messageId);

    const message = await messageRef.get()
    if (!message.exists) {
        throw new Error("Message not found")
    }

    const messageData = message.data();
    if (messageData?.senderId !== senderId) {
        throw new Error("You can only delete your own messages");
    }

    await messageRef.delete();

    return true;

}