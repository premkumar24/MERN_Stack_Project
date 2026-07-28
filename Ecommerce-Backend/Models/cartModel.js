var mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    ProductId: { type: mongoose.Types.ObjectId, ref: 'Product', required: true },
    Quantity: { type: Number, required: true },
    UserId: { type: mongoose.Types.ObjectId, ref: 'User', required: true }
})

module.exports = mongoose.model('Cart', cartSchema, 'Cart')