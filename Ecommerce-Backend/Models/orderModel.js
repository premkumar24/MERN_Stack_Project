var mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    UserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    OrderedAt: { type: Date, required: true, default: Date.now() },
    TotalCost: { type: Number, required: true },
    Is_Delivered: { type: Boolean, required: true, default: false },
    orderItems: [{
        ProductId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        Quantity: { type: Number, required: true },
        Cost: { type: Number, required: true },
        Name: { type: String, required: true },
    }]
})


module.exports = mongoose.model('Orders', orderSchema, 'Orders');
