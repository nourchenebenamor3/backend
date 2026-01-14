import express from 'express'
import User from '../models/user.js'
import Product from '../models/product.js'

const router = express.Router()

router.get('/', async(req, res) => {
    try{
        const users = await User.find(req.query)    
        if(users.length == 0) return res.status(404).send('no users found')
        res.json(users)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

router.get('/:id', async(req, res) => {
    try{
        const singleUser = await User.findById(req.params.id)    
        if(!singleUser) return res.status(404).send('user not found')
        res.json(singleUser)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

router.post('/', async(req, res) => {   
    try{
        const newUser = await User.create(req.body)
        res.status(201).json(newUser)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

router.put('/:id', async(req, res) => {
    try{
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!updatedUser) return res.status(404).send('user not found');
        res.json(updatedUser)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

router.put('/:id/add-to-cart/:productId', async(req, res) => {
    try{
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).send('user not found');

        const product = await Product.findById(req.params.productId);
        if(!product) return res.status(404).send('product not found');

        if(user.cart.some(item => item.product.equals(product._id))) {
            user.cart = user.cart.map(item => {
                if(item.product.equals(product._id)) {
                    return {...item, quantity: item.quantity + 1};
                }
                return item;
            });
        } else {
            user.cart.push({product: product._id, quantity: 1});
        }

        await user.save();
        res.json(user);
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

router.put('/:id/remove-from-cart/:productId', async(req, res) => {
    try{
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).send('user not found');    

        const product = await Product.findById(req.params.productId);
        if(!product) return res.status(404).send('product not found');

        if(user.cart.some(item => item.product.equals(product._id))) {
            user.cart = user.cart.map(item => {
                if(item.product.equals(product._id) && item.quantity > 1) {
                    return {...item, quantity: item.quantity - 1};
                }
                return item;
            });
        } else {
            user.cart = user.cart.filter(item => !item.product.equals(product._id));
        }

        await user.save();
        res.json(user);
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

router.delete('/:id', async(req, res) => {
    try{
        const deletedUser = await User.findByIdAndDelete(req.params.id)
        if(!deletedUser) return res.status(404).send('user not found');
        res.json(deletedUser)
    }catch(err){
        console.error(err);
        res.status(500).send('error oocured', err.message)
    }
})

export default router