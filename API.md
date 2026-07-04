# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header.

## Endpoints

### Auth

#### POST /auth/register
Register a new user.

**Request:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "jwt_token_here",
    "user": {
      "_id": "...",
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
}
```

#### POST /auth/login
Login existing user.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as register

### Users

#### GET /users/profile
Get current user profile.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "username": "johndoe",
    "email": "john@example.com",
    "avatar": "...",
    "bio": "...",
    "isOnline": true,
    "lastSeen": "..."
  }
}
```

#### PUT /users/profile
Update user profile.

**Request:**
```json
{
  "username": "newname",
  "bio": "New bio",
  "avatar": "..."
}
```

#### GET /users
Get all users with optional search.

**Query Parameters:**
- `search` - Search by username or email

### Rooms

#### POST /rooms
Create a new room.

**Request:**
```json
{
  "roomName": "General Chat",
  "description": "Main discussion room",
  "isGroup": true,
  "members": ["user_id_1", "user_id_2"]
}
```

#### GET /rooms
Get all rooms for current user.

#### POST /rooms/:roomId/join
Join a room.

#### POST /rooms/:roomId/leave
Leave a room.

### Messages

#### POST /messages
Send a message.

**Request:**
```json
{
  "roomId": "...",
  "message": "Hello world",
  "messageType": "text",
  "fileUrl": "...",
  "repliedTo": "..."
}
```

#### GET /messages/:roomId
Get messages for a room.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 50)

#### GET /messages/:roomId/search
Search messages in a room.

**Query Parameters:**
- `query` - Search query

#### PUT /messages/:messageId
Edit a message.

**Request:**
```json
{
  "message": "Updated message"
}
```

#### DELETE /messages/:messageId
Delete a message.
