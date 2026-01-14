import express from "express";
import Product from "../models/product.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const products = await Product.find(req.query);
        if (products.length == 0) return res.status(404).send("no products found");
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).send("error oocured", err.message);
    }
});

router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).send("product not found");
        res.json(product);
    } catch (err) {
        console.error(err);
        res.status(500).send("error oocured", err.message);
    }
});

router.post("/", async (req, res) => {
    try {
        const product = new Product(req.body);
        const data = await product.save();
        res.status(201).send(data);
    } catch (err) {
        console.error(err);
        res.status(500).send("error oocured", err.message);
    }
});

router.put("/:id", async (req, res) => {
    try{
        const updatedProduct = Product.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!updatedProduct) return res.status(404).send("product not found");
        res.send(updatedProduct)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
});

router.delete('/:id', async(req, res)=> {
    try{
        const deletedProduct = await Product.findByIdAndDelete(req.params.id)
        if(!deletedProduct) return res.status(404).send("product not found");
        res.json(deletedProduct)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

export default router