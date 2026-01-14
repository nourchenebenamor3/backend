import mongoose from "mongoose";

const userShema=mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    createdAt:{
        type:String,
        default:(new Date()).toLocaleDateString()
    },
    profileImg:{
        type:String,
        default:"https://img.freepik.com/vecteurs-premium/icone-profil-utilisateur-dans-cercle_1256048-12499.jpg?semt=ais_hybrid&w=740&q=80"
    },
    cart:{
        type:[{
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product"
            },
            quantity:{
                type:Number,
                default:1
            }
        }]
    }
})
export default mongoose.model("User",userShema)