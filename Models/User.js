import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name:{
    type: String
  },
  email:{
    type:String,
  },
  password:{
    type:String
  },
  profileImg:{
    type: String
  },
  createdAt:{
type : Date,
default: Date.now
  }
})

export const User = mongoose.model('Authenticate',userSchema);