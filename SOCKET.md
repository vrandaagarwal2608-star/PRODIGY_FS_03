# Socket Event Documentation

## Connection

Connect to the socket server at `ws://localhost:5000`.

## Client Events

### join-room
Join a chat room.
```javascript
socket.emit('join-room', 'room_id_here');
```

### leave-room
Leave a chat room.
```javascript
socket.emit('leave-room', 'room_id_here');
```

### send-message
Send a message to a room.
```javascript
socket.emit('send-message', {
  roomId: 'room_id_here',
  message: 'Hello world',
  senderId: 'user_id_here',
  messageType: 'text',
  fileUrl: '...'
});
```

### typing-start
Indicate user started typing.
```javascript
socket.emit('typing-start', {
  roomId: 'room_id_here',
  userId: 'user_id_here',
  username: 'johndoe'
});
```

### typing-stop
Indicate user stopped typing.
```javascript
socket.emit('typing-stop', {
  roomId: 'room_id_here',
  userId: 'user_id_here'
});
```

### message-read
Mark messages as read.
```javascript
socket.emit('message-read', {
  roomId: 'room_id_here',
  userId: 'user_id_here'
});
```

### edit-message
Edit a message.
```javascript
socket.emit('edit-message', {
  messageId: 'message_id_here',
  userId: 'user_id_here',
  newMessage: 'Updated message'
});
```

### delete-message
Delete a message.
```javascript
socket.emit('delete-message', {
  messageId: 'message_id_here',
  userId: 'user_id_here'
});
```

## Server Events

### receive-message
New message received.
```javascript
socket.on('receive-message', (message) => {
  // Handle new message
});
```

### typing-start
User is typing.
```javascript
socket.on('typing-start', ({ userId, username }) => {
  // Show typing indicator
});
```

### typing-stop
User stopped typing.
```javascript
socket.on('typing-stop', ({ userId }) => {
  // Hide typing indicator
});
```

### message-edited
Message was edited.
```javascript
socket.on('message-edited', (message) => {
  // Update message in UI
});
```

### message-deleted
Message was deleted.
```javascript
socket.on('message-deleted', ({ messageId }) => {
  // Remove or mark message as deleted
});
```

### messages-read
Messages were read.
```javascript
socket.on('messages-read', ({ userId, roomId }) => {
  // Update read status
});
```

### user-status-change
User online/offline status changed.
```javascript
socket.on('user-status-change', ({ userId, isOnline }) => {
  // Update user status
});
```

## Error Handling

All socket events may return an error event:
```javascript
socket.on('error', ({ message }) => {
  console.error('Socket error:', message);
});
```
