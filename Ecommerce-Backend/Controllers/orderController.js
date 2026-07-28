var Order = require('../Models/orderModel');
var mongoose = require('mongoose');

var getOrderByUser = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format" });
        }
        var userId = req.params.id;
        var  orders = await Order.find({ UserId: new mongoose.Types.ObjectId(String(userId))});
        
        if (orders.length > 0){
            orders = orders.flatMap(order =>
                order.orderItems.map(item => ({
                    productName : item.Name,
                    cost : item.Cost,
                    Quantity :item.Quantity,
                    OrderedAt: order.OrderedAt
                }))
            );
            return res.status(200).json({ message: "Order Items Exists", orders });
        }
            
        else return res.status(200).json({ message: "Order Items not Exists", orders });
    } catch (error) {
        return res.status(200).json({ message: "Error in getting Orders , Try again Later " + error });
    }
}

var addOrder = async (req, res) => {
    try {
        var { userId, orderItems, TotalCost } = req.body;
        /*await Order.create({
            UserId: userId,
            orderItems : orderItems,
            TotalCost : TotalCost
        })*/
        const order = new Order({
            UserId: new mongoose.Types.ObjectId(userId),
            orderItems,
            TotalCost
        })
        await order.save();
        return res.status(200).json({ message: "order Items added Successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Error in adding Order Items " + error });
    }
}



module.exports.getOrderByUser = getOrderByUser;
module.exports.addOrder = addOrder;
