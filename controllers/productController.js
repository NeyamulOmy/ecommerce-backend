const Product = require("../models/Product");

exports.getAll = async (req, res) => {
    const products = await Product.find();
    res.json(products);
}

exports.getOne = async (req, res) => {
    const product = await Product.findById(req.params.id)
    if(product){
        res.json(product);
    }
    else{
        res.status(404).json({message: 'Product not found'})
    }
}

exports.create = async (req, res) => {
    const newProduct = await Product.create(req.body);
    res.status(201).json(newProduct);
}

exports.update = async (req, res) => {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(updated);
}

exports.remove = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json('Deleted successfully')
}