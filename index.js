import express from 'express'
import mongoose from 'mongoose';
import { User } from './Models/User.js';
import path from 'path';
import multer from 'multer';

import { v2 as cloudinary } from 'cloudinary';

    // Configuration
    cloudinary.config({ 
        cloud_name: 'djedan94x', 
        api_key: '888297255138387', 
        api_secret: 'p8z34EqFFhoteSiUe9zPpqfcfWw', // Click 'View API Keys' above to copy your API secret
    });


const app = express();
const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
   
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage })


const port = 3000;
app.use(express.urlencoded({extended: true}))

mongoose.connect("mongodb+srv://krbittu803110_db_user:aF5bKPQUPZ7759Ei@cluster0.vzaif3h.mongodb.net/",{'dbName':'nodejs_api_series'}).then(()=>{
  console.log("MongoDB Connected Successfully...");
})

//Show Register Page
app.get('/register',(req,res)=>{
  res.render('register.ejs')
})

// Show Login Page
app.get('/',(req,res)=>{
res.render('login.ejs')
})

app.post('/login',async(req,res)=>{
  const { email , password} = req.body;
  try{
let user = await User.findOne({email})
console.log("getting User",user)
if(!user) res.render("login.ejs",{msg: 'User not found.'});
  else if(user.password != password){
    res.render("login.ejs",{msg: "Invalid password"});
  } else{
    res.render("profile.ejs",{user})
  }
  } catch(error){
res.send("Error Accure");
  }
});

// ALL USERS
app.get('/users',async(req,res)=>{
  let users = await User.find().sort({createdAt: -1});
res.render('users.ejs',{users});
});


// Create user
app.post('/register',upload.single('file'), async(req,res)=>{
  const file = req.file.path
const {name , email , password} = req.body;

try{
const cloudinaryRes = await cloudinary.uploader.upload(file,{
  folder: 'NEW NODEJS LEARN'
})

let user = await User.create({
   profileImg: cloudinaryRes.secure_url,
  name, email , password
})

res.redirect("/");

console.log(cloudinaryRes, name , email , password);


} catch(error){
res.send("Error Accure")
}

})
app.listen(port , ()=>console.log(`Server is running or port ${port}`))

