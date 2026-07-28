var mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    Name: { type: String, required: true },
    Cost: { type: Number, required: true },
    Image: { type: Buffer, required: true },
    CreatedAt: { type: Date, required: true ,default : Date.now()},
})

module.exports = mongoose.model('Product', productSchema,'Product');