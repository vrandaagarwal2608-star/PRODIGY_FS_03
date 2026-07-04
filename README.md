# Real-Time Chat Application

A production-ready real-time chat application built with modern web technologies.

## 🚀 Features

- **Real-time messaging** with Socket.io
- **One-to-one and group chat** support
- **Typing indicators** and **online status**
- **Message read receipts** and **timestamps**
- **User authentication** with JWT
- **Responsive design** for desktop and mobile
- **Dark/Light mode** support
- **File sharing** capabilities

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 19 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Framer Motion for animations
- Zustand for state management
- React Query for server state
- Socket.io Client for real-time communication

**Backend:**
- Node.js with Express and TypeScript
- Socket.io for WebSocket connections
- MongoDB with Mongoose for database
- JWT for authentication
- bcrypt for password hashing
- Multer & Cloudinary for file uploads

## 📁 Folder Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── store/          # Zustand stores
│   │   ├── services/       # API and socket services
│   │   ├── types/          # TypeScript interfaces
│   │   └── lib/            # Utility functions
│   ├── Dockerfile
│   └── package.json
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/         # Database and environment
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── socket/         # Socket.io handlers
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml      # Docker orchestration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)
- Docker (optional)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd chat-app
   ```

2. **Install server dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies:**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables:**
   ```bash
   cd ../server
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Start the development servers:**
   
   Terminal 1 (Server):
   ```bash
   cd server
   npm run dev
   ```
   
   Terminal 2 (Client):
   ```bash
   cd client
   npm run dev
   ```

### Docker Deployment

```bash
docker-compose up -d
```

## 🔌 Socket Events

### Client → Server
- `join-room` - Join a chat room
- `leave-room` - Leave a chat room
- `send-message` - Send a message
- `typing-start` - User started typing
- `typing-stop` - User stopped typing
- `message-read` - Mark messages as read
- `edit-message` - Edit a message
- `delete-message` - Delete a message

### Server → Client
- `receive-message` - New message received
- `typing-start` - User typing indicator
- `typing-stop` - User stopped typing
- `message-edited` - Message was edited
- `message-deleted` - Message was deleted
- `messages-read` - Messages marked as read
- `user-status-change` - User online/offline status

## 🔒 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users
- `POST /api/users/friend-request/:userId` - Send friend request
- `POST /api/users/accept-friend/:userId` - Accept friend request

### Rooms
- `POST /api/rooms` - Create new room
- `GET /api/rooms` - Get user rooms
- `POST /api/rooms/:roomId/join` - Join a room
- `POST /api/rooms/:roomId/leave` - Leave a room

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/:roomId` - Get room messages
- `GET /api/messages/:roomId/search` - Search messages
- `PUT /api/messages/:messageId` - Edit message
- `DELETE /api/messages/:messageId` - Delete message

## 🧪 Testing

Run the test suite:

```bash
# Server tests
cd server
npm test

# Client tests
cd client
npm test
```

## 🚀 Production Deployment

### Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
NODE_ENV=production
CLIENT_URL=https://your-frontend-url.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Build for Production

```bash
# Build server
cd server
npm run build

# Build client
cd ../client
npm run build
```

## 📄 License

This project is licensed under the MIT License.
