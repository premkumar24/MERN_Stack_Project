var cart = require('../Models/cartModel');
var Product = require('../Models/productModel');
var mongoose = require('mongoose');

var getCartByUser = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format" });
        }
        var userId = new mongoose.Types.ObjectId(String(req.params.id));
        var cartItems = await cart.find({ UserId: userId }).populate('ProductId');
        if (cartItems.length > 0) {
            cartItems = cartItems.map((items) => {
                return {
                    Id: items._id,
                    ProductId: items.ProductId._id,
                    Name: items.ProductId.Name,
                    Cost: items.ProductId.Cost,
                    Image: (items.ProductId.Image).toString('base64'),
                    Quantity: items.Quantity
                }
            })
            return res.status(200).json({ message: "Cart Items Exist", cartItems });
        }

        else
            return res.status(200).json({ message: "Cart Items Not Exist", cartItems });
    } catch (error) {
        return res.status(500).json({ message: "Error in getting Cart Items, Try again Later ! " + error });
    }
}

var addToCart = async (req, res) => {
    try {
        const productExists = await Product.findById(req.body.productId);
        if (productExists) {
            const newCart = await cart.create({
                ProductId: req.body.productId,
                UserId: req.body.userId,
                Quantity: req.body.quantity
            })
            return res.status(200).json({ message: "Cart Items added Successfully" });
        }
        else return res.status(500).json({ message: "Product Currently not exists !" });

    } catch (error) {
        return res.status(500).json({ message: "Error in adding Cart Items "+error });
    }
}

var removeCart = async (req, res) => {
    try {
        var id = req.query.id;
        var obj = req.query.obj;
        if (obj == 'Id') obj = "_id"
        await cart.deleteMany({ [obj]: id })
        return res.status(200).json({ message: "Cart Items Deleted" });
    } catch (error) {
        return res.status(500).json({ message: "Error in Deleting Cart Items " + error });
    }
}

module.exports.getCartByUser = getCartByUser;
module.exports.addToCart = addToCart;
module.exports.removeCart = removeCart;