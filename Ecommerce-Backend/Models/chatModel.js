var mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    SenderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    RecieverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    TimeStamp: { type: Date, default: Date.now },
    Message: { type: String, required: true }
})

module.exports = mongoose.model('Chat', chatSchema, 'Chat');