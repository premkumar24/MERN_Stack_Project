var Product = require('../Models/productModel');

var getAllProduct = async (req, res) => {
    try {
        var products = await Product.find();
        if (products.length > 0){
            products = products.map((items)=>{
                return {
                Id : items._id,
                Name : items.Name,
                Cost : items.Cost,
                Image : items.Image.toString('base64')
                }
            })
            return res.status(200).json({ message: "Product Exists", products })
        }      
        else return res.status(200).json({ message: "Currently No products", products })
    } catch (error) {
        console.log("Error Product " + JSON.stringify(error))
        return res.status(200).json({ message: "Error in getting Products "+error })
    }

}

var getProductById = async (req, res) => {
    try {
        var id = req.params.id;
        const products = await Product.findById(id);
        return res.status(200).json(products)
    } catch (error) {
        console.log("Error Product " + JSON.stringify(error))
        return res.status(500).json({ message: "Error in getting product" })
    }

}

var addProduct = async (req, res) => {
    try {
        const newProduct = await Product.create({
            Name: req.body.name,
            Cost: req.body.cost,
            Image: req.file.buffer
        })
        return res.status(200).json({ message: "product added successfully!" })
    } catch (error) {
        console.log("Error Product " + JSON.stringify(error))
        return res.status(500).json({ message: "Error in adding product" })
    }
}

var updateProduct = async (req, res) => {
    try {
        var id = req.body.id;
        var name = req.body.name;
        var cost = req.body.cost;
        var image = req.file.buffer;
        var ProductItems = {
            Name : name,
            Cost : cost,
            Image : image
        }
        const products = await Product.findByIdAndUpdate(id, ProductItems, { new: true, runValidators: true });
        if (!products) {
            return res.status(200).json({ message: "No products Found !" })
        }
        else {
            return res.status(200).json({ message: "Products Updated successfully!" })
        }
    } catch (error) {
        return res.status(500).json({ message: "Error in updating product" })
    }
}

var deleteProduct = async (req, res) => {
    try {
        var id = req.params.id;
        const products = await Product.findByIdAndDelete(id);
        return res.status(200).json({ message: "Products deleted successfully!" })
    } catch (error) {
        return res.status(500).json({ message: "Error in deleting product" })
    }
}

module.exports.getProductById = getProductById;
module.exports.getAllProduct = getAllProduct;
module.exports.addProduct = addProduct;
module.exports.updateProduct = updateProduct;
module.exports.deleteProduct = deleteProduct;