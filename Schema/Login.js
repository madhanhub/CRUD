const mongoose=require('mongoose')
const login=new mongoose.Schema({
    email:{
        type:String
    },
    password:{
        type:String
    }
})
module.exports=mongoose.model('Login',login)