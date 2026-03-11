const express= require('express')
const app=express()
const mongoose=require('mongoose')
const bodyparser=require('body-parser')
const morgan=require('morgan')
const jsonwebtoken=require('jsonwebtoken')
require('dotenv').config()


const login=require('./Schema/Login')
const register=require('./Schema/Register')
const authentication=require('./Function/auth')
const cors=require('./Function/cors')

app.use(express.json())
app.use(morgan('dev'))
app.use(bodyparser.json())
app.use(express.urlencoded({extended:'true'}))
app.use(cors)



app.listen(7777,()=>{
    console.log('server connect');

    mongoose.connect('mongodb://localhost:27017/')
    .then(()=>{
        conn =mongoose.connection
        console.log('DB connected');
        
    })
    .catch(()=>{
        console.log('DB not connected');
        
    })

    
})

app.get('/',async(req,res)=>{
    res.send('welcome')
})

app.post('/new/register',async(req,res)=>{
    try{
        const{name,email,password}=req.body
        const new_register=new register({
            name,email,password
        }).save()
        res.status(200).json({message:'new register updated',data:new_register})
    }catch(error){
        res.status(500).json({message:'new register not updated'})
    }
})

app.post('/login',async(req,res)=>{
    try{
        const {email,password}=req.body
        const user_login=await register.findOne({email,password})
        if(user_login){
            {
                user_token=await jsonwebtoken.sign({id:user_login.id,name:user_login.name,email:user_login.email},process.env.SECRET)
                res.setHeader('user_token',user_token)
                res.setHeader('id',user_login.id)
                res.setHeader('name',user_login.name)
                res.setHeader('email',user_login.email)

                res.status(200).json({message:'Tenant Login Successfully',token:user_token,data:user_login})
            }
        }
        res.status(200).json({message:'user login',data:user_login})
    }catch(error){
        res.status(500).json({message:'user login failed'})
    }
})