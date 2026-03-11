const mongoose=require('mongoose')
const register=new mongoose.Schema({
    name:{
        type:String,
    },
    email:{
        type:String
    },
    password:{
        type:String
    }
})
module.exports=mongoose.model('register',register)