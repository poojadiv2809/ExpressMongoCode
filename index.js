const express=require('express')
const app=new express()
const path=require('path')
const mongoose=require('mongoose')
const User=require('./models/User')

app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,'cssfile')))
app.use(express.urlencoded({extended:true}))
app.listen(3000,(req,res)=>{
    console.log("hiii")
})

//Connection with MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/ExpressJS',{
    useNewUrlParser:true,
    useUnifiedTopology:true
}).then(()=>console.log("MongoDB Connected"))
  .catch(err=>console.log("Connection Error",err))


///Routing
app.get('/register',(req,res)=>{
    res.render('register')
    
})



app.post('/register',async(req,res)=>{
    
    try{
        const{fname,lname,uname,email}=req.body
        const user=new User({fname,lname,uname,email })
        await user.save();
        res.send("Data have been stored in MongoDB")

    }catch(err){
        res.status(500).send("Server Error.....")
    }
})
