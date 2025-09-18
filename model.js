const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
  value: { type: String, required: true }
});

const Todo = mongoose.model('Todo', TodoSchema);

module.exports = Todo; // export model if using in other files
