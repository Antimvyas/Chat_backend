# Chat Backend API

A backend application for a real-time chat system built using **Node.js, Express.js, TypeScript, MySQL, and Firebase Firestore**.

This project uses MySQL to manage users, chats, and chat members, while Firebase Firestore stores chat messages, read receipts, and last-seen information.

## Features

- Create one-to-one chats between users.
- Send and store messages using Firebase Firestore.
- Retrieve chat messages in timestamp order.
- Mark messages as read.
- Maintain last-seen message information for each user.
- Retrieve all chats belonging to a particular user.
- Relational database management using MySQL.
- Firebase Admin SDK integration.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| TypeScript | Type-safe development |
| MySQL | Users, chats, and chat members |
| Firebase Firestore | Messages, read receipts, and last seen |
| Firebase Admin SDK | Firebase server-side integration |
| mysql2 | MySQL database connection |
| dotenv | Environment variable management |

## Project Structure

```text
chat-backend/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── firebase.ts
│   │
│   ├── model/
│   │   ├── user.model.ts
│   │   └── chat.model.ts
│   │
│   ├── controller/
│   │   ├── user.controller.ts
│   │   └── chat.controller.ts
│   │
│   ├── routes/
│   │   ├── user.routes.ts
│   │   └── chat.routes.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd chat-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=chat_backend
DB_PORT=1800

FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_PRIVATE_KEY="your_firebase_private_key"
```

Replace the example values with your own MySQL and Firebase credentials.

**Important:** Never upload your actual `.env` file or Firebase private key to GitHub.

### 4. MySQL Database Setup

Create the database:

```sql
CREATE DATABASE chat_backend;

USE chat_backend;
```

Create the users table:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Create the chats table:

```sql
CREATE TABLE chats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);
```

Create the chat_members table:

```sql
CREATE TABLE chat_members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chat_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (chat_id)
        REFERENCES chats(id)
        ON DELETE CASCADE,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    UNIQUE (chat_id, user_id)
);
```

### 5. Firebase Firestore Setup

1. Create a project in the Firebase Console.
2. Enable Cloud Firestore.
3. Open Project Settings.
4. Generate a Firebase Admin SDK service account key.
5. Configure the Firebase credentials in your `.env` file.

The application uses this Firestore structure:

```text
chat/
  └── chatId/
       ├── lastSeen/
       └── message/
            └── messageId/
                 ├── senderId
                 ├── text
                 ├── timestamp
                 └── readBy
```

## Running the Project

### Development Mode

```bash
npm run dev
```

### Build TypeScript

```bash
npm run build
```

### Production Mode

```bash
npm start
```

The API runs at:

```text
http://localhost:3000
```

## API Documentation

All API endpoints can be tested using Bruno or Postman.

### 1. Create Chat

**Endpoint:**

```http
POST /chat/create
```

**Request Body:**

```json
{
    "userAId": 1,
    "userBId": 4
}
```

**Description:** Creates a new chat and adds both users as chat members.

**Expected Response:**

```json
{
    "success": true,
    "chatId": 1
}
```

### 2. Send Message

**Endpoint:**

```http
POST /chat/:chatId/message/send
```

**Example:**

```http
POST /chat/1/message/send
```

**Request Body:**

```json
{
    "senderId": 1,
    "text": "Hello Aman!"
}
```

**Description:** Stores a new message in the corresponding Firestore chat's message subcollection.

**Expected Response:**

```json
{
    "success": true,
    "messageId": "FIRESTORE_MESSAGE_ID"
}
```

### 3. Get Chat Messages

**Endpoint:**

```http
GET /chat/:chatId/messages?limit=50
```

**Example:**

```http
GET /chat/1/messages?limit=50
```

**Description:** Retrieves messages belonging to a chat, ordered by timestamp in ascending order.

**Expected Response:**

```json
{
    "success": true,
    "messages": [
        {
            "messageId": "FIRESTORE_MESSAGE_ID",
            "senderId": 1,
            "text": "Hello Aman!",
            "timestamp": "2026-11-29T08:50:00.000Z",
            "readBy": [1]
        }
    ]
}
```

### 4. Mark Message as Read

**Endpoint:**

```http
POST /chat/:chatId/message/:messageId/read
```

**Example:**

```http
POST /chat/1/message/FIRESTORE_MESSAGE_ID/read
```

**Request Body:**

```json
{
    "userId": 4
}
```

**Description:** Adds the user's ID to the message's `readBy` array.

### 5. Update Last Seen

**Endpoint:**

```http
POST /chat/:chatId/lastseen
```

**Example:**

```http
POST /chat/1/lastseen
```

**Request Body:**

```json
{
    "userId": 4,
    "messageId": "FIRESTORE_MESSAGE_ID"
}
```

**Description:** Updates the last-seen message and timestamp for the specified user in a chat.

### 6. Get User's Chats

**Endpoint:**

```http
GET /user/:userId/chats
```

**Example:**

```http
GET /user/4/chats
```

**Description:** Retrieves all chats in which the specified user is a member, including chat members and creation timestamps.

**Expected Response:**

```json
{
    "success": true,
    "chats": [
        {
            "chatId": 1,
            "createdAt": "2026-11-29T08:47:19.000Z",
            "members": [1, 4]
        }
    ]
}
```

## Database Architecture

This project uses two databases for different responsibilities.

### MySQL

Stores relational data:

- Users
- Chats
- Chat members

### Firebase Firestore

Stores chat-related data:

- Messages
- Message timestamps
- Read receipts
- Last-seen information

This separation allows relational data to remain in MySQL while chat messages and their associated status information are managed through Firestore.

## Future Improvements

- Group chat functionality.
- Edit and delete messages.
- Authentication and authorization.
- Real-time message delivery using WebSockets.
- Push notifications.
- Message pagination and search.

## Author

**Antim Vyas**

GitHub: [Your GitHub Profile](YOUR_GITHUB_PROFILE_URL)
