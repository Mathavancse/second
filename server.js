const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { v4: uuid } = require("uuid");
require("dotenv").config();
const mongoose = require('mongoose');
const Todo = require("./model");  // your Todo schema

const app = express();
const server = http.createServer(app);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected!'))
.catch(err => console.error('MongoDB connection error:', err));

// Socket.IO setup
const socketio = new Server(server, {
  cors: {
    origin: "http://127.0.0.1:5500",
    methods: ['GET', 'POST'],
    credentials: true,
  }
});

const todolistnamespace = socketio.of('/todo');

todolistnamespace.on('connection', async (socket) => {
  console.log('new connection established');

  // Send all todos from DB when client connects
  const todos = await Todo.find();
  socket.emit('update', todos);

  // Add new todo
  socket.on('newitem', async (item) => {
    const newitem = new Todo({ value: item });
    await newitem.save();
    const todos = await Todo.find();
    todolistnamespace.emit('update', todos);
  });

  // Update todo
  socket.on('updateitem', async (itemobj) => {
    await Todo.findByIdAndUpdate(itemobj.id, { value: itemobj.value });
    const todos = await Todo.find();
    todolistnamespace.emit('update', todos);
  });

  // Delete todo
  socket.on('deleteitem', async (id) => {
    await Todo.findByIdAndDelete(id);
    const todos = await Todo.find();
    todolistnamespace.emit('update', todos);
  });

  socket.on('disconnect', () => {
    console.log("client disconnected");
  });
});

server.listen(3000, () => {
  console.log(`server is running on 3000`);
});
