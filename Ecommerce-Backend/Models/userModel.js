var mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    Name: { type: String, required: true },
    Email: { type: String, required: true },
    Password: { type: String, required: true },
    CreatedAt: { type: Date, required: true, default: Date.now() },
    Address: { type: String, required: true },
    Phone: { type: String, required: true },
    Role: { type: String, required: true, default: "customer" },
})

module.exports = mongoose.model('User',userSchema,'User');