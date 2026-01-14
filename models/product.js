import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
title:{
    type:String,
    required:true,
},
price:{
    type:Number,
    required:true,
},
description:String,
isAvailable:{
    type:Boolean,
    default:true
},
createdAt:{
    type:String,
    default:(new Date()).toLocaleDateString()
},
imgUrl:{
    type:String,
    default:"https://img.freepik.com/vecteurs-libre/achetez-signe-que-nous-sommes-ouverts_23-2148547718.jpg?semt=ais_hybrid&w=740&q=80"

}
})
export default mongoose.model("Product",productSchema) 