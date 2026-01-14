import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoute from './routes/userRouter.js';
import productRoute from './routes/productRouter.js';
import cors from 'cors';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
     .then(()=>console.log('✅connected to database'))
     .catch((err)=>console.log('❌failed to connect',err))
const app=express();
app.use(express.json());
app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use((req,res, next)=>{
    console.log(req.methode, req.path ,(new Date ()).toLocaleDateString());
    next();
})
app.use('/products',productRoute);
app.use('/users',userRoute);

app.use((req,res)=>{
    res.status(404).send("invalid path or method");

})
app.listen(process.env.PORT, () => (console.log(`server running on http://localhost:${process.env.PORT}/`)));